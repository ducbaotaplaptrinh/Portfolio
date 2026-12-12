"use client";

import Image from "next/image";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import {
  bulkProjectsAction,
  deleteProjectAction,
  saveProjectAction,
  toggleProjectFeaturedAction,
  type ProjectActionResult,
} from "@/app/admin/actions";
import type { mediaAssets, projects, skills } from "@/db/schema";
import { formatShortDate, safeUrl } from "@/lib/format";
import { projectPageUrl, type ProjectFilters } from "@/lib/project-query";
import {
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconEdit,
  IconEye,
  IconFolder,
  IconPlus,
  IconSearch,
  IconStar,
  IconTrash,
} from "./icons";

type Project = typeof projects.$inferSelect;
type Skill = typeof skills.$inferSelect;
type MediaAsset = typeof mediaAssets.$inferSelect;

const STATUS_BADGE: Record<string, { label: string; badgeClass: string; dotClass: string }> = {
  published: {
    label: "Công khai",
    badgeClass: "bg-tertiary-container text-on-tertiary-container",
    dotClass: "bg-tertiary",
  },
  draft: {
    label: "Bản nháp",
    badgeClass: "bg-secondary-container text-on-secondary-container",
    dotClass: "bg-secondary",
  },
  archived: {
    label: "Lưu trữ",
    badgeClass: "bg-surface-container-high text-on-surface-variant",
    dotClass: "bg-outline",
  },
};

const INITIAL_RESULT: ProjectActionResult = { ok: false, message: "" };

function toSlug(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/gi, "d")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

