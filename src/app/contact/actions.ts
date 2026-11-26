"use server";

import { and, count, eq, gte } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { database } from "@/db";
import { hasDatabaseUrl } from "@/db/config";
import { contactMessages } from "@/db/schema";
import { isContactRateLimited, parseContactForm } from "@/lib/contact-validation";

export type ContactSubmitResult = {
  ok: boolean;
  message: string;
};

export async function submitContact(
  _previous: ContactSubmitResult,
  form: FormData,
): Promise<ContactSubmitResult> {
  if (!hasDatabaseUrl(process.env.DATABASE_URL)) {
    return {
      ok: false,
      message: "Hệ thống lưu trữ hiện chưa sẵn sàng. Vui lòng gửi email trực tiếp.",
    };
  }

  const parsed = parseContactForm(form);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Thông tin liên hệ chưa hợp lệ.",
    };
  }

  // Honeypot trap for automated spam bots
  if (parsed.data.website.trim().length > 0) {
    return { ok: true, message: "Đã tiếp nhận tin nhắn của bạn." };
  }

  try {
    const db = database();
    const fifteenMinutesAgo = new Date(Date.now() - 15 * 60 * 1000);
    const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);

    const [[emailCountRow], [globalCountRow]] = await Promise.all([
      db
        .select({ value: count() })
        .from(contactMessages)
        .where(
          and(
            eq(contactMessages.senderEmail, parsed.data.senderEmail),
            gte(contactMessages.createdAt, fifteenMinutesAgo),
          ),
        ),
      db
        .select({ value: count() })
        .from(contactMessages)
        .where(gte(contactMessages.createdAt, fiveMinutesAgo)),
    ]);

    if (isContactRateLimited(emailCountRow.value, globalCountRow.value)) {
      return {
        ok: false,
        message: "Bạn vừa gửi liên hệ gần đây. Vui lòng chờ ít phút trước khi gửi lại.",
      };
    }

    await db.insert(contactMessages).values({
      senderName: parsed.data.senderName,
      senderEmail: parsed.data.senderEmail,
      subject: parsed.data.subject,
      message: parsed.data.message,
      status: "unread",
    });

    revalidatePath("/admin");
    return {
      ok: true,
      message: "Đã gửi yêu cầu thành công! Tin nhắn đã được chuyển vào hộp thư quản trị.",
    };
  } catch {
    return {
      ok: false,
      message: "Không thể gửi tin nhắn lúc này. Vui lòng thử lại hoặc liên hệ qua email.",
    };
  }
}

