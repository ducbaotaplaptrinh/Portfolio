import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DatabaseSetup from "@/components/database-setup";
import { hasDatabaseUrl } from "@/db/config";
import { getPublishedProject } from "@/db/public";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

function safeUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;
  if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return value;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : null;
  } catch {
    return null;
  }
}

function period(start: string | null, end: string | null) {
  const format = (date: string) => date.slice(0, 7).split("-").reverse().join("/");
  return [start ? format(start) : null, end ? format(end) : null].filter(Boolean).join(" — ");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!hasDatabaseUrl(process.env.DATABASE_URL)) return {};
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  if (!hasDatabaseUrl(process.env.DATABASE_URL)) return <DatabaseSetup />;

  const { slug } = await params;
  const project = await getPublishedProject(slug);
  if (!project) notFound();

  const coverUrl = safeUrl(project.thumbnailUrl);
  const demoUrl = safeUrl(project.demoUrl);
  const githubUrl = safeUrl(project.githubUrl);
  const dateLabel = period(project.startDate, project.endDate);
  const bodyCopy = project.content || project.description;

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <Link className="brand-mark" href="/">
            Portfolio<span>.</span>
          </Link>
          <nav className="site-nav" aria-label="Điều hướng dự án">
            <Link href="/#work">← Danh sách dự án</Link>
          </nav>
        </div>
      </header>

      <main className="case-study-shell">
        <Link className="case-study-back" href="/#work">
          ← Quay lại danh sách dự án
        </Link>

        <div className="project-meta-row">
          <span className="mono-label">Case Study</span>
          {project.featured && <span className="pill pill-accent">Dự án nổi bật</span>}
        </div>

        <h1 className="case-study-title">{project.title}</h1>
        <p className="case-study-summary">{project.summary}</p>

        {(project.role || dateLabel || demoUrl || githubUrl) && (
          <dl className="case-study-meta">
            {project.role && (
              <div>
                <dt className="mono-label">Vai trò</dt>
                <dd style={{ margin: "6px 0 0", fontWeight: 600 }}>{project.role}</dd>
              </div>
            )}
            {dateLabel && (
              <div>
                <dt className="mono-label">Thời gian</dt>
                <dd style={{ margin: "6px 0 0", fontWeight: 600 }}>{dateLabel}</dd>
              </div>
            )}
            {(demoUrl || githubUrl) && (
              <div>
                <dt className="mono-label">Liên kết</dt>
                <dd style={{ margin: "6px 0 0", display: "flex", gap: 16, flexWrap: "wrap" }}>
                  {demoUrl && (
                    <a className="inline-link" href={demoUrl} target="_blank" rel="noreferrer">
                      Xem sản phẩm ↗
                    </a>
                  )}
                  {githubUrl && (
                    <a className="inline-link" href={githubUrl} target="_blank" rel="noreferrer">
                      Mã nguồn ↗
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        )}

        {coverUrl && (
          <div className="case-study-cover">
            <Image src={coverUrl} alt={project.title} width={1200} height={750} unoptimized />
          </div>
        )}

        {bodyCopy ? (
          <article className="case-study-body">{bodyCopy}</article>
        ) : (
          <div className="empty-state">Nội dung phân tích chi tiết đang được cập nhật.</div>
        )}

        <div className="case-study-actions">
          <Link className="btn btn-secondary" href="/#work">
            ← Xem các dự án khác
          </Link>
          {demoUrl && (
            <a className="btn btn-primary" href={demoUrl} target="_blank" rel="noreferrer">
              Mở trang demo <span className="btn-arrow" aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      </main>
    </>
  );
}