export function AdminProjectsManager({
  items,
  total,
  filtered,
  publishedCount,
  draftCount,
  archivedCount,
  page,
  pages,
  filters,
  allSkills,
  projectSkillIds,
  mediaItems,
}: {
  items: Project[];
  total: number;
  filtered: number;
  publishedCount: number;
  draftCount: number;
  archivedCount: number;
  page: number;
  pages: number;
  filters: ProjectFilters;
  allSkills: Skill[];
  projectSkillIds: Record<string, string[]>;
  mediaItems: MediaAsset[];
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [titleValue, setTitleValue] = useState("");
  const [slugValue, setSlugValue] = useState("");
  const [thumbValue, setThumbValue] = useState("");
  const [uploadPending, setUploadPending] = useState(false);
  const [uploadMessage, setUploadMessage] = useState("");
  async function uploadCover(file: File) {
    setUploadPending(true); setUploadMessage("");
    try {
      const body = new FormData(); body.set("file", file);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Không thể tải ảnh lên.");
      setThumbValue(result.url); setUploadMessage("Đã tải ảnh lên. Hãy lưu dự án để áp dụng.");
    } catch (error) { setUploadMessage(error instanceof Error ? error.message : "Không thể tải ảnh lên."); }
    finally { setUploadPending(false); }
  }
  const [selectedSkillIds, setSelectedSkillIds] = useState<string[]>([]);
  const [selectedRowIds, setSelectedRowIds] = useState<string[]>([]);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmBulkDelete, setConfirmBulkDelete] = useState(false);

  const [saveState, saveAction, savePending] = useActionState(
    async (prev: ProjectActionResult, form: FormData) => {
      const res = await saveProjectAction(prev, form);
      if (res.ok) setDrawerOpen(false);
      return res;
    },
    INITIAL_RESULT,
  );
  const [deleteState, deleteAction, deletePending] = useActionState(
    async (prev: ProjectActionResult, form: FormData) => {
      const res = await deleteProjectAction(prev, form);
      if (res.ok) setConfirmDeleteId(null);
      return res;
    },
    INITIAL_RESULT,
  );
  const [bulkState, bulkAction, bulkPending] = useActionState(
    async (prev: ProjectActionResult, form: FormData) => {
      const res = await bulkProjectsAction(prev, form);
      if (res.ok) {
        setSelectedRowIds([]);
        setConfirmBulkDelete(false);
      }
      return res;
    },
    INITIAL_RESULT,
  );

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setDrawerOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  function openCreateDrawer() {
    setEditing(null);
    setTitleValue("");
    setSlugValue("");
    setThumbValue("");
    setUploadMessage("");
    setSelectedSkillIds([]);
    setDrawerOpen(true);
  }

  function openEditDrawer(project: Project) {
    setEditing(project);
    setTitleValue(project.title);
    setSlugValue(project.slug);
    setThumbValue(project.thumbnailUrl ?? "");
    setUploadMessage("");
    setSelectedSkillIds(projectSkillIds[project.id] ?? []);
    setDrawerOpen(true);
  }

  function toggleSkill(skillId: string) {
    setSelectedSkillIds(prev =>
      prev.includes(skillId) ? prev.filter(id => id !== skillId) : [...prev, skillId],
    );
  }

  function toggleRow(id: string) {
    setSelectedRowIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));
  }

  function toggleAllRows(checked: boolean) {
    setSelectedRowIds(checked ? items.map(p => p.id) : []);
  }

  const skillById = new Map(allSkills.map(s => [s.id, s]));
  const imageAssets = mediaItems.filter(m => m.assetType === "image");
  const allSelected = items.length > 0 && selectedRowIds.length === items.length;
  const previewThumb = safeUrl(thumbValue);

  return (
    <div className="space-y-6">
      {/* Top Context Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 font-mono">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Kho nội dung
            </span>
            <span className="text-xs text-on-surface-variant">/</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Quản lý Dự án
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-headline font-semibold tracking-tight text-on-surface">
            Dự án &amp; Case Studies
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Quản lý danh sách dự án, liên kết công nghệ, trạng thái xuất bản và nội dung phân tích.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="bg-surface-container px-3 py-2 flex items-center gap-2.5 border border-outline-variant/60">
            <span className="text-xs text-on-surface-variant">Công khai</span>
            <span className="text-xs font-mono font-semibold text-tertiary">{publishedCount}</span>
          </div>
          <div className="bg-surface-container px-3 py-2 flex items-center gap-2.5 border border-outline-variant/60">
            <span className="text-xs text-on-surface-variant">Bản nháp</span>
            <span className="text-xs font-mono font-semibold text-on-surface">{draftCount}</span>
          </div>
          <div className="bg-surface-container px-3 py-2 flex items-center gap-2.5 border border-outline-variant/60">
            <span className="text-xs text-on-surface-variant">Lưu trữ</span>
            <span className="text-xs font-mono font-semibold text-on-surface-variant">
              {archivedCount}
            </span>
          </div>
        </div>
      </div>

      {/* Filter / Action Bar */}
      <div className="bg-surface-container-low p-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 border border-outline-variant/60">
        <form action="/admin" method="get" className="flex flex-wrap items-center gap-3 flex-1 min-w-0">
          <input type="hidden" name="tab" value="projects" />
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <IconSearch className="w-4 h-4 absolute left-3 top-3 text-on-surface-variant" />
            <input
              name="q"
              maxLength={100}
              defaultValue={filters.query}
              placeholder="Tìm theo tên dự án..."
              aria-label="Tìm theo tên dự án"
              className="w-full h-10 pl-9 pr-3 text-xs bg-surface text-on-surface border border-outline-variant focus:border-primary focus:outline-none"
            />
          </div>

          <select
            name="status"
            defaultValue={filters.status}
            aria-label="Lọc theo trạng thái"
            className="h-10 px-3 text-xs bg-surface text-on-surface border border-outline-variant cursor-pointer focus:border-primary focus:outline-none"
          >
            <option value="all">Trạng thái: Tất cả ({total})</option>
            <option value="published">Công khai ({publishedCount})</option>
            <option value="draft">Bản nháp ({draftCount})</option>
            <option value="archived">Lưu trữ ({archivedCount})</option>
          </select>

          <button
            type="submit"
            className="h-10 px-4 bg-surface text-on-surface border border-outline-variant hover:bg-surface-container text-xs font-semibold transition-colors"
          >
            Lọc
          </button>

          {(filters.query || filters.status !== "all") && (
            <Link
              href="/admin?tab=projects"
              className="h-10 px-3 text-xs text-on-surface-variant hover:text-on-surface inline-flex items-center"
            >
              Đặt lại
            </Link>
          )}
        </form>

        <button
          type="button"
          onClick={openCreateDrawer}
          className="h-10 px-4 bg-primary text-on-primary hover:bg-on-primary-fixed-variant transition-colors inline-flex items-center justify-center gap-2 font-semibold text-xs tracking-wide uppercase shrink-0"
        >
          <IconPlus className="w-4 h-4" />
          <span>Tạo dự án mới</span>
        </button>
      </div>

      {/* Feedback Banner */}
      {(saveState.message || deleteState.message || bulkState.message) && (
        <div
          role="status"
          className={`p-3 text-xs font-medium border flex items-center gap-2 ${
            (saveState.ok || deleteState.ok || bulkState.ok)
              ? "bg-tertiary-container text-on-tertiary-container border-tertiary/30"
              : "bg-error-container text-on-error-container border-error/30"
          }`}
        >
          <IconCheck className="w-4 h-4 shrink-0" />
          <span>{bulkState.message || deleteState.message || saveState.message}</span>
        </div>
      )}

      {/* Bulk Action Bar */}
      {selectedRowIds.length > 0 && (
        <div className="bg-primary-container text-on-primary-container px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs border border-primary/20">
          <div className="flex items-center gap-2 font-semibold">
            <IconCheck className="w-4 h-4 text-primary" />
            <span>Đã chọn {selectedRowIds.length} dự án</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <form action={bulkAction}>
              {selectedRowIds.map(id => (
                <input key={id} type="hidden" name="ids" value={id} />
              ))}
              <input type="hidden" name="operation" value="publish" />
              <button
                type="submit"
                disabled={bulkPending}
                className="px-3 py-1.5 bg-surface text-on-surface hover:bg-surface-container font-semibold border border-outline-variant transition-colors"
              >
                Công khai
              </button>
            </form>

            <form action={bulkAction}>
              {selectedRowIds.map(id => (
                <input key={id} type="hidden" name="ids" value={id} />
              ))}
              <input type="hidden" name="operation" value="archive" />
              <button
                type="submit"
                disabled={bulkPending}
                className="px-3 py-1.5 bg-surface text-on-surface hover:bg-surface-container font-semibold border border-outline-variant transition-colors"
              >
                Lưu trữ
              </button>
            </form>

            <form action={bulkAction} className="flex items-center gap-2">
              {selectedRowIds.map(id => (
                <input key={id} type="hidden" name="ids" value={id} />
              ))}
              <input type="hidden" name="operation" value="delete" />
              <label className="inline-flex items-center gap-1.5 bg-surface px-2 py-1 border border-error/30 text-error cursor-pointer">
                <input
                  type="checkbox"
                  name="confirm"
                  value="yes"
                  checked={confirmBulkDelete}
                  onChange={e => setConfirmBulkDelete(e.target.checked)}
                />
                <span>Xác nhận</span>
              </label>
              <button
                type="submit"
                disabled={bulkPending || !confirmBulkDelete}
                className="px-3 py-1.5 bg-error text-on-error font-semibold transition-opacity"
              >
                Xóa đã chọn
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setSelectedRowIds([]);
                setConfirmBulkDelete(false);
              }}
              aria-label="Bỏ chọn"
              className="p-1 text-on-surface-variant hover:text-on-surface"
            >
              <IconClose className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Carbon Data Table */}
      <div className="w-full bg-surface border border-outline-variant shadow-sm overflow-hidden">
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-surface-container-high text-on-surface font-semibold uppercase tracking-wider text-[11px]">
                <th className="py-3 px-4 w-10 text-center">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={e => toggleAllRows(e.target.checked)}
                    aria-label="Chọn tất cả dự án"
                    className="accent-primary cursor-pointer w-3.5 h-3.5"
                  />
                </th>
                <th className="py-3 px-4">Dự án &amp; Slug</th>
                <th className="py-3 px-4">Vai trò</th>
                <th className="py-3 px-4">Công nghệ</th>
                <th className="py-3 px-4">Trạng thái</th>
                <th className="py-3 px-4 text-center">Nổi bật</th>
                <th className="py-3 px-4">Cập nhật</th>
                <th className="py-3 px-4 text-center">Thao tác</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/50">
              {items.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-12 px-4 text-center text-on-surface-variant">
                    Chưa có dự án nào khớp với bộ lọc hiện tại. Nhấn &ldquo;Tạo dự án mới&rdquo; để bắt đầu.
                  </td>
                </tr>
              )}
              {items.map((p, idx) => {
                const statusInfo = STATUS_BADGE[p.status] ?? STATUS_BADGE.draft;
                const thumb = safeUrl(p.thumbnailUrl);
                const attached = (projectSkillIds[p.id] ?? [])
                  .map(id => skillById.get(id))
                  .filter((s): s is Skill => Boolean(s));
                const isChecked = selectedRowIds.includes(p.id);

                return (
                  <tr
                    key={p.id}
                    className={`hover:bg-surface-container/70 transition-colors ${
                      idx % 2 === 1 ? "bg-surface-container-low/40" : "bg-surface"
                    }`}
                  >
                    <td className="py-3 px-4 text-center">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleRow(p.id)}
                        aria-label={`Chọn ${p.title}`}
                        className="accent-primary cursor-pointer w-3.5 h-3.5"
                      />
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        {thumb ? (
                          <Image
                            src={thumb}
                            alt={p.title}
                            width={48}
                            height={40}
                            unoptimized
                            className="w-12 h-10 object-cover bg-surface-container shrink-0 border border-outline-variant/50"
                          />
                        ) : (
                          <div className="w-12 h-10 bg-surface-container flex items-center justify-center shrink-0 text-on-surface-variant border border-outline-variant/50">
                            <IconFolder className="w-4 h-4" />
                          </div>
                        )}
                        <div className="flex flex-col min-w-0">
                          <button
                            type="button"
                            onClick={() => openEditDrawer(p)}
                            className="text-left font-semibold text-on-surface truncate hover:text-primary transition-colors"
                          >
                            {p.title}
                          </button>
                          <span className="text-[10px] text-on-surface-variant font-mono truncate">
                            /projects/{p.slug}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      {p.role ? (
                        <span className="px-2 py-0.5 bg-surface-container text-on-surface text-[10px] font-semibold uppercase tracking-wider">
                          {p.role}
                        </span>
                      ) : (
                        <span className="text-on-surface-variant">—</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex flex-wrap gap-1 max-w-[180px]">
                        {attached.length > 0 ? (
                          attached.slice(0, 4).map(skill => (
                            <span
                              key={skill.id}
                              className="px-1.5 py-0.5 bg-surface-container text-on-surface-variant font-mono text-[10px]"
                            >
                              {skill.name}
                            </span>
                          ))
                        ) : (
                          <span className="text-on-surface-variant">—</span>
                        )}
                      </div>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-semibold ${statusInfo.badgeClass}`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dotClass}`} />
                        {statusInfo.label}
                      </span>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-center">
                      <form action={toggleProjectFeaturedAction} className="inline-block">
                        <input type="hidden" name="id" value={p.id} />
                        <input type="hidden" name="featured" value={p.featured ? "false" : "true"} />
                        <button
                          type="submit"
                          title={p.featured ? "Bỏ nổi bật" : "Đánh dấu nổi bật"}
                          aria-label={p.featured ? `Bỏ nổi bật ${p.title}` : `Đánh dấu nổi bật ${p.title}`}
                          className={`p-1 transition-colors ${
                            p.featured
                              ? "text-tertiary hover:opacity-75"
                              : "text-on-surface-variant/40 hover:text-tertiary"
                          }`}
                        >
                          <IconStar filled={p.featured} className="w-4 h-4" />
                        </button>
                      </form>
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap font-mono text-[11px] text-on-surface-variant">
                      {formatShortDate(p.updatedAt)}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditDrawer(p)}
                          title="Chỉnh sửa"
                          aria-label={`Chỉnh sửa ${p.title}`}
                          className="p-1.5 text-on-surface-variant hover:text-primary hover:bg-surface-container transition-colors"
                        >
                          <IconEdit className="w-4 h-4" />
                        </button>
                        {p.status === "published" && (
                          <Link
                            href={`/projects/${p.slug}`}
                            title="Xem trang công khai"
                            aria-label={`Xem ${p.title}`}
                            className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
                          >
                            <IconEye className="w-4 h-4" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() =>
                            setConfirmDeleteId(confirmDeleteId === p.id ? null : p.id)
                          }
                          title="Xóa dự án"
                          aria-label={`Xóa ${p.title}`}
                          className="p-1.5 text-on-surface-variant hover:text-error hover:bg-error-container transition-colors"
                        >
                          <IconTrash className="w-4 h-4" />
                        </button>
                      </div>

                      {confirmDeleteId === p.id && (
                        <form
                          action={deleteAction}
                          className="mt-2 p-2 bg-error-container border border-error/30 flex items-center gap-2 justify-end"
                        >
                          <input type="hidden" name="id" value={p.id} />
                          <label className="inline-flex items-center gap-1 text-[11px] text-on-error-container cursor-pointer">
                            <input type="checkbox" name="confirm" value="yes" required />
                            <span>Xác nhận</span>
                          </label>
                          <button
                            type="submit"
                            disabled={deletePending}
                            className="px-2 py-1 bg-error text-on-error text-[11px] font-semibold"
                          >
                            Xóa
                          </button>
                        </form>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Pagination Controls Footer */}
        <div className="bg-surface-container-low px-4 py-3 border-t border-outline-variant/60 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-on-surface-variant">
          <span className="font-mono">
            Hiển thị {items.length} / {filtered} dự án phù hợp
          </span>

          {pages > 1 && (
            <nav aria-label="Phân trang dự án" className="flex items-center gap-3">
              <span className="font-mono">
                Trang {page} / {pages}
              </span>
              <div className="flex items-center border border-outline-variant">
                {page > 1 ? (
                  <Link
                    href={projectPageUrl(filters, page - 1)}
                    aria-label="Trang trước"
                    className="w-8 h-8 flex items-center justify-center bg-surface hover:bg-surface-container text-on-surface transition-colors"
                  >
                    <IconChevronLeft className="w-4 h-4" />
                  </Link>
                ) : (
                  <span className="w-8 h-8 flex items-center justify-center bg-surface text-on-surface-variant/40">
                    <IconChevronLeft className="w-4 h-4" />
                  </span>
                )}
                {page < pages ? (
                  <Link
                    href={projectPageUrl(filters, page + 1)}
                    aria-label="Trang sau"
                    className="w-8 h-8 flex items-center justify-center bg-surface hover:bg-surface-container text-on-surface border-l border-outline-variant transition-colors"
                  >
                    <IconChevronRight className="w-4 h-4" />
                  </Link>
                ) : (
                  <span className="w-8 h-8 flex items-center justify-center bg-surface text-on-surface-variant/40 border-l border-outline-variant">
                    <IconChevronRight className="w-4 h-4" />
                  </span>
                )}
              </div>
            </nav>
          )}
        </div>
      </div>

      {/* CRUD Slide-In Right Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-inverse-surface/40 backdrop-blur-sm"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <form
            action={saveAction}
            className="relative z-10 h-full w-full max-w-2xl bg-surface shadow-2xl flex flex-col border-l border-outline-variant"
          >
            {editing && <input type="hidden" name="id" value={editing.id} />}
            {selectedSkillIds.map(id => (
              <input key={id} type="hidden" name="skillIds" value={id} />
            ))}

            {/* Drawer Header */}
            <div className="bg-surface-container-low px-6 py-4 border-b border-outline-variant flex items-center justify-between shrink-0">
              <div>
                <span className="text-[10px] font-mono font-semibold tracking-widest uppercase text-primary">
                  {editing ? "Cập nhật dự án" : "Tạo dự án mới"}
                </span>
                <h2 className="text-lg font-semibold text-on-surface">
                  {editing ? editing.title : "Thông tin dự án mới"}
                </h2>
              </div>
              <button
                type="button"
                aria-label="Đóng biểu mẫu"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 text-on-surface-variant hover:text-on-surface hover:bg-surface-container transition-colors"
              >
                <IconClose className="w-5 h-5" />
              </button>
            </div>

            {/* Drawer Scroll Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {/* Status & Featured Bar */}
              <div className="bg-surface-container p-4 flex flex-wrap items-center justify-between gap-4 border border-outline-variant/60">
                <div>
                  <span className="text-xs font-semibold text-on-surface block">
                    Trạng thái hiển thị
                  </span>
                  <span className="text-[11px] text-on-surface-variant">
                    Chỉ dự án ở trạng thái Công khai mới hiển thị trên Portfolio
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <select
                    name="status"
                    defaultValue={editing?.status ?? "draft"}
                    aria-label="Trạng thái dự án"
                    className="h-9 px-3 bg-surface text-xs text-on-surface border border-outline-variant focus:border-primary focus:outline-none"
                  >
                    <option value="draft">Bản nháp</option>
                    <option value="published">Công khai</option>
                    <option value="archived">Lưu trữ</option>
                  </select>

                  <label className="inline-flex items-center gap-2 cursor-pointer text-xs font-medium text-on-surface">
                    <input
                      type="checkbox"
                      name="featured"
                      defaultChecked={editing?.featured ?? false}
                      className="accent-tertiary w-4 h-4 cursor-pointer"
                    />
                    <span>Nổi bật</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    Tên dự án *
                  </label>
                  <input
                    name="title"
                    required
                    maxLength={200}
                    value={titleValue}
                    onChange={e => {
                      const next = e.target.value;
                      setTitleValue(next);
                      if (!editing && !slugValue) {
                        setSlugValue(toSlug(next));
                      }
                    }}
                    className="carbon-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                      Slug đường dẫn *
                    </label>
                    <button
                      type="button"
                      onClick={() => setSlugValue(toSlug(titleValue))}
                      className="text-[11px] font-mono text-primary hover:underline"
                    >
                      Tạo từ tên
                    </button>
                  </div>
                  <div className="flex items-center">
                    <span className="h-10 px-2.5 bg-surface-container-high text-[11px] text-on-surface-variant flex items-center font-mono border border-r-0 border-outline-variant">
                      /projects/
                    </span>
                    <input
                      name="slug"
                      required
                      maxLength={200}
                      pattern="[a-z0-9]+(-[a-z0-9]+)*"
                      value={slugValue}
                      onChange={e => setSlugValue(e.target.value)}
                      className="carbon-input font-mono text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    Vai trò / Lĩnh vực
                  </label>
                  <input
                    name="role"
                    maxLength={200}
                    defaultValue={editing?.role ?? ""}
                    placeholder="VD: Full-Stack Engineer, Backend"
                    className="carbon-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    Thứ tự hiển thị
                  </label>
                  <input
                    name="displayOrder"
                    type="number"
                    min="0"
                    max="100000"
                    defaultValue={editing?.displayOrder ?? 0}
                    className="carbon-input"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    Ngày bắt đầu
                  </label>
                  <input
                    name="startDate"
                    type="date"
                    defaultValue={editing?.startDate ?? ""}
                    className="carbon-input"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    Ngày kết thúc
                  </label>
                  <input
                    name="endDate"
                    type="date"
                    defaultValue={editing?.endDate ?? ""}
                    className="carbon-input"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                  Tóm tắt ngắn *
                </label>
                <textarea
                  name="summary"
                  required
                  maxLength={1000}
                  rows={3}
                  defaultValue={editing?.summary ?? ""}
                  className="carbon-input resize-y"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="project-description" className="text-xs font-semibold uppercase tracking-wider text-on-surface">Mô tả chi tiết</label>
                <textarea id="project-description" name="description" maxLength={10000} rows={4} defaultValue={editing?.description ?? ""} className="carbon-input resize-y" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                  Nội dung Case Study
                </label>
                <textarea
                  name="content"
                  maxLength={50000}
                  rows={6}
                  defaultValue={editing?.content ?? ""}
                  placeholder="Phân tích bài toán, kiến trúc giải pháp, kết quả đạt được..."
                  className="carbon-input font-mono text-xs resize-y"
                />
              </div>

              {/* Tech Stack Skill Association */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                  Kỹ năng / Công nghệ gắn với dự án
                </label>
                {allSkills.length > 0 ? (
                  <div className="p-3 bg-surface-container border border-outline-variant/60 flex flex-wrap gap-2">
                    {allSkills.map(skill => {
                      const active = selectedSkillIds.includes(skill.id);
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          onClick={() => toggleSkill(skill.id)}
                          className={`px-2.5 py-1 text-xs font-mono border transition-colors ${
                            active
                              ? "bg-primary text-on-primary border-primary font-semibold"
                              : "bg-surface text-on-surface border-outline-variant hover:border-outline"
                          }`}
                        >
                          {active ? "✓ " : "+ "}
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-xs text-on-surface-variant bg-surface-container p-3">
                    Chưa có kỹ năng nào trong hệ thống. Hãy thêm kỹ năng tại mục &ldquo;Hồ sơ &amp; Nội dung&rdquo;.
                  </p>
                )}
              </div>

              {/* Cover Media & External Links */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                  Ảnh bìa (URL HTTPS hoặc đường dẫn /public)
                </label>
                <input
                  name="thumbnailUrl"
                  maxLength={2048}
                  value={thumbValue}
                  onChange={e => setThumbValue(e.target.value)}
                  placeholder="/images/project-cover.png hoặc https://..."
                  className="carbon-input font-mono text-xs"
                />
                <label className="text-xs font-semibold text-on-surface" htmlFor="project-cover-upload">Tải ảnh từ máy (JPEG, PNG, WebP; tối đa 4 MB)</label>
                <input id="project-cover-upload" type="file" accept="image/jpeg,image/png,image/webp" disabled={uploadPending} onChange={event => { const file = event.target.files?.[0]; if (file) void uploadCover(file); event.currentTarget.value = ""; }} className="carbon-input text-xs" />
                <p className="text-xs text-on-surface-variant">Ảnh lưu trong thư mục dự án trên máy chủ. Lưu dự án sau khi tải ảnh lên. Chức năng này không hoạt động trực tiếp trên Vercel.</p>
                {uploadPending && <p role="status" className="text-xs">Đang tải ảnh…</p>}
                {uploadMessage && <p role="status" className="text-xs text-on-surface">{uploadMessage}</p>}
                {imageAssets.length > 0 && (
                  <select
                    aria-label="Chọn nhanh từ thư viện tài nguyên"
                    value=""
                    onChange={e => {
                      if (e.target.value) setThumbValue(e.target.value);
                    }}
                    className="h-9 px-3 bg-surface-container text-xs text-on-surface border border-outline-variant"
                  >
                    <option value="">-- Chọn nhanh từ Thư viện tài nguyên --</option>
                    {imageAssets.map(asset => (
                      <option key={asset.id} value={asset.fileUrl}>
                        {asset.fileName} ({asset.fileUrl})
                      </option>
                    ))}
                  </select>
                )}
                {previewThumb && (
                  <div className="mt-1 bg-surface-container p-2 border border-outline-variant/60">
                    <Image
                      src={previewThumb}
                      alt="Xem trước ảnh bìa"
                      width={640}
                      height={360}
                      unoptimized
                      className="w-full h-36 object-cover"
                    />
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    URL Demo / Live
                  </label>
                  <input
                    name="demoUrl"
                    type="url"
                    maxLength={2048}
                    defaultValue={editing?.demoUrl ?? ""}
                    placeholder="https://..."
                    className="carbon-input font-mono text-xs"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-semibold uppercase tracking-wider text-on-surface">
                    URL GitHub
                  </label>
                  <input
                    name="githubUrl"
                    type="url"
                    maxLength={2048}
                    defaultValue={editing?.githubUrl ?? ""}
                    placeholder="https://github.com/..."
                    className="carbon-input font-mono text-xs"
                  />
                </div>
              </div>

              {saveState.message && !saveState.ok && (
                <p role="alert" className="p-3 bg-error-container text-on-error-container text-xs font-medium">
                  {saveState.message}
                </p>
              )}
            </div>

            {/* Sticky Drawer Footer */}
            <div className="bg-surface-container-low px-6 py-4 border-t border-outline-variant flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="px-4 py-2.5 bg-surface text-on-surface border border-outline-variant hover:bg-surface-container text-xs font-semibold transition-colors"
              >
                Hủy
              </button>
              <button
                type="submit"
                disabled={savePending || uploadPending}
                className="px-5 py-2.5 bg-primary text-on-primary hover:bg-on-primary-fixed-variant text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                {savePending ? "Đang lưu…" : editing ? "Lưu thay đổi" : "Tạo dự án"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

