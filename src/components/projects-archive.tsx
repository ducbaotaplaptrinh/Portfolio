"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { projects, skills } from "@/db/schema";
import { formatPeriod, safeUrl } from "@/lib/format";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconClose,
  IconCode,
  IconSearch,
} from "./icons";

type Project = typeof projects.$inferSelect;
type Skill = typeof skills.$inferSelect;

export function ProjectsArchive({
  items,
  projectSkillsMap,
}: {
  items: Project[];
  projectSkillsMap: Record<string, Skill[]>;
}) {
  const [selectedFilter, setSelectedFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"order" | "recent" | "title">("order");
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerProject(null);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const categories = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of items) {
      const cat = p.role?.trim();
      if (cat) map.set(cat, (map.get(cat) ?? 0) + 1);
    }
    return Array.from(map.entries());
  }, [items]);

  const featuredCount = useMemo(() => items.filter(p => p.featured).length, [items]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = items.filter(project => {
      const matchesFilter =
        selectedFilter === "all" ||
        (selectedFilter === "featured" && project.featured) ||
        project.role?.trim() === selectedFilter;
      if (!matchesFilter) return false;
      if (!q) return true;
      const attached = projectSkillsMap[project.id] ?? [];
      const stackText = attached.map(s => s.name.toLowerCase()).join(" ");
      return (
        project.title.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        (project.role ?? "").toLowerCase().includes(q) ||
        stackText.includes(q)
      );
    });

    return [...list].sort((a, b) => {
      if (sortBy === "title") return a.title.localeCompare(b.title, "vi");
      if (sortBy === "recent") {
        const da = a.startDate || String(a.createdAt);
        const db = b.startDate || String(b.createdAt);
        return db.localeCompare(da);
      }
      return a.displayOrder - b.displayOrder;
    });
  }, [items, projectSkillsMap, searchQuery, selectedFilter, sortBy]);

  const drawerSkills = drawerProject ? projectSkillsMap[drawerProject.id] ?? [] : [];
  const drawerCover = drawerProject ? safeUrl(drawerProject.thumbnailUrl) : null;
  const drawerDemo = drawerProject ? safeUrl(drawerProject.demoUrl) : null;
  const drawerRepo = drawerProject ? safeUrl(drawerProject.githubUrl) : null;

  return (
    <>
      {/* Filter & Search Toolbar */}
      <section className="w-full bg-surface px-4 sm:px-6 lg:px-12 pt-8 pb-4">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1 overflow-x-auto pb-2 lg:pb-0">
            <button
              type="button"
              onClick={() => setSelectedFilter("all")}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                selectedFilter === "all"
                  ? "bg-on-surface text-surface"
                  : "bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
              }`}
            >
              Tất cả ({items.length})
            </button>
            {featuredCount > 0 && (
              <button
                type="button"
                onClick={() => setSelectedFilter("featured")}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  selectedFilter === "featured"
                    ? "bg-on-surface text-surface"
                    : "bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                }`}
              >
                Nổi bật ({featuredCount})
              </button>
            )}
            {categories.map(([cat, total]) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedFilter(cat)}
                className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  selectedFilter === cat
                    ? "bg-on-surface text-surface"
                    : "bg-surface-container-low text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high"
                }`}
              >
                {cat} ({total})
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative flex items-center bg-surface-container-low h-10 px-3 min-w-[240px] border border-outline-variant/60">
              <IconSearch className="w-4 h-4 text-secondary mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Tìm theo tên, công nghệ, vai trò..."
                aria-label="Tìm kiếm dự án"
                className="bg-transparent text-xs w-full text-on-surface focus:outline-none placeholder:text-on-surface-variant"
              />
            </div>

            <div className="relative flex items-center bg-surface-container-low h-10 px-3 border border-outline-variant/60">
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as "order" | "recent" | "title")}
                aria-label="Sắp xếp dự án"
                className="bg-transparent text-xs text-on-surface focus:outline-none cursor-pointer pr-2 uppercase tracking-wider font-semibold"
              >
                <option value="order">Sắp xếp: Thứ tự ưu tiên</option>
                <option value="recent">Sắp xếp: Mới nhất</option>
                <option value="title">Sắp xếp: Tên A–Z</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Project Grid */}
      <section className="w-full bg-surface px-4 sm:px-6 lg:px-12 py-8">
        {filteredItems.length > 0 ? (
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map(project => {
              const thumbnail = safeUrl(project.thumbnailUrl);
              const demo = safeUrl(project.demoUrl);
              const repo = safeUrl(project.githubUrl);
              const attached = projectSkillsMap[project.id] ?? [];
              const timeLabel = formatPeriod(project.startDate, project.endDate);

              return (
                <article
                  key={project.id}
                  className="flex flex-col bg-surface-container-low hover:bg-surface-container transition-all duration-200 group shadow-sm border border-outline-variant/60"
                >
                  <div className="relative h-48 w-full overflow-hidden bg-surface-container-high">
                    {thumbnail ? (
                      <Image
                        src={thumbnail}
                        alt={project.title}
                        width={640}
                        height={384}
                        unoptimized
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-surface-container-high text-on-surface-variant/30 font-mono text-4xl font-semibold">
                        {project.title.charAt(0).toLocaleUpperCase("vi")}
                      </div>
                    )}
                    <div className="absolute top-3 left-3 bg-on-surface/90 text-surface text-[11px] font-mono px-2 py-0.5 backdrop-blur-sm">
                      {project.role || "CASE STUDY"}
                      {timeLabel ? ` // ${timeLabel}` : ""}
                    </div>
                    {project.featured && (
                      <div className="absolute top-3 right-3 bg-primary text-on-primary text-[11px] font-semibold px-2 py-0.5">
                        Nổi bật
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h2 className="font-headline font-semibold text-lg text-on-surface group-hover:text-primary transition-colors">
                          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                        </h2>
                      </div>
                      <p className="text-xs text-on-surface-variant leading-relaxed line-clamp-3 mb-4">
                        {project.summary}
                      </p>
                      {attached.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-5">
                          {attached.slice(0, 5).map(skill => (
                            <span
                              key={skill.id}
                              className="text-[11px] font-mono px-2 py-0.5 bg-surface text-on-surface border border-outline-variant/60"
                            >
                              {skill.name}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-xs font-mono text-on-surface-variant hover:text-primary transition-colors"
                      >
                        /projects/{project.slug}
                      </Link>
                      <div className="flex items-center gap-1.5">
                        {repo && (
                          <a
                            href={repo}
                            target="_blank"
                            rel="noreferrer"
                            title="Mã nguồn"
                            aria-label={`Mã nguồn ${project.title}`}
                            className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            <IconCode className="w-4 h-4" />
                          </a>
                        )}
                        {demo && (
                          <a
                            href={demo}
                            target="_blank"
                            rel="noreferrer"
                            title="Xem Demo"
                            aria-label={`Demo ${project.title}`}
                            className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high transition-colors"
                          >
                            <IconArrowUpRight className="w-4 h-4" />
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setDrawerProject(project)}
                          className="px-3 py-1.5 text-xs font-semibold bg-primary text-on-primary hover:bg-on-primary-fixed-variant transition-colors"
                        >
                          Case Study
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto py-16 px-6 text-center bg-surface-container-low border border-outline-variant/60">
            <p className="font-headline font-semibold text-base text-on-surface">
              {items.length === 0
                ? "Chưa có dự án công khai nào được đăng tải"
                : "Không tìm thấy dự án phù hợp"}
            </p>
            <p className="text-xs text-on-surface-variant max-w-md mx-auto mt-1">
              {items.length === 0
                ? "Các dự án đã duyệt và chọn trạng thái Công khai trong trang quản trị sẽ hiển thị tại đây."
                : "Hãy thử đổi từ khóa tìm kiếm hoặc chọn lại bộ lọc danh mục."}
            </p>
          </div>
        )}
      </section>

      {/* Slide-Over Case Study Preview Drawer */}
      {drawerProject && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm"
            onClick={() => setDrawerProject(null)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-project-title"
            className="relative z-10 h-full w-full max-w-xl bg-surface shadow-2xl flex flex-col border-l border-outline-variant"
          >
            <div className="h-16 px-6 bg-surface-container-low flex items-center justify-between border-b border-outline-variant/60 shrink-0">
              <div className="flex items-center gap-2">
                <span className="inline-block w-2.5 h-2.5 bg-primary" />
                <span className="font-mono text-xs uppercase tracking-wider text-on-surface font-semibold">
                  Xem nhanh Case Study
                </span>
              </div>
              <button
                type="button"
                aria-label="Đóng bảng xem nhanh"
                onClick={() => setDrawerProject(null)}
                className="p-2 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
              >
                <IconClose className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2 py-0.5 text-xs font-mono bg-primary-container text-on-primary-container font-semibold">
                    {drawerProject.role || "CASE STUDY"}
                  </span>
                  {drawerProject.featured && (
                    <span className="px-2 py-0.5 text-xs font-mono bg-tertiary-container text-on-tertiary-container font-semibold">
                      NỔI BẬT
                    </span>
                  )}
                </div>
                <h2
                  id="drawer-project-title"
                  className="font-headline text-2xl font-semibold text-on-surface mt-3"
                >
                  {drawerProject.title}
                </h2>
                <p className="text-sm text-on-surface-variant mt-2 leading-relaxed">
                  {drawerProject.summary}
                </p>
              </div>

              {drawerCover && (
                <div className="bg-surface-container-high border border-outline-variant/60 overflow-hidden">
                  <Image
                    src={drawerCover}
                    alt={drawerProject.title}
                    width={800}
                    height={500}
                    unoptimized
                    className="w-full h-56 object-cover"
                  />
                </div>
              )}

              {(drawerProject.startDate || drawerProject.endDate) && (
                <div className="bg-surface-container-low p-4 border border-outline-variant/60">
                  <div className="text-[11px] font-mono text-on-surface-variant uppercase">
                    Thời gian thực hiện
                  </div>
                  <div className="text-sm font-semibold text-on-surface mt-0.5">
                    {formatPeriod(drawerProject.startDate, drawerProject.endDate)}
                  </div>
                </div>
              )}

              {drawerSkills.length > 0 && (
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-on-surface font-semibold mb-2">
                    Công nghệ sử dụng
                  </h3>
                  <div className="flex flex-wrap gap-2 bg-surface-container-low p-3 border border-outline-variant/60">
                    {drawerSkills.map(skill => (
                      <span
                        key={skill.id}
                        className="px-2.5 py-1 text-xs font-mono bg-surface text-on-surface border border-outline-variant/60"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {drawerProject.content && (
                <div>
                  <h3 className="text-xs font-mono uppercase tracking-wider text-on-surface font-semibold mb-2">
                    Nội dung phân tích
                  </h3>
                  <div className="text-xs text-on-surface-variant leading-relaxed whitespace-pre-wrap bg-surface-container-low p-4 border border-outline-variant/60 max-h-64 overflow-y-auto">
                    {drawerProject.content}
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 bg-surface-container-low border-t border-outline-variant/60 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-2">
                {drawerRepo && (
                  <a
                    href={drawerRepo}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 text-xs font-semibold bg-surface border border-outline-variant text-on-surface hover:bg-surface-container transition-colors inline-flex items-center gap-1.5"
                  >
                    <IconCode className="w-3.5 h-3.5" />
                    Mã nguồn
                  </a>
                )}
                {drawerDemo && (
                  <a
                    href={drawerDemo}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-2 text-xs font-semibold bg-surface border border-outline-variant text-on-surface hover:bg-surface-container transition-colors inline-flex items-center gap-1.5"
                  >
                    Demo
                    <IconArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2 ml-auto">
                <button
                  type="button"
                  onClick={() => setDrawerProject(null)}
                  className="px-4 py-2 text-xs font-semibold bg-surface-container-high text-on-surface hover:bg-surface-container-highest transition-colors"
                >
                  Đóng
                </button>
                <Link
                  href={`/projects/${drawerProject.slug}`}
                  className="px-4 py-2 text-xs font-semibold bg-primary text-on-primary hover:bg-on-primary-fixed-variant transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Xem chi tiết</span>
                  <IconArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

