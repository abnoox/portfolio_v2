import { NextResponse } from "next/server";

const GITHUB_USER = process.env.GITHUB_USER || "abnoox";
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const REVALIDATE = 120;

const LEVELS: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

type Repo = {
  name: string;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
};

type GraphQLCalendar = {
  data?: {
    user?: {
      login: string;
      name: string | null;
      publicRepos: number;
      followers: { totalCount: number };
      contributionsCollection: {
        contributionCalendar: {
          totalContributions: number;
          weeks: {
            contributionDays: {
              date: string;
              contributionCount: number;
              contributionLevel: string;
            }[];
          }[];
        };
      };
    };
  };
};

async function getRepos(headers: HeadersInit) {
  const repos: Repo[] = [];
  for (let page = 1; page <= 5; page++) {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&page=${page}&sort=updated`,
      { headers, next: { revalidate: REVALIDATE } },
    );
    if (!res.ok) break;
    const batch = (await res.json()) as Repo[];
    repos.push(...batch);
    if (batch.length < 100) break;
  }
  return repos;
}

async function getGraphQL(headers: HeadersInit) {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { ...headers, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `
        query ($login: String!) {
          user(login: $login) {
            login
            name
            publicRepos
            followers { totalCount }
            contributionsCollection {
              contributionCalendar {
                totalContributions
                weeks {
                  contributionDays {
                    date
                    contributionCount
                    contributionLevel
                  }
                }
              }
            }
          }
        }
      `,
      variables: { login: GITHUB_USER },
    }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  return (await res.json()) as GraphQLCalendar;
}

async function getContributionsFallback(headers: HeadersInit) {
  const res = await fetch(
    `https://github.com/users/${GITHUB_USER}/contributions`,
    { headers, next: { revalidate: REVALIDATE } },
  );
  if (!res.ok) return [];
  const html = await res.text();
  const contributions: { date: string; count: number; level: number }[] = [];
  const dayRe = /data-date="([^"]+)"[^>]*?data-level="(\d)"/g;
  let match: RegExpExecArray | null;
  while ((match = dayRe.exec(html))) {
    const level = Number(match[2]);
    contributions.push({ date: match[1], count: level, level });
  }
  contributions.sort((a, b) => a.date.localeCompare(b.date));
  return contributions;
}

export async function GET() {
  const headers: HeadersInit = {
    "User-Agent": "abnox-portfolio",
    Accept: "application/vnd.github+json",
    ...(GITHUB_TOKEN ? { Authorization: `Bearer ${GITHUB_TOKEN}` } : {}),
  };

  try {
    const graph = GITHUB_TOKEN ? await getGraphQL(headers) : null;
    const userNode = graph?.data?.user;

    const [repos, fallbackContributions] = await Promise.all([
      getRepos(headers),
      userNode ? Promise.resolve([]) : getContributionsFallback(headers),
    ]);

    const contributions = userNode
      ? userNode.contributionsCollection.contributionCalendar.weeks.flatMap((week) =>
          week.contributionDays.map((day) => ({
            date: day.date,
            count: day.contributionCount,
            level: LEVELS[day.contributionLevel] ?? 0,
          })),
        )
      : fallbackContributions;

    const ownRepos = repos.filter((repo) => !repo.fork);
    const stars = ownRepos.reduce((sum, repo) => sum + repo.stargazers_count, 0);
    const topRepos = [...ownRepos]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 4)
      .map((repo) => ({
        name: repo.name,
        url: repo.html_url,
        stars: repo.stargazers_count,
        language: repo.language,
      }));

    return NextResponse.json({
      user: {
        login: userNode?.login ?? GITHUB_USER,
        name: userNode?.name ?? null,
        publicRepos: userNode?.publicRepos ?? ownRepos.length,
        followers: userNode?.followers.totalCount ?? 0,
        url: `https://github.com/${GITHUB_USER}`,
      },
      stars,
      topRepos,
      contributions,
    });
  } catch {
    return NextResponse.json({ error: "GitHub data unavailable" }, { status: 502 });
  }
}
