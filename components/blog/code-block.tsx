"use client";

import React, { useMemo, useState } from "react";

const KEYWORDS = new Set([
  "import",
  "from",
  "const",
  "let",
  "var",
  "function",
  "return",
  "export",
  "default",
  "type",
  "interface",
  "extends",
  "new",
  "true",
  "false",
  "null",
  "undefined",
  "if",
  "else",
  "for",
  "while",
  "async",
  "await",
  "class",
  "as",
  "in",
  "of",
  "number",
  "string",
  "boolean",
  "select",
  "from",
  "where",
  "order",
  "by",
  "limit",
  "create",
  "function",
  "and",
  "or",
  "not",
  "null",
  "insert",
  "into",
  "values",
]);

const ESC: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => ESC[char]);
}

function flatten(children: React.ReactNode): string {
  if (typeof children === "string") return children;
  if (typeof children === "number") return String(children);
  if (Array.isArray(children)) return children.map(flatten).join("");
  if (React.isValidElement(children)) {
    return flatten((children.props as { children?: React.ReactNode }).children);
  }
  return "";
}

function highlight(code: string, language: string) {
  const commentPrefix = language === "sql" ? "--" : "\\/\\/";
  const pattern = new RegExp(
    `(${commentPrefix}[^\\n]*|\\/\\*[\\s\\S]*?\\*\\/)|("(?:\\\\.|[^"\\\\])*"|'(?:\\\\.|[^'\\\\])*'|\`(?:\\\\.|[^\`\\\\])*\`)|(\\b\\d+(?:\\.\\d+)?(?:px|rem|em|%|ms|s|fr)?\\b)|([A-Za-z_$][\\w$-]*)|(\\s+)|(.)`,
    "g",
  );

  let html = "";
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(code))) {
    const [, comment, str, num, word, ws, punc] = match;
    if (comment) {
      html += `<span class="tok-comment">${escapeHtml(comment)}</span>`;
    } else if (str) {
      html += `<span class="tok-string">${escapeHtml(str)}</span>`;
    } else if (num) {
      html += `<span class="tok-number">${escapeHtml(num)}</span>`;
    } else if (word) {
      if (KEYWORDS.has(word)) {
        html += `<span class="tok-keyword">${escapeHtml(word)}</span>`;
      } else if (/^[A-Z]/.test(word)) {
        html += `<span class="tok-type">${escapeHtml(word)}</span>`;
      } else if (language === "css" && /^--/.test(word)) {
        html += `<span class="tok-property">${escapeHtml(word)}</span>`;
      } else {
        html += escapeHtml(word);
      }
    } else if (ws) {
      html += ws;
    } else {
      html += `<span class="tok-punct">${escapeHtml(punc)}</span>`;
    }
  }
  return html;
}

export function CodeBlock({ children }: { children?: React.ReactNode }) {
  const [copied, setCopied] = useState(false);

  const { raw, language } = useMemo(() => {
    const codeEl = React.isValidElement(children) ? children : null;
    const codeClass =
      (codeEl?.props as { className?: string } | undefined)?.className ?? "";
    const match = codeClass.match(/language-([a-z0-9]+)/i);
    return {
      raw: flatten(children).replace(/\n$/, ""),
      language: match?.[1] ?? "code",
    };
  }, [children]);

  const highlighted = useMemo(
    () => highlight(raw, language),
    [raw, language],
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(raw);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="code-sticker">
      <div className="code-sticker-inner">
        <div className="code-sticker-head">
          <span className="code-sticker-lang">
            <span className="code-sticker-dot" aria-hidden="true" />
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="code-sticker-copy"
            aria-label="Copy code"
          >
            {copied ? "Copied!" : "Copy"}
          </button>
        </div>
        <pre className="code-sticker-pre">
          <code dangerouslySetInnerHTML={{ __html: highlighted }} />
        </pre>
      </div>
    </div>
  );
}
