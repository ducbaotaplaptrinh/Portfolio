import { z } from "zod";

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform(value => (value ? value : null));

const optionalAssetOrHttpsUrl = z
  .string()
  .trim()
  .max(2048)
  .optional()
  .refine(value => {
    if (!value) return true;
    if (value.startsWith("/") && !value.startsWith("//") && !value.includes("\\")) return true;
    try {
      return new URL(value).protocol === "https:";
    } catch {
      return false;
    }
  }, "URL ảnh bìa phải là đường dẫn local hợp lệ hoặc HTTPS")
  .transform(value => (value ? value : null));

const optionalHttpsUrl = z
  .string()
  .trim()
  .max(2048)
  .optional()
  .refine(value => {
    if (!value) return true;
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }, "Liên kết phải bắt đầu bằng http:// hoặc https://")
  .transform(value => (value ? value : null));

const optionalDate = z
  .string()
  .trim()
  .optional()
  .refine(
    value => !value || isIsoDate(value),
    "Ngày phải đúng định dạng YYYY-MM-DD",
  )
  .transform(value => (value ? value : null));

export const projectSchema = z
  .object({
    title: z.string().trim().min(1, "Vui lòng nhập tên dự án").max(200),
    slug: z
      .string()
      .trim()
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug chỉ gồm chữ thường, số và dấu gạch ngang")
      .max(200),
    summary: z.string().trim().min(1, "Vui lòng nhập tóm tắt dự án").max(1000),
    status: z.enum(["draft", "published", "archived"]),
    content: z.string().trim().max(50000).optional().default(""),
    description: z.string().trim().max(10000).optional().transform(value => value === undefined ? undefined : value || null),
    displayOrder: z.coerce.number().int().min(0).max(100000).default(0),
    featured: z.boolean().default(false),
    role: optionalText(200),
    thumbnailUrl: optionalAssetOrHttpsUrl,
    demoUrl: optionalHttpsUrl,
    githubUrl: optionalHttpsUrl,
    startDate: optionalDate,
    endDate: optionalDate,
  })
  .superRefine((value, ctx) => {
    if (value.startDate && value.endDate && value.endDate < value.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "Ngày kết thúc không được trước ngày bắt đầu",
      });
    }
  });

export function parseProjectForm(form: FormData) {
  return projectSchema.safeParse({
    ...Object.fromEntries(form),
    featured: form.get("featured") === "on",
    displayOrder: form.get("displayOrder") || 0,
  });
}

export function parseProjectSkillIds(form: FormData): string[] {
  const raw = form.getAll("skillIds").filter((v): v is string => typeof v === "string");
  const uuid = z.string().uuid();
  const unique = new Set<string>();
  for (const id of raw) {
    const parsed = uuid.safeParse(id);
    if (parsed.success) unique.add(parsed.data);
  }
  return Array.from(unique);
}
