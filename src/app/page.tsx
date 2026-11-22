import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getPublicContent, getPublicSettings } from "@/db/public";
import { hasDatabaseUrl } from "@/db/config";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  if (!hasDatabaseUrl(process.env.DATABASE_URL)) return {};
  try {
    const settings = await getPublicSettings();
    return {
      title: settings?.seoTitle || "Portfolio",
      description: settings?.seoDescription || "Portfolio cá nhân",
    };
  } catch {
    return {};
  }
}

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

function period(start: string | null, end: string | null, current = false) {
  const format = (date: string) => date.slice(0, 7).split("-").reverse().join("/");
  return [start ? format(start) : null, current ? "Hiện tại" : end ? format(end) : null]
    .filter(Boolean)
    .join(" — ");
}

export default async function Home() {
  let data: Awaited<ReturnType<typeof getPublicContent>> | null = null;
  if (hasDatabaseUrl(process.env.DATABASE_URL)) {
    try {
      data = await getPublicContent();
    } catch {
      console.error("Unable to load public portfolio data");
    }
  }

  const profile = data?.profile;
  const settings = data?.settings;
  const showProjects = settings?.sections?.projects !== false;
  const showAbout = settings?.sections?.about !== false;

  const avatar = safeUrl(profile?.avatarUrl);
  const github = safeUrl(settings?.socialLinks?.github) || safeUrl(profile?.githubUrl);
  const linkedin = safeUrl(settings?.socialLinks?.linkedin) || safeUrl(profile?.linkedinUrl);
  const resume = safeUrl(profile?.resumeUrl);
  const displayName = profile?.fullName?.trim() || "Portfolio";
  const initials =
    profile?.fullName
      ?.trim()
      .split(/\s+/)
      .slice(-2)
      .map(word => word.charAt(0).toLocaleUpperCase("vi"))
      .join("") || "P";

  const abilities = data?.abilities ?? [];
  const skillGroups = abilities.reduce<Record<string, typeof abilities>>((acc, skill) => {
    const key = skill.category?.trim() || "Khác";
    if (!acc[key]) acc[key] = [];
    acc[key].push(skill);
    return acc;
  }, {});
  const skillCategoryEntries = Object.entries(skillGroups);

  const hasContactChannel = Boolean(profile?.email || github || linkedin);
  let sectionCounter = 0;
  const nextSectionIndex = () => String(++sectionCounter).padStart(2, "0");

  return (
    <>
      <header className="site-header">
        <div className="site-header-inner">
          <a className="brand-mark" href="#top">
            {displayName}
            <span>.</span>
          </a>
          <nav className="site-nav" aria-label="Điều hướng chính">
            {showProjects && <a href="#work">Dự án</a>}
            {showAbout && <a href="#about">Giới thiệu</a>}
            {!!data?.history.length && <a href="#experience">Kinh nghiệm</a>}
            {profile?.email && (
              <a className="nav-cta" href={`mailto:${profile.email}`}>
                Liên hệ
              </a>
            )}
          </nav>
        </div>
      </header>

      <main id="top" className="page-shell">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="hero-kicker">
              <span className="hero-kicker-dot" aria-hidden="true" />
              <span className="mono-label">
                {profile?.fullName ? "Hồ sơ cá nhân" : "Portfolio cá nhân"}
              </span>
            </div>

            <h1 id="hero-title" className="hero-title">
              {displayName}
            </h1>

            {profile?.headline && <p className="hero-headline">{profile.headline}</p>}
            {profile?.bio && <p className="hero-bio">{profile.bio}</p>}

            <div className="hero-actions">
              {showProjects && (
                <a className="btn btn-primary" href="#work">
                  Xem dự án <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              )}
              {resume && (
                <a className="btn btn-secondary" href={resume} target="_blank" rel="noreferrer">
                  Xem CV
                </a>
              )}
              {!resume && profile?.email && (
                <a className="btn btn-secondary" href={`mailto:${profile.email}`}>
                  Trao đổi công việc
                </a>
              )}
            </div>

            {(profile?.location || github || linkedin) && (
              <div className="hero-meta-strip">
                {profile?.location && (
                  <div className="hero-meta-item">
                    <span className="mono-label">Địa điểm</span>
                    <span className="hero-meta-value">{profile.location}</span>
                  </div>
                )}
                {github && (
                  <div className="hero-meta-item">
                    <span className="mono-label">Mã nguồn</span>
                    <a className="hero-meta-value inline-link" href={github} target="_blank" rel="noreferrer">
                      GitHub <span className="btn-arrow" aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
                {linkedin && (
                  <div className="hero-meta-item">
                    <span className="mono-label">Kết nối</span>
                    <a className="hero-meta-value inline-link" href={linkedin} target="_blank" rel="noreferrer">
                      LinkedIn <span className="btn-arrow" aria-hidden="true">↗</span>
                    </a>
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="hero-frame" aria-hidden="true">
            <div className="hero-portrait-box">
              {avatar ? (
                <Image
                  src={avatar}
                  width={560}
                  height={640}
                  alt=""
                  unoptimized
                  className="hero-portrait-img"
                />
              ) : (
                <span className="hero-monogram">{initials}</span>
              )}
            </div>
            <div className="hero-frame-footer">
              <span className="hero-frame-name">{displayName}</span>
              <span className="hero-frame-loc">
                {profile?.location || (data?.work.length ? `${data.work.length} dự án` : "Portfolio")}
              </span>
            </div>
          </div>
        </section>

        {!data && (
          <p className="content-notice" role="status">
            Dữ liệu portfolio hiện không khả dụng. Vui lòng thử lại sau.
          </p>
        )}

        {showProjects && (
          <section id="work" className="section-block" aria-labelledby="work-heading">
            <div className="section-header">
              <div>
                <p className="mono-label">{nextSectionIndex()} / Dự án chọn lọc</p>
                <h2 id="work-heading" className="section-heading">
                  Sản phẩm đã thực hiện
                </h2>
              </div>
              {!!data?.work.length && (
                <p className="section-lead">
                  Tổng hợp các dự án đã công khai kèm mô tả vai trò và phân tích chi tiết.
                </p>
              )}
            </div>

            {!data ? (
              <div className="empty-state">Không thể tải dự án lúc này.</div>
            ) : data.work.length ? (
              <div className="project-grid">
                {data.work.map((project, index) => {
                  const thumbnail = safeUrl(project.thumbnailUrl);
                  const demoUrl = safeUrl(project.demoUrl);
                  const dateLabel = period(project.startDate, project.endDate);
                  const isFeaturedCard = project.featured && index === 0 && data.work.length > 1;
                  return (
                    <article
                      className={`project-card${isFeaturedCard ? " is-featured" : ""}`}
                      key={project.id}
                    >
                      <div className="project-media">
                        {thumbnail ? (
                          <Image src={thumbnail} alt="" width={960} height={600} unoptimized />
                        ) : (
                          <div className="project-media-placeholder" aria-hidden="true">
                            {project.title.charAt(0).toLocaleUpperCase("vi")}
                          </div>
                        )}
                      </div>
                      <div className="project-body">
                        <div className="project-meta-row">
                          {project.featured && <span className="pill pill-accent">Nổi bật</span>}
                          {project.role && <span className="pill">{project.role}</span>}
                          {dateLabel && <span className="mono-label">{dateLabel}</span>}
                        </div>
                        <h3 className="project-title">
                          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                        </h3>
                        <p className="project-summary">{project.summary}</p>
                        <div className="project-footer">
                          <Link className="inline-link" href={`/projects/${project.slug}`}>
                            Xem chi tiết <span className="btn-arrow" aria-hidden="true">→</span>
                          </Link>
                          {demoUrl && (
                            <a
                              className="mono-label"
                              href={demoUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Live ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                Các dự án công khai sẽ được cập nhật tại đây.
              </div>
            )}
          </section>
        )}

        {showAbout && (
          <section id="about" className="section-block" aria-labelledby="about-heading">
            <div className="section-header">
              <div>
                <p className="mono-label">{nextSectionIndex()} / Giới thiệu</p>
                <h2 id="about-heading" className="section-heading">
                  Về tôi &amp; Kỹ năng
                </h2>
              </div>
            </div>

            <div className="about-layout">
              <div>
                <p className="about-prose">
                  {profile?.bio ??
                    (data
                      ? "Thông tin giới thiệu sẽ được cập nhật tại đây."
                      : "Dữ liệu giới thiệu hiện không khả dụng.")}
                </p>
                <div className="about-details">
                  {profile?.location && <span className="pill">{profile.location}</span>}
                  {profile?.email && (
                    <a className="pill" href={`mailto:${profile.email}`}>
                      {profile.email}
                    </a>
                  )}
                </div>
              </div>

              <div>
                {skillCategoryEntries.length > 0 ? (
                  <div className="skills-groups">
                    {skillCategoryEntries.map(([category, items]) => (
                      <div className="skill-group-card" key={category}>
                        <div className="skill-group-head">
                          <h3 className="skill-group-title">{category}</h3>
                          <span className="mono-label">{items.length}</span>
                        </div>
                        <div className="skill-tags">
                          {items.map(skill => (
                            <span className="skill-tag" key={skill.id}>
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">
                    Danh sách kỹ năng sẽ hiển thị theo nhóm sau khi được cập nhật.
                  </div>
                )}
              </div>
            </div>
          </section>
        )}

        {!!data?.history.length && (
          <section id="experience" className="section-block" aria-labelledby="experience-heading">
            <div className="section-header">
              <div>
                <p className="mono-label">{nextSectionIndex()} / Kinh nghiệm</p>
                <h2 id="experience-heading" className="section-heading">
                  Quá trình làm việc
                </h2>
              </div>
            </div>

            <div className="timeline-list">
              {data.history.map(item => (
                <article className="timeline-item" key={item.id}>
                  <div>
                    <h3 className="timeline-role">{item.position}</h3>
                    <p className="timeline-org">
                      {item.company}
                      {item.employmentType ? ` · ${item.employmentType}` : ""}
                    </p>
                    <span className="mono-label">
                      {period(item.startDate, item.endDate, item.isCurrent)}
                    </span>
                    {item.location && (
                      <p className="mono-label" style={{ marginTop: 6 }}>
                        {item.location}
                      </p>
                    )}
                  </div>
                  <div>{item.description && <p className="timeline-desc">{item.description}</p>}</div>
                </article>
              ))}
            </div>
          </section>
        )}

        {!!data?.study.length && (
          <section id="education" className="section-block" aria-labelledby="education-heading">
            <div className="section-header">
              <div>
                <p className="mono-label">{nextSectionIndex()} / Học vấn</p>
                <h2 id="education-heading" className="section-heading">
                  Quá trình học tập
                </h2>
              </div>
            </div>

            <div className="timeline-list">
              {data.study.map(item => (
                <article className="timeline-item" key={item.id}>
                  <div>
                    <h3 className="timeline-role">{item.institution}</h3>
                    <p className="timeline-org">
                      {[item.degree, item.fieldOfStudy].filter(Boolean).join(" · ")}
                    </p>
                    <span className="mono-label">{period(item.startDate, item.endDate)}</span>
                  </div>
                  <div>{item.description && <p className="timeline-desc">{item.description}</p>}</div>
                </article>
              ))}
            </div>
          </section>
        )}

        {hasContactChannel && (
          <section className="contact-banner" aria-labelledby="contact-heading">
            <div>
              <span className="mono-label" style={{ color: "rgba(247,249,245,0.65)" }}>
                Kết nối
              </span>
              <h2 id="contact-heading">Cùng trao đổi về dự án tiếp theo</h2>
              <p>
                Liên hệ trực tiếp qua email hoặc các kênh mạng xã hội để thảo luận về cơ hội hợp tác.
              </p>
            </div>
            <div className="hero-actions">
              {profile?.email && (
                <a className="btn btn-light" href={`mailto:${profile.email}`}>
                  Gửi email <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              )}
              {!profile?.email && github && (
                <a className="btn btn-light" href={github} target="_blank" rel="noreferrer">
                  Xem GitHub <span className="btn-arrow" aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="site-footer">
        <span>{displayName}</span>
        <div className="footer-links">
          {profile?.email && <a href={`mailto:${profile.email}`}>{profile.email}</a>}
          {github && (
            <a href={github} target="_blank" rel="noreferrer">
              GitHub
            </a>
          )}
          {linkedin && (
            <a href={linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
          )}
          <Link href="/admin">Quản trị</Link>
        </div>
      </footer>
    </>
  );
}
