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
    <form action={action} className="admin-form">
      {asset && <input type="hidden" name="id" value={asset.id} />}
      <label>
        Tên tệp
        <input name="fileName" required maxLength={255} defaultValue={asset?.fileName ?? ""} />
      </label>
      <label>
        Loại
        <select name="assetType" defaultValue={asset?.assetType ?? "image"}>
          <option value="image">Ảnh</option>
          <option value="video">Video</option>
          <option value="model3d">Mô hình 3D</option>
          <option value="document">Tài liệu PDF</option>
        </select>
      </label>
      <label className="full-span">
        URL HTTPS hoặc đường dẫn trong public
        <input name="fileUrl" required maxLength={2048} defaultValue={asset?.fileUrl ?? ""} />
      </label>
      <label>
        MIME type
        <input
          name="mimeType"
          required
          placeholder="image/jpeg"
          defaultValue={asset?.mimeType ?? ""}
        />
      </label>
      <label>
        Kích thước (byte, tối đa 100 MiB)
        <input
          name="fileSize"
          type="number"
          min="0"
          max="104857600"
          defaultValue={asset?.fileSize ?? ""}
        />
      </label>
      <label className="full-span">
        Văn bản thay thế
        <input name="altText" maxLength={500} defaultValue={asset?.altText ?? ""} />
      </label>
      <div className="admin-form-actions">
        <button className="btn btn-primary" disabled={pending}>
          {pending ? "Đang lưu…" : asset ? "Lưu tài nguyên" : "Thêm tài nguyên"}
        </button>
        {state.message && (
          <p className="admin-status-msg" role="status">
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
    <form action={action} className="admin-danger-zone">
      <input type="hidden" name="id" value={id} />
      <label>
        <input type="checkbox" name="confirm" value="yes" required />
        Xác nhận xóa metadata
      </label>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        {state.message && (
          <p className="admin-status-msg" role="status">
            {state.message}
          </p>
        )}
        <button className="btn btn-danger" disabled={pending}>
          Xóa metadata
        </button>
      </div>
    </form>
  );
}

export function MediaForms({ items }: { items: Asset[] }) {
  return (
    <section className="admin-card">
      <div className="admin-card-header">
        <h2>Thư viện tài nguyên</h2>
        <p>
          Chỉ lưu thông tin và liên kết; tệp phải có sẵn trong thư mục public hoặc storage riêng.
        </p>
      </div>

      <details className="admin-disclosure" style={{ marginBottom: 12 }}>
        <summary>
          <span>Định dạng được hỗ trợ</span>
          <span className="mono-label">Hướng dẫn</span>
        </summary>
        <div className="admin-disclosure-body">
          <p style={{ margin: 0, fontSize: 14, color: "var(--ink-secondary)" }}>
            Ảnh: JPEG, PNG, WebP, AVIF, GIF. Video: MP4, WebM. Mô hình: GLB, glTF. Tài liệu: PDF.
          </p>
        </div>
      </details>

      <details className="admin-disclosure">
        <summary>
          <span>+ Thêm tài nguyên mới</span>
          <span className="mono-label">Mở biểu mẫu</span>
        </summary>
        <div className="admin-disclosure-body">
          <MediaForm />
        </div>
      </details>

      <div className="admin-item-list">
        {items.length === 0 && <div className="empty-state">Chưa có tài nguyên nào.</div>}
        {items.map(item => (
          <details className="admin-disclosure" key={item.id}>
            <summary>
              <span>{item.fileName}</span>
              <span className="pill">{ASSET_LABELS[item.assetType] ?? item.assetType}</span>
            </summary>
            <div className="admin-disclosure-body">
              <MediaForm asset={item} />
              <DeleteMedia id={item.id} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
