import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export function BrandMonogram({ className = "w-7 h-7", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className} {...props}>
      <rect width="32" height="32" rx="2" fill="#161616" />
      <path d="M9 11L13.5 16L9 21" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="square" />
      <path d="M16.5 21H23" stroke="#0f62fe" strokeWidth="2.4" strokeLinecap="square" />
      <rect x="21" y="9" width="3" height="3" fill="#0f62fe" />
    </svg>
  );
}

export function IconArrowDown({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M10 4V16M10 16L5 11M10 16L15 11"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconArrowRight({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M4 10H16M16 10L11 5M16 10L11 15"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconArrowUpRight({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M6 14L14 6M14 6H7.5M14 6V12.5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconCode({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M7 6L3 10L7 14M13 6L17 10L13 14M11 4L9 16"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconTerminal({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="2.5" y="3.5" width="15" height="13" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6 8L9 10.5L6 13M10.5 13H14"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconLayers({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M10 3L17 6.5L10 10L3 6.5L10 3Z" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 10L10 13.5L17 10" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 13.5L10 17L17 13.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconServer({ className = "w-5 h-5", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="3" y="3" width="14" height="5.5" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="11.5" width="14" height="5.5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="6" cy="5.75" r="0.9" fill="currentColor" />
      <circle cx="6" cy="14.25" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function IconMail({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="2.5" y="4" width="15" height="12" stroke="currentColor" strokeWidth="1.6" />
      <path d="M2.5 5.5L10 11L17.5 5.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconSearch({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function IconClose({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="square" />
    </svg>
  );
}

export function IconCheck({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M4.5 10.5L8.2 14.2L15.8 6.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function IconSend({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M17 3L9 11M17 3L12 17L9 11L3 8L17 3Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function IconGrid({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <rect x="3" y="3" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
      <rect x="11" y="3" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
      <rect x="3" y="11" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
      <rect x="11" y="11" width="6" height="6" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconFolder({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M2.5 5H8L10 7H17.5V16H2.5V5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export function IconInbox({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M3 11L5.2 4H14.8L17 11V16H3V11Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path d="M3 11H7.2L8.4 13H11.6L12.8 11H17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconSettings({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M3 6H17M3 14H17" stroke="currentColor" strokeWidth="1.6" />
      <rect x="6" y="4" width="3.5" height="4" fill="#ffffff" stroke="currentColor" strokeWidth="1.6" />
      <rect x="11" y="12" width="3.5" height="4" fill="#ffffff" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconUser({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="10" cy="7" r="3.2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M4 17C4 13.8 6.7 11.8 10 11.8C13.3 11.8 16 13.8 16 17" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconPlus({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="square" />
    </svg>
  );
}

export function IconEdit({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M13.5 3.5L16.5 6.5L7 16H4V13L13.5 3.5Z" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconTrash({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M4 5.5H16M8 3.5H12M6 5.5V16.5H14V5.5" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconEye({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path
        d="M2.5 10C4.2 6.8 6.9 5 10 5C13.1 5 15.8 6.8 17.5 10C15.8 13.2 13.1 15 10 15C6.9 15 4.2 13.2 2.5 10Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <circle cx="10" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function IconStar({
  filled = false,
  className = "w-4 h-4",
  ...props
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill={filled ? "currentColor" : "none"}
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M10 3L12.2 7.4L17 8.1L13.5 11.5L14.3 16.3L10 14L5.7 16.3L6.5 11.5L3 8.1L7.8 7.4L10 3Z"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function IconChevronDown({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M5 7.5L10 12.5L15 7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function IconChevronLeft({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M12.5 5L7.5 10L12.5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function IconChevronRight({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

export function IconClock({ className = "w-4 h-4", ...props }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" className={className} {...props}>
      <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="1.6" />
      <path d="M10 6V10L12.8 11.8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="square" />
    </svg>
  );
}

