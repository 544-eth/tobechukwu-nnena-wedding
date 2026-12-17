export default function MonogramTN({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative mx-auto flex select-none items-center justify-center ${className}`}
      aria-label="Tobechukwu and Nnena Monogram TN"
    >
      <svg
        viewBox="0 0 320 210"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-44 sm:w-56 md:w-64 lg:w-72"
      >
        <defs>
          <linearGradient id="wineInk" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6D1730" />
            <stop offset="55%" stopColor="#5C1227" />
            <stop offset="100%" stopColor="#430B1B" />
          </linearGradient>
        </defs>

        {/* High-contrast editorial "T" */}
        <path
          d="M36 28 H194 V40 C176 37 166 42 152 40 H125 V170 C125 182 132 186 146 188 V193 H82 V188 C96 186 103 182 103 170 V40 H76 C62 42 52 37 36 40 V28 Z"
          fill="url(#wineInk)"
        />

        {/* Interlocking flowing editorial "N" */}
        <path
          d="M152 188 C164 186 170 182 170 170 V52 C170 40 163 35 152 33 V28 H186 L256 154 V52 C256 40 249 35 236 33 V28 H282 V33 C270 35 264 40 264 52 V193 H254 L179 58 V170 C179 182 186 186 198 188 V193 H152 V188 Z"
          fill="url(#wineInk)"
        />

        {/* Graceful connecting flourish echoing the interlocking monogram style */}
        <path
          d="M112 162 C134 198 182 198 214 152"
          stroke="#721832"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.88"
        />
      </svg>
    </div>
  );
}
