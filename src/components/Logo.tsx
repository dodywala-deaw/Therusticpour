interface LogoProps {
  className?: string;
  size?: number;
}

export function LogoMark({ className = '', size = 40 }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Refined circular crest with warm cream ground & fine double rim */}
      <circle cx="32" cy="32" r="30" fill="#FBF6EC" stroke="#1E140E" strokeWidth="1.75" />
      <circle cx="32" cy="32" r="26.5" stroke="#C68A2C" strokeWidth="1" strokeOpacity="0.85" />

      {/* Delicate rising steam ribbons */}
      <path
        d="M27.5 23.5C27.5 21 29.8 20.2 29.8 17.6C29.8 15.8 28.4 14.8 28.4 13.5"
        stroke="#C68A2C"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M33.5 22.8C33.5 20.5 35.6 19.6 35.6 17.2C35.6 15.7 34.4 14.8 34.4 13.8"
        stroke="#1E140E"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Graceful curved cup handle */}
      <path
        d="M41.5 30.2H43.6C46.5 30.2 48.6 32.1 48.6 34.8C48.6 37.5 46.5 39.4 43.6 39.4H40.6"
        stroke="#1E140E"
        strokeWidth="1.9"
        strokeLinecap="round"
      />

      {/* Elegant tapered porcelain coffee cup */}
      <path
        d="M19.5 27.5H41.5L40.4 35.6C39.6 41.3 35.6 44.5 30.5 44.5C25.4 44.5 21.4 41.3 20.6 35.6L19.5 27.5Z"
        fill="#1E140E"
      />
      {/* Subtle porcelain rim highlight */}
      <ellipse cx="30.5" cy="27.5" rx="11" ry="2.2" fill="#462310" stroke="#1E140E" strokeWidth="1.5" />
      <path
        d="M23.5 27.5C26 26.5 35 26.5 37.5 27.5"
        stroke="#E5A11A"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Quiet gold waist band on cup */}
      <path
        d="M21 34C26 35.2 35 35.2 40 34"
        stroke="#C68A2C"
        strokeWidth="1.1"
        strokeOpacity="0.9"
      />

      {/* Poised thin saucer line */}
      <path
        d="M16 46.5H45C43.5 48.8 39 49.8 30.5 49.8C22 49.8 17.5 48.8 16 46.5Z"
        fill="#C68A2C"
        stroke="#1E140E"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}
