import { settingsColumns } from "@/db/settings-columns";
import "server-only";
import { and, asc, eq } from "drizzle-orm";
import { database } from "./index";
import {
  education,
  experiences,
  profiles,
  projectSkills,
  projects,
  siteSettings,
  skills,
} from "./schema";

export type SkillItem = typeof skills.$inferSelect;

function groupSkillsByProject(
  rows: Array<{ projectId: string; skill: SkillItem }>,
): Record<string, SkillItem[]> {
  const map: Record<string, SkillItem[]> = {};
  for (const row of rows) {
    if (!map[row.projectId]) map[row.projectId] = [];
    map[row.projectId].push(row.skill);
  }
  return map;
}

/** Missing configuration and failed queries are errors, not empty portfolios. */
export async function getPublicContent() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured");
  const db = database();
  const [profile, work, abilities, history, study, settings, skillLinks] = await Promise.all([
    db.select().from(profiles).limit(1),
    db
      .select()
      .from(projects)
      .where(eq(projects.status, "published"))
      .orderBy(asc(projects.displayOrder), asc(projects.createdAt)),
    db.select().from(skills).orderBy(asc(skills.displayOrder), asc(skills.name)),
    db.select().from(experiences).orderBy(asc(experiences.displayOrder)),
    db.select().from(education),
    db.select(settingsColumns()).from(siteSettings).limit(1),
    db
      .select({ projectId: projectSkills.projectId, skill: skills })
      .from(projectSkills)
      .innerJoin(skills, eq(projectSkills.skillId, skills.id))
      .innerJoin(projects, eq(projectSkills.projectId, projects.id))
      .where(eq(projects.status, "published"))
      .orderBy(asc(skills.displayOrder), asc(skills.name)),
  ]);

  return {
    profile: profile[0] as (typeof profile)[number] | undefined,
    work,
    abilities,
    history,
    study,
    settings: settings[0] as (typeof settings)[number] | undefined,
    projectSkillsMap: groupSkillsByProject(skillLinks),
  };
}

export async function getPublishedProject(slug: string) {
  const db = database();
  const rows = await db
    .select()
    .from(projects)
    .where(and(eq(projects.slug, slug), eq(projects.status, "published")))
    .limit(1);
  const project = rows[0] ?? null;
  if (!project) return null;

  const attachedSkills = await db
    .select({ skill: skills })
    .from(projectSkills)
    .innerJoin(skills, eq(projectSkills.skillId, skills.id))
    .where(eq(projectSkills.projectId, project.id))
    .orderBy(asc(skills.displayOrder), asc(skills.name));

  return {
    ...project,
    skills: attachedSkills.map(row => row.skill),
  };
}

export async function getPublicSettings() {
  const [settings] = await database().select(settingsColumns()).from(siteSettings).limit(1);
  return settings;
}
