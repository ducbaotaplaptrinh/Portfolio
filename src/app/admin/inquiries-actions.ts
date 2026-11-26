"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/auth";
import { database } from "@/db";
import { contactMessages } from "@/db/schema";

const uuidSchema = z.string().uuid();
const statusSchema = z.enum(["unread", "read", "archived"]);

export async function updateInquiryStatus(form: FormData) {
  await requireAdmin();
  const id = uuidSchema.parse(form.get("id"));
  const status = statusSchema.parse(form.get("status"));
  await database().update(contactMessages).set({ status }).where(eq(contactMessages.id, id));
  revalidatePath("/admin");
}

export async function deleteInquiry(form: FormData) {
  await requireAdmin();
  if (form.get("confirm") !== "yes") throw new Error("Cần xác nhận trước khi xóa tin nhắn");
  const id = uuidSchema.parse(form.get("id"));
  await database().delete(contactMessages).where(eq(contactMessages.id, id));
  revalidatePath("/admin");
}

