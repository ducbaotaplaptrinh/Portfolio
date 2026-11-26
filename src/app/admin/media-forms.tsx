"use client";
import { useActionState } from "react";
import type { mediaAssets } from "@/db/schema";
import { deleteMedia, saveMedia } from "./media-actions";

type Asset = typeof mediaAssets.$inferSelect;
const initial = { ok: false, message: "" };

const ASSET_LABELS: Record<string, string> = {
  image: "Ảnh",
  video: "Video",
  model3d: "Mô hình 3D",
  document: "Tài liệu PDF",
};

function MediaForm({ asset }: { asset?: Asset }) {
  const [state, action, pending] = useActionState(saveMedia, initial);
  return (
    <form action={action} className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {asset && <input type="hidden" name="id" value={asset.id} />}
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Tên tệp *
        <input
          name="fileName"
          required
          maxLength={255}
          defaultValue={asset?.fileName ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Loại
        <select name="assetType" defaultValue={asset?.assetType ?? "image"} className="carbon-input">
          <option value="image">Ảnh</option>
          <option value="video">Video</option>
          <option value="model3d">Mô hình 3D</option>
          <option value="document">Tài liệu PDF</option>
        </select>
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
        URL HTTPS hoặc đường dẫn trong public *
        <input
          name="fileUrl"
          required
          maxLength={2048}
          defaultValue={asset?.fileUrl ?? ""}
          className="carbon-input font-mono text-xs"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        MIME type *
        <input
          name="mimeType"
          required
          placeholder="image/jpeg"
          defaultValue={asset?.mimeType ?? ""}
          className="carbon-input font-mono text-xs"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Kích thước (byte, tối đa 100 MiB)
        <input
          name="fileSize"
          type="number"
          min="0"
          max="104857600"
          defaultValue={asset?.fileSize ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
        Văn bản thay thế (alt text)
        <input
          name="altText"
          maxLength={500}
          defaultValue={asset?.altText ?? ""}
          className="carbon-input"
        />
      </label>
      <div className="md:col-span-2 flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
        >
          {pending ? "Đang lưu…" : asset ? "Lưu tài nguyên" : "Thêm tài nguyên"}
        </button>
        {state.message && (
          <p
            role="status"
            className={`text-xs font-medium ${state.ok ? "text-tertiary" : "text-error"}`}
          >
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}

function DeleteMedia({ id }: { id: string }) {
  const [state, action, pending] = useActionState(deleteMedia, initial);
  return (
    <form
      action={action}
      className="pt-3 border-t border-outline-variant/50 flex flex-wrap items-center justify-between gap-3"
    >
      <input type="hidden" name="id" value={id} />
      <label className="inline-flex items-center gap-2 text-xs text-error cursor-pointer">
        <input type="checkbox" name="confirm" value="yes" required />
        <span>Xác nhận xóa metadata</span>
      </label>
      <div className="flex items-center gap-3">
        {state.message && (
          <p role="status" className="text-xs font-medium text-error">
            {state.message}
          </p>
        )}
        <button
          type="submit"
          disabled={pending}
          className="px-3 py-1.5 bg-error-container text-on-error-container border border-error/30 hover:bg-error hover:text-on-error text-xs font-semibold transition-colors"
        >
          Xóa metadata
        </button>
      </div>
    </form>
  );
}

export function MediaForms({ items }: { items: Asset[] }) {
  return (
    <section className="bg-surface-container-low border border-outline-variant/70 p-6">
      <div className="pb-4 mb-6 border-b border-outline-variant/60">
        <h2 className="text-lg font-headline font-semibold text-on-surface">
          Thư viện tài nguyên (Media)
        </h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Lưu metadata &amp; URL tài nguyên (JPEG, PNG, WebP, AVIF, GIF, MP4, WebM, GLB/glTF, PDF).
        </p>
      </div>

      <details className="carbon-disclosure bg-surface border border-outline-variant mb-4">
        <summary className="px-4 py-3 cursor-pointer flex items-center justify-between text-xs font-semibold text-primary">
          <span>+ Thêm tài nguyên mới</span>
          <span className="font-mono text-on-surface-variant">Mở biểu mẫu</span>
        </summary>
        <div className="p-4 border-t border-outline-variant/60">
          <MediaForm />
        </div>
      </details>

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="p-6 bg-surface border border-dashed border-outline-variant text-xs text-on-surface-variant text-center">
            Chưa có tài nguyên nào.
          </p>
        )}
        {items.map(item => (
          <details
            key={item.id}
            className="carbon-disclosure bg-surface border border-outline-variant/70"
          >
            <summary className="px-4 py-3 cursor-pointer flex items-center justify-between gap-2 text-xs font-semibold text-on-surface">
              <span>{item.fileName}</span>
              <span className="px-2 py-0.5 bg-surface-container font-mono text-[11px] text-on-surface-variant">
                {ASSET_LABELS[item.assetType] ?? item.assetType}
              </span>
            </summary>
            <div className="p-4 border-t border-outline-variant/60 space-y-4">
              <MediaForm asset={item} />
              <DeleteMedia id={item.id} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
