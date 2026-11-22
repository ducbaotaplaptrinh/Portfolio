"use client";
import { useActionState } from "react";
import type { siteSettings } from "@/db/schema";
import { saveSettings } from "./settings-actions";

type Settings = typeof siteSettings.$inferSelect;

export function SettingsForm({ settings }: { settings?: Settings }) {
  const [state, action, pending] = useActionState(saveSettings, { ok: false, message: "" });
  return (
    <section className="admin-card">
      <div className="admin-card-header">
        <h2>Cấu hình website</h2>
        <p>Những thay đổi này ảnh hưởng trực tiếp tới trang công khai và metadata SEO.</p>
      </div>
      <form action={action} className="admin-form">
        <label className="full-span">
          Tiêu đề SEO
          <input name="seoTitle" maxLength={150} defaultValue={settings?.seoTitle ?? ""} />
        </label>
        <label className="full-span">
          Mô tả SEO
          <textarea
            name="seoDescription"
            maxLength={300}
            defaultValue={settings?.seoDescription ?? ""}
          />
        </label>
        <label>
          GitHub (HTTPS)
          <input name="github" type="url" defaultValue={settings?.socialLinks?.github ?? ""} />
        </label>
        <label>
          LinkedIn (HTTPS)
          <input name="linkedin" type="url" defaultValue={settings?.socialLinks?.linkedin ?? ""} />
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="showProjects"
            defaultChecked={settings?.sections?.projects !== false}
          />
          Hiển thị khu vực dự án
        </label>
        <label className="checkbox-label">
          <input
            type="checkbox"
            name="showAbout"
            defaultChecked={settings?.sections?.about !== false}
          />
          Hiển thị khu vực giới thiệu
        </label>
        <div className="admin-form-actions">
          <button className="btn btn-primary" disabled={pending}>
            {pending ? "Đang lưu…" : "Lưu cấu hình"}
          </button>
          {state.message && (
            <p className="admin-status-msg" role="status">
              {state.message}
            </p>
          )}
        </div>
      </form>
    </section>
  );
}
