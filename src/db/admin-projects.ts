import "server-only";
import { and, asc, count, desc, eq, ilike } from "drizzle-orm";
import type { ProjectFilters } from "@/lib/project-query";
import { database } from "./index";
import { contactMessages, projectSkills, projects, skills } from "./schema";

const pageSize = 10;

export async function listAdminProjects(filters: ProjectFilters) {
  const db = database();
  const escaped = filters.query.replace(/[\\%_]/g, "\\$&");
  const where = and(
    filters.status === "all" ? undefined : eq(projects.status, filters.status),
    filters.query ? ilike(projects.title, `%${escaped}%`) : undefined,
  );

  const [[filtered], [total], [publishedRow], [draftRow], [archivedRow], skillLinks] =
    await Promise.all([
      db.select({ value: count() }).from(projects).where(where),
      db.select({ value: count() }).from(projects),
      db.select({ value: count() }).from(projects).where(eq(projects.status, "published")),
      db.select({ value: count() }).from(projects).where(eq(projects.status, "draft")),
      db.select({ value: count() }).from(projects).where(eq(projects.status, "archived")),
      db
        .select({ projectId: projectSkills.projectId, skillId: projectSkills.skillId })
        .from(projectSkills),
    ]);

  const pages = Math.max(1, Math.ceil(filtered.value / pageSize));
  const page = Math.min(filters.page, pages);
  const items = await db
    .select()
    .from(projects)
    .where(where)
    .orderBy(asc(projects.displayOrder), asc(projects.id))
    .limit(pageSize)
    .offset((page - 1) * pageSize);

  const projectSkillIds: Record<string, string[]> = {};
  for (const link of skillLinks) {
    if (!projectSkillIds[link.projectId]) projectSkillIds[link.projectId] = [];
    projectSkillIds[link.projectId].push(link.skillId);
  }

  return {
    items,
    total: total.value,
    filtered: filtered.value,
    publishedCount: publishedRow.value,
    draftCount: draftRow.value,
    archivedCount: archivedRow.value,
    projectSkillIds,
    page,
    pages,
  };
}

export async function listAdminInquiries() {
  const db = database();
  const [items, [unreadRow]] = await Promise.all([
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(50),
    db
      .select({ value: count() })
      .from(contactMessages)
      .where(eq(contactMessages.status, "unread")),
  ]);
  return { items, unreadCount: unreadRow.value };
}

export async function listAdminAllSkills() {
  return database().select().from(skills).orderBy(asc(skills.displayOrder), asc(skills.name));
}
