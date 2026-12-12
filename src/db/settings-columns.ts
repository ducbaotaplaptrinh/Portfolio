import { getTableColumns, sql } from "drizzle-orm";
import { siteSettings } from "./schema";
import type { SiteContent } from "@/lib/site-content";
// to_jsonb permits read-only compatibility before the content-column migration.
export function settingsColumns() {
  const columns=getTableColumns(siteSettings);
  return {...columns,content:sql<Partial<SiteContent>>`coalesce(to_jsonb(${siteSettings})->'content', '{}'::jsonb)`};
}
