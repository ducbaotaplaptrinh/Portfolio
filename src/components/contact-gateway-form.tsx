"use client";

import { useActionState, useRef, useState } from "react";
import { submitContact, type ContactSubmitResult } from "@/app/contact/actions";
import { CONTACT_SCOPES } from "@/lib/contact-validation";
import { IconArrowRight, IconCheck, IconSend } from "./icons";

const INITIAL_STATE: ContactSubmitResult = { ok: false, message: "" };

export function ContactGatewayForm({ variant = "compact" }: { variant?: "compact" | "full" }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [selectedScope, setSelectedScope] = useState<string>(CONTACT_SCOPES[0]);
  const [charCount, setCharCount] = useState(0);

  const [state, action, pending] = useActionState(
    async (prev: ContactSubmitResult, form: FormData) => {
      const result = await submitContact(prev, form);
      if (result.ok) {
        formRef.current?.reset();
        setCharCount(0);
      }
      return result;
    },
    INITIAL_STATE,
  );

  return (
    <form ref={formRef} action={action} className="space-y-5">
      {/* Honeypot field hidden from users */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor={`website-${variant}`}>Website</label>
        <input id={`website-${variant}`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {variant === "full" ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-sender-name"
                className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant"
              >
                Họ và tên *
              </label>
              <input
                id="contact-sender-name"
                name="senderName"
                type="text"
                required
                maxLength={120}
                placeholder="Nguyễn Văn A"
                className="carbon-input"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-sender-email"
                className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant"
              >
                Email liên hệ *
              </label>
              <input
                id="contact-sender-email"
                name="senderEmail"
                type="email"
                required
                maxLength={320}
                placeholder="email@congty.vn"
                className="carbon-input"
              />
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant">
              Mục đích hợp tác *
            </span>
            <input type="hidden" name="scope" value={selectedScope} />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {CONTACT_SCOPES.map(scope => {
                const active = selectedScope === scope;
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() => setSelectedScope(scope)}
                    className={`p-3 text-center text-xs font-medium border transition-colors ${
                      active
                        ? "bg-primary text-on-primary border-primary font-semibold"
                        : "bg-surface text-on-surface border-outline-variant hover:border-outline"
                    }`}
                  >
                    {scope}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-subject"
              className="block text-xs uppercase tracking-wider font-semibold text-on-surface-variant"
            >
              Tiêu đề trao đổi *
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              required
              maxLength={160}
              placeholder="Ví dụ: Tuyển dụng vị trí Frontend / Full-Stack"
              className="carbon-input"
            />
          </div>
        </>
      ) : (
        <>
          <input type="hidden" name="scope" value="Liên hệ nhanh" />
          <div>
            <label
              htmlFor="home-contact-name"
              className="block text-xs font-mono uppercase text-on-surface-variant mb-1.5"
            >
              Họ tên // Sender
            </label>
            <input
              id="home-contact-name"
              name="senderName"
              type="text"
              required
              maxLength={120}
              placeholder="Tên của bạn"
              className="carbon-input"
            />
          </div>
          <div>
            <label
              htmlFor="home-contact-email"
              className="block text-xs font-mono uppercase text-on-surface-variant mb-1.5"
            >
              Email phản hồi // Return Address
            </label>
            <input
              id="home-contact-email"
              name="senderEmail"
              type="email"
              required
              maxLength={320}
              placeholder="ban@domain.com"
              className="carbon-input"
            />
          </div>
          <div>
            <label
              htmlFor="home-contact-subject"
              className="block text-xs font-mono uppercase text-on-surface-variant mb-1.5"
            >
              Chủ đề // Subject
            </label>
            <input
              id="home-contact-subject"
              name="subject"
              type="text"
              required
              maxLength={160}
              placeholder="Trao đổi công việc hoặc dự án"
              className="carbon-input"
            />
          </div>
        </>
      )}

      <div className="space-y-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor={`message-${variant}`}
            className="block text-xs font-mono uppercase text-on-surface-variant"
          >
            Nội dung chi tiết *
          </label>
          <span className="text-[11px] font-mono text-on-surface-variant">{charCount} / 2000</span>
        </div>
        <textarea
          id={`message-${variant}`}
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={variant === "full" ? 5 : 3}
          onChange={e => setCharCount(e.target.value.length)}
          placeholder="Mô tả ngắn gọn yêu cầu, thời gian dự kiến hoặc nội dung bạn muốn trao đổi..."
          className="carbon-input resize-y"
        />
      </div>

      {state.message && (
        <div
          role="status"
          className={`p-3.5 text-xs flex items-start gap-2.5 border ${
            state.ok
              ? "bg-tertiary-container text-on-tertiary-container border-tertiary/30"
              : "bg-error-container text-on-error-container border-error/30"
          }`}
        >
          {state.ok && <IconCheck className="w-4 h-4 shrink-0 mt-0.5" />}
          <span className="font-medium leading-relaxed">{state.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="w-full h-12 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-sm font-semibold tracking-wide flex items-center justify-center gap-2 transition-colors shadow-sm"
      >
        <span>{pending ? "Đang gửi yêu cầu…" : variant === "full" ? "Gửi tin nhắn" : "Gửi liên hệ"}</span>
        {variant === "full" ? <IconArrowRight className="w-4 h-4" /> : <IconSend className="w-4 h-4" />}
      </button>
    </form>
  );
}

