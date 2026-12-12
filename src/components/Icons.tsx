import type { ReactNode } from "react";
export function Icon({
  children,
  size = 20,
  className = "",
}: {
  children: ReactNode;
  size?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      viewBox="0 0 24 24"
      width={size}
      xmlns="http://www.w3.org/2000/svg"
    >
      {children}
    </svg>
  );
}

export const Arrow = ({ className = "" }: { className?: string }) => (
  <Icon className={className}>
    <path
      d="M5 12h14M13 6l6 6-6 6"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
    />
  </Icon>
);

export const SearchIcon = () => (
  <Icon>
    <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
    <path d="m16 16 4 4" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
  </Icon>
);

export const UsersIcon = () => (
  <Icon size={17}>
    <path
      d="M16 19v-1.5a3.5 3.5 0 0 0-3.5-3.5h-5A3.5 3.5 0 0 0 4 17.5V19M10 10.5A3.5 3.5 0 1 0 10 3a3.5 3.5 0 0 0 0 7.5ZM17 8a3 3 0 0 1 0 5.8M18 14.5a3.5 3.5 0 0 1 2 3V19"
      stroke="currentColor"
      strokeLinecap="round"
      strokeWidth="1.7"
    />
  </Icon>
);

export function Logo({ light = false, onClick }: { light?: boolean; onClick?: () => void }) {
  return (
    <button
      aria-label="Gather BH home"
      className={`logo ${light ? "logo-light" : ""}`}
      onClick={onClick ?? (() => window.scrollTo({ top: 0, behavior: "smooth" }))}
    >
      <span className="logo-mark">
        <span />
        <span />
        <span />
      </span>
      <span>Gather</span>
      <b>BH</b>
    </button>
  );
}

