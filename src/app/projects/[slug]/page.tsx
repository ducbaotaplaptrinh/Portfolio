import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import DatabaseSetup from "@/components/database-setup";
import { IconArrowUpRight, IconChevronLeft, IconCode } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hasDatabaseUrl } from "@/db/config";
import { getPublicContent, getPublishedProject } from "@/db/public";
import { formatPeriod, safeUrl } from "@/lib/format";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  if (!hasDatabaseUrl(process.env.DATABASE_URL)) return {};
  const { slug } = await params;
  const project = await getPublishedProject(slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  if (!hasDatabaseUrl(process.env.DATABASE_URL)) return <DatabaseSetup />;

  const { slug } = await params;
  const [project, content] = await Promise.all([
    getPublishedProject(slug),
    getPublicContent().catch(() => null),
  ]);
  if (!project) notFound();

  const coverUrl = safeUrl(project.thumbnailUrl);
  const demoUrl = safeUrl(project.demoUrl);
  const githubUrl = safeUrl(project.githubUrl);
  const dateLabel = formatPeriod(project.startDate, project.endDate);
  const bodyCopy = project.content || project.description;
  const brandName = content?.profile?.fullName?.trim() || "Portfolio";

  return (
    <>
      <SiteHeader
        active="projects"
        brandName={brandName}
        avatarUrl={content?.profile?.avatarUrl}
        showProjects={content?.settings?.sections?.projects !== false}
      />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-144px)]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-on-surface-variant hover:text-primary transition-colors mb-8"
          >
            <IconChevronLeft className="w-4 h-4" />
            <span>QUAY LẠI DANH SÁCH DỰ ÁN</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-primary-container text-on-primary-container">
              CASE STUDY
            </span>
            {project.featured && (
              <span className="px-2.5 py-0.5 text-xs font-mono font-semibold bg-tertiary-container text-on-tertiary-container">
                NỔI BẬT
              </span>
            )}
          </div>

          <h1 className="font-headline text-3xl sm:text-5xl font-semibold tracking-tight text-on-surface leading-tight">
            {project.title}
          </h1>
          <p className="mt-4 text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          {(project.role || dateLabel || demoUrl || githubUrl || project.skills.length > 0) && (
            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-outline-variant/60 border border-outline-variant/60">
              {project.role && (
                <div className="bg-surface-container-low p-4">
                  <dt className="text-[11px] font-mono uppercase text-on-surface-variant">Vai trò</dt>
                  <dd className="mt-1 text-sm font-semibold text-on-surface">{project.role}</dd>
                </div>
              )}
              {dateLabel && (
                <div className="bg-surface-container-low p-4">
                  <dt className="text-[11px] font-mono uppercase text-on-surface-variant">Thời gian</dt>
                  <dd className="mt-1 text-sm font-semibold text-on-surface font-mono">{dateLabel}</dd>
                </div>
              )}
              {project.skills.length > 0 && (
                <div className="bg-surface-container-low p-4 sm:col-span-2">
                  <dt className="text-[11px] font-mono uppercase text-on-surface-variant">
                    Công nghệ sử dụng
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {project.skills.map(skill => (
                      <span
                        key={skill.id}
                        className="px-2 py-0.5 text-[11px] font-mono bg-surface text-on-surface border border-outline-variant/60"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
          )}

          {(demoUrl || githubUrl) && (
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {demoUrl && (
                <a
                  href={demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
                >
                  <span>Mở bản chạy thử</span>
                  <IconArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-surface-container hover:bg-surface-container-high text-on-surface text-xs font-semibold uppercase tracking-wider border border-outline-variant transition-colors"
                >
                  <IconCode className="w-4 h-4" />
                  <span>Xem mã nguồn</span>
                </a>
              )}
            </div>
          )}

          {coverUrl && (
            <div className="mt-10 bg-surface-container border border-outline-variant/60 shadow-sm overflow-hidden">
              <Image
                src={coverUrl}
                alt={project.title}
                width={1200}
                height={750}
                unoptimized
                className="w-full h-auto block"
              />
            </div>
          )}

          <div className="mt-10">
            {bodyCopy ? (
              <article className="bg-surface-container-low border border-outline-variant/60 p-6 sm:p-10 text-sm sm:text-base text-on-surface leading-relaxed whitespace-pre-wrap">
                {bodyCopy}
              </article>
            ) : (
              <div className="p-8 bg-surface-container-low border border-dashed border-outline-variant text-center text-sm text-on-surface-variant">
                Nội dung phân tích chi tiết của dự án đang được cập nhật.
              </div>
            )}
          </div>
        </div>
      </main>

      <SiteFooter
        brandName={brandName}
        email={content?.profile?.email}
        githubUrl={content?.settings?.socialLinks?.github || content?.profile?.githubUrl}
        linkedinUrl={content?.settings?.socialLinks?.linkedin || content?.profile?.linkedinUrl}
      />
    </>
  );
}
