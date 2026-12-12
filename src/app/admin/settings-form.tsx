"use client";
import { InterfaceContentForm } from "./interface-content-form";
import { useActionState } from "react";
import type { siteSettings } from "@/db/schema";
import { saveSettings } from "./settings-actions";

type Settings = typeof siteSettings.$inferSelect;

export function SettingsForm({ settings }: { settings?: Settings }) {
  const [state, action, pending] = useActionState(saveSettings, { ok: false, message: "" });
  return (
    <><section className="bg-surface-container-low border border-outline-variant/70 p-6">
      <div className="pb-4 mb-6 border-b border-outline-variant/60">
        <h2 className="text-lg font-headline font-semibold text-on-surface">
          Cấu hình website &amp; SEO
        </h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Những thay đổi này ảnh hưởng trực tiếp tới trang công khai và thẻ metadata SEO.
        </p>
      </div>

      <form action={action} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
          Tiêu đề SEO
          <input
            name="seoTitle"
            maxLength={150}
            defaultValue={settings?.seoTitle ?? ""}
            className="carbon-input"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
          Mô tả SEO
          <textarea
            name="seoDescription"
            rows={3}
            maxLength={300}
            defaultValue={settings?.seoDescription ?? ""}
            className="carbon-input resize-y"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          GitHub (HTTPS)
          <input
            name="github"
            type="url"
            defaultValue={settings?.socialLinks?.github ?? ""}
            className="carbon-input font-mono text-xs"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          LinkedIn (HTTPS)
          <input
            name="linkedin"
            type="url"
            defaultValue={settings?.socialLinks?.linkedin ?? ""}
            className="carbon-input font-mono text-xs"
          />
        </label>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-on-surface cursor-pointer py-2">
          <input
            type="checkbox"
            name="showProjects"
            defaultChecked={settings?.sections?.projects !== false}
            className="accent-primary w-4 h-4"
          />
          <span>Hiển thị khu vực dự án</span>
        </label>
        <label className="inline-flex items-center gap-2 text-xs font-medium text-on-surface cursor-pointer py-2">
          <input
            type="checkbox"
            name="showAbout"
            defaultChecked={settings?.sections?.about !== false}
            className="accent-primary w-4 h-4"
          />
          <span>Hiển thị khu vực giới thiệu</span>
        </label>

        <div className="md:col-span-2 flex flex-wrap items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={pending}
            className="px-5 py-2.5 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            {pending ? "Đang lưu…" : "Lưu cấu hình"}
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
    </section><InterfaceContentForm value={settings?.content}/></>
  );
}
