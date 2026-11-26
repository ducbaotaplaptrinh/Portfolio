import Image from "next/image";
import Link from "next/link";
import { getInitials, safeUrl } from "@/lib/format";
import { BrandMonogram } from "./icons";

type NavRoute = "home" | "projects" | "contact";

export function SiteHeader({
  active,
  brandName,
  avatarUrl,
  showProjects = true,
}: {
  active: NavRoute;
  brandName: string;
  avatarUrl?: string | null;
  showProjects?: boolean;
}) {
  const avatar = safeUrl(avatarUrl);
  const initials = getInitials(brandName);

  const linkClass = (isActive: boolean) =>
    isActive
      ? "px-3 py-1.5 text-sm bg-primary-container text-on-primary-container font-semibold rounded transition-colors"
      : "px-3 py-1.5 text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded transition-colors";

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-outline-variant/60">
      <div className="h-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 min-w-0 shrink-0">
          <BrandMonogram className="w-8 h-8 shrink-0" />
          <span className="font-headline font-semibold text-sm sm:text-base tracking-tight text-on-surface truncate max-w-[140px] sm:max-w-none">
            {brandName}
          </span>
        </Link>

        <nav
          aria-label="Điều hướng chính"
          className="flex items-center gap-1 sm:gap-2 overflow-x-auto"
        >
          <Link href="/" aria-current={active === "home" ? "page" : undefined} className={linkClass(active === "home")}>
            Trang chủ
          </Link>
          {showProjects && (
            <Link
              href="/projects"
              aria-current={active === "projects" ? "page" : undefined}
              className={linkClass(active === "projects")}
            >
              Dự án
            </Link>
          )}
          <Link
            href="/contact"
            aria-current={active === "contact" ? "page" : undefined}
            className={linkClass(active === "contact")}
          >
            Liên hệ
          </Link>
          <Link
            href="/admin"
            className="hidden sm:inline-flex px-3 py-1.5 text-sm text-on-surface-variant hover:text-on-surface hover:bg-surface-container rounded transition-colors"
          >
            Quản trị
          </Link>
        </nav>

        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <div className="relative flex items-center">
            {avatar ? (
              <Image
                src={avatar}
                alt={brandName}
                width={32}
                height={32}
                unoptimized
                className="w-8 h-8 rounded-full object-cover border border-outline-variant"
              />
            ) : (
              <div className="w-8 h-8 rounded-full bg-surface-container-high text-on-surface text-xs font-mono font-semibold flex items-center justify-center border border-outline-variant">
                {initials}
              </div>
            )}
            <span
              className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary rounded-full ring-2 ring-surface"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

