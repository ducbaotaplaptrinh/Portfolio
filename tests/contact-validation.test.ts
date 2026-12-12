import { test } from "node:test";
import assert from "node:assert/strict";
import {
  contactSchema,
  isContactRateLimited,
  MAX_EMAIL_SUBMISSIONS_PER_WINDOW,
  MAX_GLOBAL_SUBMISSIONS_PER_WINDOW,
  parseContactForm,
} from "../src/lib/contact-validation";

test("contact validation accepts valid inquiry and composes scope subject", () => {
  const form = new FormData();
  form.set("senderName", "Nguyễn Văn A");
  form.set("senderEmail", "a@example.com");
  form.set("scope", "Dự án / Freelance");
  form.set("subject", "Xây dựng hệ thống");
  form.set("message", "Tôi muốn trao đổi về dự án web Next.js trong quý tới.");

  const parsed = parseContactForm(form);
  assert.equal(parsed.success, true);
  if (parsed.success) {
    assert.equal(parsed.data.subject, "[Dự án / Freelance] Xây dựng hệ thống");
    assert.equal(parsed.data.website, "");
  }
});

test("contact validation rejects invalid email and short message", () => {
  assert.equal(
    contactSchema.safeParse({
      senderName: "A",
      senderEmail: "not-an-email",
      subject: "Hi",
      message: "1234567890",
    }).success,
    false,
  );
  assert.equal(
    contactSchema.safeParse({
      senderName: "Nguyễn Văn A",
      senderEmail: "a@example.com",
      subject: "Hi",
      message: "Ngắn",
    }).success,
    false,
  );
});

test("contact rate limit triggers when per-email or global window threshold is reached", () => {
  assert.equal(isContactRateLimited(0, 0), false);
  assert.equal(isContactRateLimited(MAX_EMAIL_SUBMISSIONS_PER_WINDOW - 1, 5), false);
  assert.equal(isContactRateLimited(MAX_EMAIL_SUBMISSIONS_PER_WINDOW, 2), true);
  assert.equal(isContactRateLimited(0, MAX_GLOBAL_SUBMISSIONS_PER_WINDOW), true);
});

