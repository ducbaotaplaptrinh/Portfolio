"use server";
import { eq, inArray } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { requireAdmin } from "@/auth";
import { database } from "@/db";
import { projectSkills, projects } from "@/db/schema";
import { parseProjectForm, parseProjectSkillIds } from "@/lib/project-validation";

export type ProjectActionResult = {
  ok: boolean;
  message: string;
  ts?: number;
};

const uuidSchema = z.string().uuid();

function refreshProjectPaths(slug?: string) {
  revalidatePath("/");
  revalidatePath("/projects");
  revalidatePath("/admin");
  if (slug) revalidatePath(`/projects/${slug}`);
}

async function syncProjectSkills(projectId: string, skillIds: string[]) {
  const db = database();
  await db.delete(projectSkills).where(eq(projectSkills.projectId, projectId));
  if (skillIds.length > 0) {
    await db
      .insert(projectSkills)
      .values(skillIds.map(skillId => ({ projectId, skillId })))
      .onConflictDoNothing();
  }
}

export async function createProject(form: FormData) {
  await requireAdmin();
  const parsed = parseProjectForm(form);
  if (!parsed.success) throw new Error("Dữ liệu dự án không hợp lệ");
  const [inserted] = await database()
    .insert(projects)
    .values(parsed.data)
    .returning({ id: projects.id, slug: projects.slug });
  if (inserted) {
    await syncProjectSkills(inserted.id, parseProjectSkillIds(form));
  }
  refreshProjectPaths(parsed.data.slug);
}

export async function updateProject(form: FormData) {
  await requireAdmin();
  const id = uuidSchema.parse(form.get("id"));
  const parsed = parseProjectForm(form);
  if (!parsed.success) throw new Error("Dữ liệu dự án không hợp lệ");
  await database().update(projects).set(parsed.data).where(eq(projects.id, id));
  await syncProjectSkills(id, parseProjectSkillIds(form));
  refreshProjectPaths(parsed.data.slug);
}

export async function deleteProject(form: FormData) {
  await requireAdmin();
  if (form.get("confirm") !== "yes") throw new Error("Cần xác nhận trước khi xóa dự án");
  const id = uuidSchema.parse(form.get("id"));
  await database().delete(projects).where(eq(projects.id, id));
  refreshProjectPaths();
}

export async function saveProjectAction(
  _previous: ProjectActionResult,
  form: FormData,
): Promise<ProjectActionResult> {
  await requireAdmin();
  const parsed = parseProjectForm(form);
  if (!parsed.success) {
    return {
      ok: false,
      message: parsed.error.issues[0]?.message ?? "Dữ liệu dự án không hợp lệ",
      ts: Date.now(),
    };
  }

  const rawId = form.get("id");
  const idCheck = rawId ? uuidSchema.safeParse(rawId) : null;
  if (idCheck && !idCheck.success) {
    return { ok: false, message: "Mã dự án không hợp lệ", ts: Date.now() };
  }

  const skillIds = parseProjectSkillIds(form);

  try {
    const db = database();
    if (idCheck?.success) {
      const updated = await db
        .update(projects)
        .set(parsed.data)
        .where(eq(projects.id, idCheck.data))
        .returning({ id: projects.id });
      if (!updated.length) {
        return { ok: false, message: "Không tìm thấy dự án cần cập nhật", ts: Date.now() };
      }
      await syncProjectSkills(idCheck.data, skillIds);
    } else {
      const [inserted] = await db
        .insert(projects)
        .values(parsed.data)
        .returning({ id: projects.id });
      if (inserted) {
        await syncProjectSkills(inserted.id, skillIds);
      }
    }
    refreshProjectPaths(parsed.data.slug);
    return {
      ok: true,
      message: idCheck?.success ? "Đã cập nhật dự án thành công." : "Đã tạo dự án mới.",
      ts: Date.now(),
    };
  } catch (error) {
    const msg = error instanceof Error && error.message.includes("unique")
      ? "Slug này đã tồn tại, vui lòng chọn slug khác."
      : "Không thể lưu dự án. Vui lòng kiểm tra slug không trùng và thử lại.";
    return { ok: false, message: msg, ts: Date.now() };
  }
}

export async function deleteProjectAction(
  _previous: ProjectActionResult,
  form: FormData,
): Promise<ProjectActionResult> {
  await requireAdmin();
  const idCheck = uuidSchema.safeParse(form.get("id"));
  if (!idCheck.success || form.get("confirm") !== "yes") {
    return { ok: false, message: "Hãy xác nhận trước khi xóa dự án.", ts: Date.now() };
  }
  try {
    const deleted = await database()
      .delete(projects)
      .where(eq(projects.id, idCheck.data))
      .returning({ id: projects.id });
    if (!deleted.length) {
      return { ok: false, message: "Không tìm thấy dự án.", ts: Date.now() };
    }
    refreshProjectPaths();
    return { ok: true, message: "Đã xóa dự án.", ts: Date.now() };
  } catch {
    return { ok: false, message: "Không thể xóa dự án lúc này.", ts: Date.now() };
  }
}

export async function toggleProjectFeaturedAction(form: FormData) {
  await requireAdmin();
  const id = uuidSchema.parse(form.get("id"));
  const nextFeatured = form.get("featured") === "true";
  await database().update(projects).set({ featured: nextFeatured }).where(eq(projects.id, id));
  refreshProjectPaths();
}

export async function bulkProjectsAction(
  _previous: ProjectActionResult,
  form: FormData,
): Promise<ProjectActionResult> {
  await requireAdmin();
  const op = z.enum(["publish", "archive", "delete"]).safeParse(form.get("operation"));
  const ids = form
    .getAll("ids")
    .filter((v): v is string => typeof v === "string")
    .map(v => uuidSchema.safeParse(v))
    .filter((r): r is { success: true; data: string } => r.success)
    .map(r => r.data);

  if (!op.success || ids.length === 0) {
    return { ok: false, message: "Chưa chọn dự án hoặc thao tác không hợp lệ.", ts: Date.now() };
  }

  if (op.data === "delete" && form.get("confirm") !== "yes") {
    return { ok: false, message: "Vui lòng xác nhận xóa hàng loạt.", ts: Date.now() };
  }

  try {
    const db = database();
    if (op.data === "publish") {
      await db.update(projects).set({ status: "published" }).where(inArray(projects.id, ids));
    } else if (op.data === "archive") {
      await db.update(projects).set({ status: "archived" }).where(inArray(projects.id, ids));
    } else {
      await db.delete(projects).where(inArray(projects.id, ids));
    }
    refreshProjectPaths();
    return { ok: true, message: `Đã cập nhật ${ids.length} dự án.`, ts: Date.now() };
  } catch {
    return { ok: false, message: "Thao tác hàng loạt thất bại.", ts: Date.now() };
  }
}
