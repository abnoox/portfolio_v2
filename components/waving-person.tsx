export const WavingPerson = () => (
  <svg
    viewBox="0 0 44 44"
    aria-hidden="true"
    overflow="visible"
    className="h-[26px] w-[26px] overflow-visible"
  >
    <g>
      <animateTransform
        attributeName="transform"
        type="rotate"
        values="-1.5 21 38;1.5 21 38;-1.5 21 38"
        dur="3s"
        repeatCount="indefinite"
      />

      <g>
        <animate attributeName="opacity" values="0.2;0.9;0.2" dur="1.15s" repeatCount="indefinite" />
        <path
          d="M39 8.2 C 40.8 7 41.8 5.4 42.2 3.4"
          fill="none"
          stroke="#2f6fff"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <path
          d="M39.8 13 C 41.6 12.6 42.9 11.6 43.5 10"
          fill="none"
          stroke="#2f6fff"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      <path
        d="M13 33.5 C 10 35.2 8.1 37.5 7.8 40.5"
        fill="none"
        stroke="#18181b"
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      <path
        d="M13 33.5 C 10 35.2 8.1 37.5 7.8 40.5"
        fill="none"
        stroke="#2f6fff"
        strokeWidth="3"
        strokeLinecap="round"
      />

      <g>
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="0 26.2 32; -26 26.2 32; 12 26.2 32; -26 26.2 32; 0 26.2 32"
          dur="1.15s"
          repeatCount="indefinite"
        />
        <path
          d="M26.6 31.8 C 30 26.2 33.4 19.8 35.4 13.6"
          fill="none"
          stroke="#18181b"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M26.6 31.8 C 30 26.2 33.4 19.8 35.4 13.6"
          fill="none"
          stroke="#2f6fff"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <circle
          cx="35.8"
          cy="11.6"
          r="3.2"
          fill="#fff7dc"
          stroke="#18181b"
          strokeWidth="2"
        />
        <path
          d="M34.4 8.7 L 34 6.6 M 36 8.5 L 36.4 6.3 M 37.5 9.5 L 38.7 7.8"
          fill="none"
          stroke="#18181b"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>

      <path
        d="M11.2 42 C 11.2 34.8 14.2 29.6 20 29.6 C 25.8 29.6 28.8 34.8 28.8 42 Z"
        fill="#2f6fff"
        stroke="#18181b"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M17.2 30.6 C 18.5 32.1 21.5 32.1 22.8 30.6"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.75"
      />

      <circle
        cx="19.6"
        cy="16.8"
        r="9.6"
        fill="#fff7dc"
        stroke="#18181b"
        strokeWidth="2.2"
      />
      <path
        d="M10 15.8 C 10.2 8.8 14.8 5.2 20.4 5.6 C 25.8 6 29.6 9.8 29.2 15.6 C 26.4 12.4 23 11 20.2 11.2 C 15.6 11.4 12.4 12.8 10 15.8 Z"
        fill="#18181b"
      />
      <circle cx="16.6" cy="17" r="1.15" fill="#18181b" />
      <circle cx="22.6" cy="17" r="1.15" fill="#18181b" />
      <circle cx="16.2" cy="16.5" r="0.36" fill="#ffffff" />
      <circle cx="22.2" cy="16.5" r="0.36" fill="#ffffff" />
      <circle cx="14.6" cy="19.8" r="1.5" fill="#f7a8a8" opacity="0.75" />
      <circle cx="24.6" cy="19.8" r="1.5" fill="#f7a8a8" opacity="0.75" />
      <path
        d="M16.6 20.2 C 18.5 22.2 21.1 22.2 23 20.2"
        fill="none"
        stroke="#18181b"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </g>
  </svg>
);
