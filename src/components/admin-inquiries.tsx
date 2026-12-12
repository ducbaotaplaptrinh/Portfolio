import { deleteInquiry, updateInquiryStatus } from "@/app/admin/inquiries-actions";
import type { contactMessages } from "@/db/schema";
import { formatShortDate } from "@/lib/format";

type Inquiry = typeof contactMessages.$inferSelect;

const STATUS_STYLE: Record<string, string> = {
  unread: "bg-primary-container text-on-primary-fixed-variant",
  read: "bg-tertiary-container text-on-tertiary-container",
  archived: "bg-surface-container-high text-on-surface-variant",
};

const STATUS_TEXT: Record<string, string> = {
  unread: "Chưa đọc",
  read: "Đã đọc",
  archived: "Lưu trữ",
};

export function AdminInquiriesPanel({
  items,
  unreadCount,
}: {
  items: Inquiry[];
  unreadCount: number;
}) {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1 font-mono">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Hộp thư
            </span>
            <span className="text-xs text-on-surface-variant">/</span>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
              Liên hệ từ Portfolio
            </span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-headline font-semibold tracking-tight text-on-surface">
            Tin nhắn liên hệ
          </h1>
          <p className="text-xs text-on-surface-variant mt-1">
            Tổng cộng {items.length} tin nhắn ({unreadCount} tin chưa đọc).
          </p>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="bg-surface-container-low border border-dashed border-outline-variant p-10 text-center text-sm text-on-surface-variant">
          Chưa có tin nhắn nào được gửi từ biểu mẫu liên hệ.
        </div>
      ) : (
        <div className="space-y-3">
          {items.map(item => (
            <article
              key={item.id}
              className="bg-surface-container-low border border-outline-variant/70 p-5 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-sm font-semibold text-on-surface">{item.subject}</h2>
                    <span
                      className={`px-2 py-0.5 text-[10px] font-mono font-semibold uppercase ${
                        STATUS_STYLE[item.status] ?? STATUS_STYLE.unread
                      }`}
                    >
                      {STATUS_TEXT[item.status] ?? item.status}
                    </span>
                  </div>
                  <p className="text-xs text-on-surface-variant mt-1 font-mono">
                    {item.senderName} &lt;
                    <a href={`mailto:${item.senderEmail}`} className="text-primary hover:underline">
                      {item.senderEmail}
                    </a>
                    &gt; • {formatShortDate(item.createdAt)}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {item.status !== "read" && (
                    <form action={updateInquiryStatus}>
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="status" value="read" />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-surface border border-outline-variant hover:bg-surface-container font-semibold"
                      >
                        Đã đọc
                      </button>
                    </form>
                  )}
                  {item.status !== "unread" && (
                    <form action={updateInquiryStatus}>
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="status" value="unread" />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-surface border border-outline-variant hover:bg-surface-container font-semibold"
                      >
                        Đánh dấu chưa đọc
                      </button>
                    </form>
                  )}
                  {item.status !== "archived" && (
                    <form action={updateInquiryStatus}>
                      <input type="hidden" name="id" value={item.id} />
                      <input type="hidden" name="status" value="archived" />
                      <button
                        type="submit"
                        className="px-3 py-1.5 bg-surface border border-outline-variant hover:bg-surface-container font-semibold"
                      >
                        Lưu trữ
                      </button>
                    </form>
                  )}
                </div>
              </div>

              <div className="bg-surface p-4 border border-outline-variant/50 text-sm text-on-surface leading-relaxed whitespace-pre-wrap">
                {item.message}
              </div>

              <form action={deleteInquiry} className="flex items-center justify-end gap-3 pt-1">
                <input type="hidden" name="id" value={item.id} />
                <label className="inline-flex items-center gap-1.5 text-xs text-error cursor-pointer">
                  <input type="checkbox" name="confirm" value="yes" required />
                  <span>Xác nhận xóa</span>
                </label>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-error-container text-on-error-container border border-error/30 hover:bg-error hover:text-on-error text-xs font-semibold transition-colors"
                >
                  Xóa tin nhắn
                </button>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

