import Link from "next/link";
import { safeUrl } from "@/lib/format";

export function SiteFooter({
  brandName,
  email,
  githubUrl,
  linkedinUrl,
  description,
}: {
  brandName: string;
  email?: string | null;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  description?: string;
}) {
  const github = safeUrl(githubUrl);
  const linkedin = safeUrl(linkedinUrl);

  return (
    <footer className="w-full bg-surface-container-low border-t border-outline-variant/60 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-headline font-semibold text-on-surface">{brandName}</span>
          {description && <span className="max-w-md leading-relaxed">{description}</span>}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5">
          {email && (
            <a href={`mailto:${email}`} className="hover:text-on-surface transition-colors">
              {email}
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              GitHub
            </a>
          )}
          {linkedin && (
            <a
              href={linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-on-surface transition-colors"
            >
              LinkedIn
            </a>
          )}
          <Link href="/contact" className="hover:text-on-surface transition-colors">
            Liên hệ
          </Link>
          <Link href="/admin" className="hover:text-on-surface transition-colors font-medium">
            Quản trị
          </Link>
        </div>
      </div>
    </footer>
  );
}

