import Link from "next/link";
import { updateInquiryStatus } from "@/app/admin/inquiries-actions";
import type { contactMessages, projects } from "@/db/schema";
import { formatShortDate } from "@/lib/format";
import {
  IconArrowRight,
  IconCheck,
  IconEye,
  IconFolder,
  IconInbox,
  IconLayers,
  IconPlus,
} from "./icons";

type Project = typeof projects.$inferSelect;
type Inquiry = typeof contactMessages.$inferSelect;

const STATUS_LABEL: Record<string, { text: string; dot: string }> = {
  published: { text: "Công khai", dot: "bg-tertiary" },
  draft: { text: "Bản nháp", dot: "bg-secondary" },
  archived: { text: "Lưu trữ", dot: "bg-outline" },
};

export function AdminOverview({
  totalProjects,
  publishedProjects,
  skillsCount,
  experiencesCount,
  educationCount,
  mediaCount,
  recentProjects,
  inquiries,
  unreadInquiries,
}: {
  totalProjects: number;
  publishedProjects: number;
  skillsCount: number;
  experiencesCount: number;
  educationCount: number;
  mediaCount: number;
  recentProjects: Project[];
  inquiries: Inquiry[];
  unreadInquiries: number;
}) {
  const publishRatio = totalProjects > 0 ? Math.round((publishedProjects / totalProjects) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Top Command Toolbar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 font-mono mb-1">
            <span className="text-[11px] uppercase tracking-widest text-primary font-semibold">
              Tổng quan hệ thống
            </span>
            <span className="text-outline text-xs">/</span>
            <span className="text-xs text-on-surface-variant">Dữ liệu trực tiếp từ PostgreSQL</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-headline font-semibold text-on-surface tracking-tight">
            Bảng điều khiển Portfolio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 bg-surface-container hover:bg-surface-container-high px-4 py-2 text-xs font-semibold text-on-surface transition-colors border border-outline-variant/60"
          >
            <IconEye className="w-4 h-4" />
            <span>Xem trang công khai</span>
          </Link>
          <Link
            href="/admin?tab=projects"
            className="inline-flex items-center gap-1.5 bg-primary hover:bg-on-primary-fixed-variant px-4 py-2 text-xs font-semibold text-on-primary transition-colors"
          >
            <IconPlus className="w-4 h-4" />
            <span>Quản lý dự án</span>
          </Link>
        </div>
      </div>

      {/* 4-Card KPI Strip (Real DB Counts) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-surface-container p-4 flex flex-col justify-between border border-outline-variant/60">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Tổng số dự án</span>
            <IconFolder className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-3xl font-semibold tracking-tight text-on-surface font-headline">
              {totalProjects}
            </div>
            <div className="flex items-center gap-2 mt-2 text-[11px] text-on-surface-variant">
              <span className="font-semibold text-tertiary">{publishedProjects} công khai</span>
              <span>•</span>
              <span>{publishRatio}% xuất bản</span>
            </div>
          </div>
          <div className="w-full bg-surface-container-high h-1 mt-4">
            <div className="bg-primary h-1" style={{ width: `${publishRatio}%` }} />
          </div>
        </div>

        <div className="bg-surface-container p-4 flex flex-col justify-between border border-outline-variant/60">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Kỹ năng &amp; Kinh nghiệm</span>
            <IconLayers className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-3xl font-semibold tracking-tight text-on-surface font-headline">
              {skillsCount + experiencesCount}
            </div>
            <div className="mt-2 text-[11px] text-on-surface-variant">
              {skillsCount} kỹ năng • {experiencesCount} kinh nghiệm
            </div>
          </div>
          <div className="w-full bg-surface-container-high h-1 mt-4">
            <div
              className="bg-primary h-1"
              style={{ width: skillsCount + experiencesCount > 0 ? "100%" : "0%" }}
            />
          </div>
        </div>

        <div className="bg-surface-container p-4 flex flex-col justify-between border border-outline-variant/60">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Học vấn &amp; Tài nguyên</span>
            <IconCheck className="w-5 h-5 text-tertiary" />
          </div>
          <div>
            <div className="text-3xl font-semibold tracking-tight text-on-surface font-headline">
              {educationCount + mediaCount}
            </div>
            <div className="mt-2 text-[11px] text-on-surface-variant">
              {educationCount} học vấn • {mediaCount} tài nguyên
            </div>
          </div>
          <div className="w-full bg-surface-container-high h-1 mt-4">
            <div
              className="bg-tertiary h-1"
              style={{ width: educationCount + mediaCount > 0 ? "100%" : "0%" }}
            />
          </div>
        </div>

        <div className="bg-surface-container p-4 flex flex-col justify-between border border-outline-variant/60">
          <div className="flex items-center justify-between text-on-surface-variant mb-3">
            <span className="text-xs uppercase tracking-wider font-semibold">Tin nhắn liên hệ</span>
            <IconInbox className="w-5 h-5 text-primary" />
          </div>
          <div>
            <div className="text-3xl font-semibold tracking-tight text-on-surface font-headline">
              {inquiries.length}{" "}
              <span className="text-sm font-normal text-on-surface-variant">
                ({unreadInquiries} mới)
              </span>
            </div>
            <div className="mt-2 text-[11px] text-on-surface-variant">
              Gửi từ biểu mẫu liên hệ công khai
            </div>
          </div>
          <div className="w-full bg-surface-container-high h-1 mt-4">
            <div
              className="bg-tertiary h-1"
              style={{ width: unreadInquiries > 0 ? "100%" : "0%" }}
            />
          </div>
        </div>
      </div>

      {/* 2-Column Split: Projects Summary & Recent Inquiries */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-surface-container p-6 border border-outline-variant/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-on-surface-variant font-semibold">
                  Danh mục sản phẩm
                </span>
                <h2 className="text-base font-headline font-semibold text-on-surface">
                  Dự án hiện có
                </h2>
              </div>
              <Link
                href="/admin?tab=projects"
                className="text-xs text-primary hover:underline font-semibold inline-flex items-center gap-1"
              >
                <span>Mở Projects CMS</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="overflow-x-auto bg-surface border border-outline-variant/60">
              <table className="w-full text-left text-xs">
                <thead className="bg-surface-container-high text-on-surface-variant font-semibold uppercase text-[11px] tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3">#</th>
                    <th className="py-2.5 px-3">Tên dự án</th>
                    <th className="py-2.5 px-3">Vai trò</th>
                    <th className="py-2.5 px-3">Trạng thái</th>
                    <th className="py-2.5 px-3 text-right">Cập nhật</th>
                  </tr>
                </thead>
                <tbody>
                  {recentProjects.length === 0 && (
                    <tr>
                      <td colSpan={5} className="py-8 px-3 text-center text-on-surface-variant">
                        Chưa có dự án nào được tạo trong cơ sở dữ liệu.
                      </td>
                    </tr>
                  )}
                  {recentProjects.slice(0, 6).map((p, idx) => {
                    const st = STATUS_LABEL[p.status] ?? STATUS_LABEL.draft;
                    return (
                      <tr
                        key={p.id}
                        className={
                          idx % 2 === 1
                            ? "bg-surface-container/50 hover:bg-surface-container transition-colors"
                            : "bg-surface hover:bg-surface-container/50 transition-colors"
                        }
                      >
                        <td className="py-3 px-3 font-mono font-semibold text-on-surface-variant">
                          {String(idx + 1).padStart(2, "0")}
                        </td>
                        <td className="py-3 px-3 font-semibold text-on-surface">
                          <div className="flex items-center gap-2">
                            <span className={`w-2 h-2 rounded-full ${st.dot}`} />
                            <span>{p.title}</span>
                          </div>
                        </td>
                        <td className="py-3 px-3 text-on-surface-variant">{p.role || "—"}</td>
                        <td className="py-3 px-3 text-on-surface-variant">{st.text}</td>
                        <td className="py-3 px-3 text-right font-mono text-on-surface-variant">
                          {formatShortDate(p.updatedAt)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 bg-surface px-4 py-3 border border-outline-variant/60 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-on-surface-variant">
              Tỷ lệ công khai: <strong className="text-on-surface">{publishedProjects}/{totalProjects}</strong> dự án
            </span>
            <Link href="/admin?tab=content" className="text-primary font-semibold hover:underline">
              Chỉnh sửa Hồ sơ &amp; Kỹ năng →
            </Link>
          </div>
        </div>

        {/* Inbound Inquiries Card */}
        <div className="bg-surface-container p-6 border border-outline-variant/60 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between pb-4">
              <div>
                <span className="text-[11px] font-mono tracking-widest uppercase text-on-surface-variant font-semibold">
                  Hộp thư liên hệ
                </span>
                <h2 className="text-base font-headline font-semibold text-on-surface">
                  Tin nhắn gần đây
                </h2>
              </div>
              {unreadInquiries > 0 && (
                <span className="px-2 py-0.5 bg-primary-container text-on-primary-fixed-variant text-[11px] font-bold">
                  {unreadInquiries} MỚI
                </span>
              )}
            </div>

            <div className="flex flex-col gap-3">
              {inquiries.length === 0 && (
                <div className="bg-surface p-4 border border-dashed border-outline-variant text-xs text-on-surface-variant text-center">
                  Chưa có tin nhắn liên hệ nào.
                </div>
              )}
              {inquiries.slice(0, 3).map(msg => (
                <div key={msg.id} className="bg-surface p-3.5 border border-outline-variant/60">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="min-w-0">
                      <span className="text-xs font-semibold text-on-surface block truncate">
                        {msg.senderName}
                      </span>
                      <span className="text-[11px] text-on-surface-variant truncate block">
                        {msg.subject}
                      </span>
                    </div>
                    <span
                      className={`text-[10px] font-mono font-semibold px-1.5 py-0.5 shrink-0 ${
                        msg.status === "unread"
                          ? "bg-primary-container text-on-primary-fixed-variant"
                          : "bg-surface-container text-on-surface-variant"
                      }`}
                    >
                      {msg.status === "unread" ? "MỚI" : msg.status === "read" ? "ĐÃ ĐỌC" : "LƯU TRỮ"}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant line-clamp-2 mb-2.5">{msg.message}</p>
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-outline font-mono">{formatShortDate(msg.createdAt)}</span>
                    <div className="flex items-center gap-2">
                      {msg.status === "unread" && (
                        <form action={updateInquiryStatus}>
                          <input type="hidden" name="id" value={msg.id} />
                          <input type="hidden" name="status" value="read" />
                          <button type="submit" className="text-primary hover:underline font-semibold">
                            Đánh dấu đã đọc
                          </button>
                        </form>
                      )}
                      {msg.status !== "archived" && (
                        <form action={updateInquiryStatus}>
                          <input type="hidden" name="id" value={msg.id} />
                          <input type="hidden" name="status" value="archived" />
                          <button
                            type="submit"
                            className="text-on-surface-variant hover:text-on-surface"
                          >
                            Lưu trữ
                          </button>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Link
            href="/admin?tab=inquiries"
            className="mt-4 block w-full py-2.5 bg-surface-container-high text-center text-xs font-semibold text-on-surface hover:bg-surface-container-highest transition-colors"
          >
            Xem tất cả tin nhắn ({inquiries.length})
          </Link>
        </div>
      </div>

      {/* System Diagnostics Strip */}
      <div className="bg-surface-container p-4 border border-outline-variant/60 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
            <span className="font-semibold text-on-surface">PostgreSQL / Drizzle</span>
            <span className="text-on-surface-variant font-mono text-[11px]">Kết nối ổn định</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-tertiary" />
            <span className="font-semibold text-on-surface">Auth.js Google Allowlist</span>
            <span className="text-on-surface-variant font-mono text-[11px]">Đang bảo vệ</span>
          </div>
        </div>
        <Link href="/admin?tab=settings" className="text-xs font-mono text-primary hover:underline">
          Cấu hình SEO &amp; Hiển thị →
        </Link>
      </div>
    </div>
  );
}

