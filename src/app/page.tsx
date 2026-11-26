import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactGatewayForm } from "@/components/contact-gateway-form";
import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUpRight,
  IconClock,
  IconCode,
  IconLayers,
  IconMail,
  IconServer,
  IconTerminal,
  IconUser,
} from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hasDatabaseUrl } from "@/db/config";
import { getPublicContent, getPublicSettings } from "@/db/public";
import { formatPeriod, getInitials, safeUrl } from "@/lib/format";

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

  const displayName = profile?.fullName?.trim() || "Portfolio";
  const avatar = safeUrl(profile?.avatarUrl);
  const github = safeUrl(settings?.socialLinks?.github) || safeUrl(profile?.githubUrl);
  const linkedin = safeUrl(settings?.socialLinks?.linkedin) || safeUrl(profile?.linkedinUrl);
  const resume = safeUrl(profile?.resumeUrl);
  const initials = getInitials(displayName);

  const abilities = data?.abilities ?? [];
  const skillGroups = abilities.reduce<Record<string, typeof abilities>>((acc, skill) => {
    const key = skill.category?.trim() || "Khác";
    if (!acc[key]) acc[key] = [];
    acc[key].push(skill);
    return acc;
  }, {});
  const skillCategoryEntries = Object.entries(skillGroups);

  const featuredProjects = (data?.work ?? []).slice(0, 4);
  const projectSkillsMap = data?.projectSkillsMap ?? {};
  const categoryIcons = [IconTerminal, IconLayers, IconServer, IconCode];

  return (
    <>
      <SiteHeader
        active="home"
        brandName={displayName}
        avatarUrl={profile?.avatarUrl}
        showProjects={showProjects}
      />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-144px)]">
        {/* Hero & Metric Ribbon */}
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-8 pb-16">
          <div
            className="absolute top-0 right-12 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none -z-10"
            aria-hidden="true"
          />

          {/* Top Telemetry Strip */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-outline-variant/60">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 px-2.5 py-1 text-xs font-mono font-medium tracking-tight bg-tertiary-container text-on-tertiary-container rounded">
                <span className="w-1.5 h-1.5 rounded-full bg-tertiary" aria-hidden="true" />
                HỒ SƠ CÁ NHÂN
              </span>
              {profile?.location && (
                <span className="text-xs text-on-surface-variant font-mono uppercase">
                  {profile.location}
                </span>
              )}
            </div>
            <div className="hidden sm:flex items-center gap-6 text-xs font-mono text-on-surface-variant">
              <span>PORTFOLIO CMS</span>
              <span className="text-on-surface font-semibold">
                TRẠNG THÁI: {data ? "TRỰC TUYẾN" : "NGOẠI TUYẾN"}
              </span>
            </div>
          </div>

          {!data && (
            <div
              role="status"
              className="mt-6 p-4 bg-error-container text-on-error-container border border-error/25 text-xs font-medium"
            >
              Dữ liệu portfolio hiện không khả dụng. Vui lòng thử lại sau.
            </div>
          )}

          {/* Hero Main Copy */}
          <div className="pt-10 lg:pt-16 pb-10">
            <div className="max-w-4xl">
              <p className="text-xs uppercase tracking-widest font-mono text-primary font-semibold mb-4">
                {"// Portfolio & Hệ thống dự án"}
              </p>
              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-light tracking-tight text-on-surface leading-[1.08]">
                {displayName}
              </h1>
              {profile?.headline && (
                <p className="mt-4 text-xl sm:text-2xl font-semibold text-on-surface tracking-tight">
                  {profile.headline}
                </p>
              )}
              {profile?.bio && (
                <p className="mt-5 text-base sm:text-lg text-on-surface-variant max-w-2xl font-normal leading-relaxed whitespace-pre-wrap">
                  {profile.bio}
                </p>
              )}

              <div className="mt-9 flex flex-wrap items-center gap-4">
                {showProjects && (
                  <a
                    href="#featured-work"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-primary text-on-primary text-sm font-semibold tracking-wide hover:bg-on-primary-fixed-variant transition-colors shadow-sm"
                  >
                    <span>Xem dự án</span>
                    <IconArrowDown className="w-4 h-4" />
                  </a>
                )}
                {resume ? (
                  <a
                    href={resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-medium tracking-wide transition-colors"
                  >
                    <span>Xem CV</span>
                    <IconArrowUpRight className="w-4 h-4" />
                  </a>
                ) : (
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 px-6 h-12 bg-surface-container hover:bg-surface-container-high text-on-surface text-sm font-medium tracking-wide transition-colors"
                  >
                    <span>Liên hệ hợp tác</span>
                    <IconArrowUpRight className="w-4 h-4" />
                  </Link>
                )}

                {(github || linkedin) && (
                  <div className="flex items-center gap-2 pl-1">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noreferrer"
                        title="GitHub"
                        aria-label="GitHub"
                        className="p-2.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                      >
                        <IconCode className="w-5 h-5" />
                      </a>
                    )}
                    {linkedin && (
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noreferrer"
                        title="LinkedIn"
                        aria-label="LinkedIn"
                        className="p-2.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                      >
                        <IconUser className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Real Database Metric Counter Ribbon */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-outline-variant/60 my-4 border border-outline-variant/60 shadow-sm overflow-hidden">
            <div className="bg-surface p-6 flex flex-col justify-between">
              <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">
                Dự án công khai
              </span>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl lg:text-4xl font-light text-on-surface tracking-tight">
                  {data?.work.length ?? 0}
                </span>
                <span className="text-xs font-mono text-primary font-medium">PUBLISHED</span>
              </div>
              <p className="mt-1 text-xs text-on-surface-variant">Sản phẩm đã hoàn thiện</p>
            </div>

            <div className="bg-surface p-6 flex flex-col justify-between">
              <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">
                Kỹ năng
              </span>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl lg:text-4xl font-light text-on-surface tracking-tight">
                  {abilities.length}
                </span>
                <span className="text-xs font-mono text-tertiary font-medium">
                  {skillCategoryEntries.length} NHÓM
                </span>
              </div>
              <p className="mt-1 text-xs text-on-surface-variant">Công cụ &amp; công nghệ</p>
            </div>

            <div className="bg-surface p-6 flex flex-col justify-between">
              <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">
                Kinh nghiệm
              </span>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl lg:text-4xl font-light text-on-surface tracking-tight">
                  {data?.history.length ?? 0}
                </span>
                <span className="text-xs font-mono text-on-surface-variant font-medium">VỊ TRÍ</span>
              </div>
              <p className="mt-1 text-xs text-on-surface-variant">Quá trình công tác</p>
            </div>

            <div className="bg-surface p-6 flex flex-col justify-between">
              <span className="text-xs font-mono text-on-surface-variant tracking-wider uppercase">
                Học vấn
              </span>
              <div className="mt-4 flex items-baseline gap-1.5">
                <span className="text-3xl lg:text-4xl font-light text-on-surface tracking-tight">
                  {data?.study.length ?? 0}
                </span>
                <span className="text-xs font-mono text-on-surface-variant font-medium">CHƯƠNG TRÌNH</span>
              </div>
              <p className="mt-1 text-xs text-on-surface-variant">Đào tạo chuyên môn</p>
            </div>
          </div>
        </div>

        {/* 01 / Profile, Experience & Education */}
        {showAbout && (
          <section id="about" className="w-full bg-surface-container-low py-16 sm:py-24 border-t border-outline-variant/60">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
                {/* Left Column: Portrait & Bio */}
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-secondary font-semibold">
                      01 / Hồ sơ &amp; Định hướng
                    </span>
                    <h2 className="mt-3 text-2xl sm:text-3xl font-light text-on-surface tracking-tight">
                      Giới thiệu <span className="font-semibold">bản thân</span>
                    </h2>
                    <p className="mt-5 text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                      {profile?.bio ??
                        (data
                          ? "Thông tin giới thiệu chi tiết sẽ được cập nhật tại đây."
                          : "Dữ liệu giới thiệu hiện không khả dụng.")}
                    </p>
                  </div>

                  {/* Portrait / Monogram Plate */}
                  <div className="mt-8 relative group overflow-hidden bg-surface-container shadow-sm border border-outline-variant/60">
                    <div className="relative h-80 w-full bg-surface-container-high flex items-center justify-center overflow-hidden">
                      {avatar ? (
                        <Image
                          src={avatar}
                          alt={displayName}
                          width={560}
                          height={640}
                          unoptimized
                          className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <span className="font-mono text-7xl font-semibold tracking-tight text-on-surface/20 select-none">
                          {initials}
                        </span>
                      )}
                    </div>
                    <div className="bg-surface/95 backdrop-blur-sm px-4 py-3 flex items-center justify-between text-xs font-mono border-t border-outline-variant/60">
                      <span className="text-on-surface font-medium">{displayName}</span>
                      <span className="text-on-surface-variant">
                        {profile?.location || "PROFILE"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Career Timeline & Education */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-10">
                  <div>
                    <h3 className="text-xs font-mono uppercase tracking-widest text-on-surface-variant font-semibold mb-5">
                      Kinh nghiệm làm việc
                    </h3>
                    {data?.history.length ? (
                      <div className="space-y-4">
                        {data.history.map(item => (
                          <article
                            key={item.id}
                            className="p-5 bg-surface shadow-sm border border-outline-variant/60 hover:shadow-md transition-shadow"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono">
                              <span className="font-semibold text-primary uppercase">
                                {item.position} • {item.company}
                              </span>
                              <span className="text-on-surface-variant">
                                {formatPeriod(item.startDate, item.endDate, item.isCurrent)}
                              </span>
                            </div>
                            {(item.employmentType || item.location) && (
                              <p className="mt-1.5 text-xs font-mono text-on-surface-variant">
                                {[item.employmentType, item.location].filter(Boolean).join(" · ")}
                              </p>
                            )}
                            {item.description && (
                              <p className="mt-2.5 text-xs text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                                {item.description}
                              </p>
                            )}
                          </article>
                        ))}
                      </div>
                    ) : (
                      <div className="p-5 bg-surface border border-dashed border-outline-variant text-xs text-on-surface-variant">
                        Chưa có dữ liệu kinh nghiệm làm việc được cập nhật.
                      </div>
                    )}
                  </div>

                  {!!data?.study.length && (
                    <div>
                      <h3 className="text-xs font-mono uppercase tracking-widest text-on-surface-variant font-semibold mb-4">
                        Quá trình học tập
                      </h3>
                      <div className="space-y-4">
                        {data.study.map(item => (
                          <article
                            key={item.id}
                            className="p-5 bg-surface shadow-sm border border-outline-variant/60"
                          >
                            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs font-mono">
                              <span className="font-semibold text-on-surface uppercase">
                                {item.institution}
                              </span>
                              <span className="text-on-surface-variant">
                                {formatPeriod(item.startDate, item.endDate)}
                              </span>
                            </div>
                            {(item.degree || item.fieldOfStudy) && (
                              <p className="mt-1.5 text-sm font-medium text-on-surface">
                                {[item.degree, item.fieldOfStudy].filter(Boolean).join(" · ")}
                              </p>
                            )}
                            {item.description && (
                              <p className="mt-2 text-xs text-on-surface-variant leading-relaxed whitespace-pre-wrap">
                                {item.description}
                              </p>
                            )}
                          </article>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 02 / Structured Toolchain (Skills) */}
        {showAbout && (
          <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-16 sm:py-24">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-outline-variant/60">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                  02 / Năng lực kỹ thuật
                </span>
                <h2 className="mt-2 text-3xl font-light text-on-surface tracking-tight">
                  Kỹ năng <span className="font-semibold">chuyên môn</span>
                </h2>
              </div>
              <p className="text-xs font-mono text-on-surface-variant max-w-sm">
                Hệ thống công nghệ và công cụ thực chiến được phân nhóm theo lĩnh vực.
              </p>
            </div>

            {skillCategoryEntries.length > 0 ? (
              <div
                className={`mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 ${
                  skillCategoryEntries.length === 1
                    ? "lg:grid-cols-1"
                    : skillCategoryEntries.length === 2
                      ? "lg:grid-cols-2"
                      : skillCategoryEntries.length === 3
                        ? "lg:grid-cols-3"
                        : "lg:grid-cols-4"
                }`}
              >
                {skillCategoryEntries.map(([category, items], idx) => {
                  const IconComp = categoryIcons[idx % categoryIcons.length];
                  return (
                    <div
                      key={category}
                      className="p-6 bg-surface-container flex flex-col justify-between border border-outline-variant/60"
                    >
                      <div>
                        <div className="flex items-center justify-between">
                          <IconComp className="w-6 h-6 text-primary" />
                          <span className="text-[10px] font-mono text-on-surface-variant">
                            CAT_{String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                        <h3 className="mt-4 text-base font-semibold text-on-surface">{category}</h3>
                        <p className="mt-1 text-xs text-on-surface-variant font-mono">
                          {items.length} kỹ năng
                        </p>
                      </div>
                      <div className="mt-6 flex flex-wrap gap-2">
                        {items.map(skill => (
                          <span
                            key={skill.id}
                            className="px-2.5 py-1 text-xs font-mono bg-surface text-on-surface shadow-sm border border-outline-variant/50"
                          >
                            {skill.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-8 p-8 bg-surface-container-low border border-dashed border-outline-variant text-center text-xs text-on-surface-variant">
                Danh sách kỹ năng theo nhóm sẽ hiển thị tại đây sau khi được cập nhật trong CMS.
              </div>
            )}
          </section>
        )}

        {/* 03 / Selected Projects */}
        {showProjects && (
          <section
            id="featured-work"
            className="w-full bg-surface-container-low py-16 sm:py-24 border-t border-outline-variant/60"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-secondary font-semibold">
                    03 / Sản phẩm chọn lọc
                  </span>
                  <h2 className="mt-2 text-3xl font-light text-on-surface tracking-tight">
                    Dự án <span className="font-semibold">tiêu biểu</span>
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-primary hover:underline"
                >
                  <span>XEM TẤT CẢ ({data?.work.length ?? 0} DỰ ÁN)</span>
                  <IconArrowRight className="w-4 h-4" />
                </Link>
              </div>

              {featuredProjects.length > 0 ? (
                <div className="space-y-10">
                  {featuredProjects.map((project, index) => {
                    const thumbnail = safeUrl(project.thumbnailUrl);
                    const demoUrl = safeUrl(project.demoUrl);
                    const repoUrl = safeUrl(project.githubUrl);
                    const attachedSkills = projectSkillsMap[project.id] ?? [];
                    const reversed = index % 2 === 1;

                    return (
                      <article
                        key={project.id}
                        className="grid grid-cols-1 lg:grid-cols-12 bg-surface shadow-sm border border-outline-variant/60 overflow-hidden group"
                      >
                        <div
                          className={`lg:col-span-7 relative h-72 sm:h-96 lg:min-h-[340px] overflow-hidden bg-surface-container ${
                            reversed ? "lg:order-2" : ""
                          }`}
                        >
                          {thumbnail ? (
                            <Image
                              src={thumbnail}
                              alt={project.title}
                              width={960}
                              height={600}
                              unoptimized
                              className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-500"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center bg-surface-container-high font-mono text-6xl text-on-surface/15">
                              {String(index + 1).padStart(2, "0")}
                            </div>
                          )}
                          <div className="absolute top-4 left-4">
                            <span className="px-2.5 py-1 text-[10px] font-mono tracking-widest uppercase bg-surface/95 backdrop-blur-sm text-on-surface shadow-sm border border-outline-variant/60">
                              Case Study {String(index + 1).padStart(2, "0")}
                            </span>
                          </div>
                        </div>

                        <div
                          className={`lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between ${
                            reversed ? "lg:order-1" : ""
                          }`}
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-primary font-medium">
                              <span>{project.role || "DỰ ÁN CÔNG KHAI"}</span>
                              {project.featured && (
                                <span className="px-1.5 py-0.5 text-[10px] bg-primary-container text-on-primary-fixed-variant">
                                  NỔI BẬT
                                </span>
                              )}
                            </div>
                            <h3 className="mt-3 text-2xl font-semibold text-on-surface tracking-tight">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="hover:text-primary transition-colors"
                              >
                                {project.title}
                              </Link>
                            </h3>
                            <p className="mt-4 text-sm text-on-surface-variant leading-relaxed">
                              {project.summary}
                            </p>
                            {attachedSkills.length > 0 && (
                              <div className="mt-6 flex flex-wrap gap-2">
                                {attachedSkills.map(skill => (
                                  <span
                                    key={skill.id}
                                    className="px-2 py-0.5 text-xs font-mono bg-surface-container text-on-surface-variant border border-outline-variant/60"
                                  >
                                    {skill.name}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div className="mt-8 pt-6 border-t border-outline-variant/60 flex flex-wrap items-center gap-5">
                            <Link
                              href={`/projects/${project.slug}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:text-on-primary-fixed-variant transition-colors"
                            >
                              <span>XEM CHI TIẾT</span>
                              <IconArrowRight className="w-3.5 h-3.5" />
                            </Link>
                            {demoUrl && (
                              <a
                                href={demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-mono text-on-surface-variant hover:text-on-surface transition-colors"
                              >
                                <span>LIVE DEMO</span>
                                <IconArrowUpRight className="w-3.5 h-3.5" />
                              </a>
                            )}
                            {repoUrl && (
                              <a
                                href={repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-1.5 text-xs font-mono text-on-surface-variant hover:text-on-surface transition-colors"
                              >
                                <span>MÃ NGUỒN</span>
                                <IconTerminal className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="p-10 bg-surface border border-dashed border-outline-variant text-center text-sm text-on-surface-variant">
                  Các dự án công khai sẽ được cập nhật tại đây.
                </div>
              )}
            </div>
          </section>
        )}

        {/* 04 / Initiation & Quick Contact Gateway */}
        <section
          id="contact"
          className="w-full bg-surface py-16 sm:py-24 border-t border-outline-variant/60"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                    04 / Kết nối
                  </span>
                  <h2 className="mt-3 text-3xl sm:text-5xl font-light text-on-surface tracking-tight leading-tight">
                    Sẵn sàng trao đổi <br />
                    <span className="font-semibold text-on-surface">về dự án tiếp theo?</span>
                  </h2>
                  <p className="mt-6 text-sm text-on-surface-variant max-w-md leading-relaxed">
                    Gửi tin nhắn trực tiếp hoặc chọn phương thức liên hệ bên dưới để bắt đầu trao đổi
                    về công việc và cơ hội hợp tác.
                  </p>
                </div>

                <div className="mt-10 pt-6 border-t border-outline-variant/60 space-y-3 font-mono text-xs text-on-surface-variant">
                  {profile?.email && (
                    <div className="flex items-center gap-3">
                      <IconMail className="w-4 h-4 text-primary shrink-0" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="hover:text-on-surface text-on-surface font-medium transition-colors"
                      >
                        {profile.email}
                      </a>
                    </div>
                  )}
                  {profile?.location && (
                    <div className="flex items-center gap-3">
                      <IconClock className="w-4 h-4 text-tertiary shrink-0" />
                      <span>KHU VỰC: {profile.location}</span>
                    </div>
                  )}
                  <div className="pt-2">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1.5 text-primary font-semibold hover:underline"
                    >
                      <span>MỞ TRANG LIÊN HỆ CHI TIẾT</span>
                      <IconArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 bg-surface-container p-6 sm:p-10 shadow-sm border border-outline-variant/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-6 border-b border-outline-variant/60">
                    <h3 className="text-sm font-semibold text-on-surface uppercase tracking-wider font-mono">
                      Gửi yêu cầu liên hệ
                    </h3>
                    <span className="text-xs font-mono text-tertiary font-semibold">ONLINE</span>
                  </div>
                  <ContactGatewayForm variant="compact" />
                </div>

                {(github || linkedin || resume) && (
                  <div className="mt-6 pt-4 border-t border-outline-variant/60 flex items-center justify-between text-xs font-mono text-on-surface-variant">
                    <span>KÊNH KẾT NỐI</span>
                    <div className="flex items-center gap-4">
                      {github && (
                        <a href={github} target="_blank" rel="noreferrer" className="hover:text-on-surface">
                          GH
                        </a>
                      )}
                      {linkedin && (
                        <a href={linkedin} target="_blank" rel="noreferrer" className="hover:text-on-surface">
                          LI
                        </a>
                      )}
                      {resume && (
                        <a href={resume} target="_blank" rel="noreferrer" className="hover:text-on-surface">
                          CV
                        </a>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        brandName={displayName}
        email={profile?.email}
        githubUrl={github}
        linkedinUrl={linkedin}
      />
    </>
  );
}
