import { z } from "zod";

export const CONTACT_SCOPES = [
  "Hợp tác Full-time",
  "Dự án / Freelance",
  "Tư vấn kỹ thuật",
  "Trao đổi khác",
] as const;

export const MAX_EMAIL_SUBMISSIONS_PER_WINDOW = 2;
export const MAX_GLOBAL_SUBMISSIONS_PER_WINDOW = 20;

export const contactSchema = z.object({
  senderName: z.string().trim().min(2, "Vui lòng nhập họ tên (tối thiểu 2 ký tự)").max(120),
  senderEmail: z.string().trim().email("Email không hợp lệ").max(320),
  subject: z.string().trim().min(2, "Vui lòng nhập tiêu đề").max(200),
  message: z.string().trim().min(10, "Nội dung tối thiểu 10 ký tự").max(2000),
  website: z.string().max(200).optional().default(""),
});

export function parseContactForm(form: FormData) {
  const scope = typeof form.get("scope") === "string" ? String(form.get("scope")).trim() : "";
  const rawSubject = typeof form.get("subject") === "string" ? String(form.get("subject")).trim() : "";
  const subject = rawSubject || scope || "Liên hệ từ Portfolio";

  return contactSchema.safeParse({
    senderName: form.get("senderName"),
    senderEmail: form.get("senderEmail"),
    subject: scope && rawSubject && !rawSubject.startsWith(`[${scope}]`) ? `[${scope}] ${rawSubject}` : subject,
    message: form.get("message"),
    website: form.get("website") ?? "",
  });
}

export function isContactRateLimited(
  recentSameEmailCount: number,
  recentGlobalCount: number,
): boolean {
  return (
    recentSameEmailCount >= MAX_EMAIL_SUBMISSIONS_PER_WINDOW ||
    recentGlobalCount >= MAX_GLOBAL_SUBMISSIONS_PER_WINDOW
  );
}

