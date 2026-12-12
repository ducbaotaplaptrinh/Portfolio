import { settingsColumns } from "@/db/settings-columns";
import Image from "next/image";
import Link from "next/link";
import { asc } from "drizzle-orm";
import { auth, signIn, signOut } from "@/auth";
import { AdminInquiriesPanel } from "@/components/admin-inquiries";
import { AdminOverview } from "@/components/admin-overview";
import { AdminProjectsManager } from "@/components/admin-projects-manager";
import {
  BrandMonogram,
  IconArrowRight,
  IconArrowUpRight,
  IconFolder,
  IconGrid,
  IconInbox,
  IconLayers,
  IconSettings,
} from "@/components/icons";
import { database } from "@/db";
import { listAdminInquiries, listAdminProjects } from "@/db/admin-projects";
import { education, experiences, mediaAssets, profiles, siteSettings, skills } from "@/db/schema";
import { getInitials, safeUrl } from "@/lib/format";
import { parseProjectFilters } from "@/lib/project-query";
import { ProfileForm, SkillsForms } from "./content-forms";
import { MediaForms } from "./media-forms";
import { SettingsForm } from "./settings-form";
import { EducationForms, ExperienceForms } from "./timeline-forms";

export const dynamic = "force-dynamic";

type AdminTab = "overview" | "projects" | "content" | "inquiries" | "settings";

function resolveActiveTab(params: Record<string, string | string[] | undefined>): AdminTab {
  const rawTab = typeof params.tab === "string" ? params.tab : "";
  if (
    rawTab === "overview" ||
    rawTab === "projects" ||
    rawTab === "content" ||
    rawTab === "inquiries" ||
    rawTab === "settings"
  ) {
    return rawTab;
  }
  if (params.q || params.status || params.page) {
    return "projects";
  }
  return "overview";
}

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await auth();

  if (!session?.user) {
    return (
      <main className="min-h-screen bg-surface flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-surface-container-low border border-outline-variant p-8 sm:p-10 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <BrandMonogram className="w-8 h-8" />
            <div>
              <span className="font-headline font-semibold text-sm text-on-surface block">
                Portfolio CMS
              </span>
              <span className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant">
                Admin Workspace
              </span>
            </div>
          </div>

          <h1 className="text-2xl font-headline font-semibold text-on-surface tracking-tight">
            Đăng nhập quản trị
          </h1>
          <p className="mt-2 text-xs text-on-surface-variant leading-relaxed">
            Chỉ tài khoản Google nằm trong danh sách cấp quyền (<code>ADMIN_EMAILS</code>) mới có
            thể truy cập bảng điều khiển quản trị nội dung.
          </p>

          <form
            className="mt-6"
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/admin" });
            }}
          >
            <button
              type="submit"
              className="w-full h-11 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition-colors"
            >
              <span>Đăng nhập bằng Google</span>
              <IconArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-6 pt-4 border-t border-outline-variant/60">
            <Link
              href="/"
              className="text-xs font-mono text-on-surface-variant hover:text-primary transition-colors"
            >
              ← Quay lại trang Portfolio
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const rawParams = await searchParams;
  const activeTab = resolveActiveTab(rawParams);
  const filters = parseProjectFilters(rawParams);

  const [work, inquiriesData, profile, skillItems, jobItems, studyItems, assetItems, settingsItems] =
    await Promise.all([
      listAdminProjects(filters),
      listAdminInquiries(),
      database().select().from(profiles).limit(1),
      database().select().from(skills).orderBy(asc(skills.displayOrder), asc(skills.name)),
      database().select().from(experiences).orderBy(asc(experiences.displayOrder)),
      database().select().from(education).orderBy(asc(education.startDate)),
      database().select().from(mediaAssets),
      database().select(settingsColumns()).from(siteSettings).limit(2),
    ]);

  const ownerProfile = profile[0];
  const brandName = ownerProfile?.fullName?.trim() || "Portfolio";
  const avatar = safeUrl(ownerProfile?.avatarUrl);
  const initials = getInitials(brandName);

  const navItems: Array<{
    key: AdminTab;
    label: string;
    badge?: number;
    icon: typeof IconGrid;
  }> = [
    { key: "overview", label: "Tổng quan", icon: IconGrid },
    { key: "projects", label: "Dự án CMS", badge: work.total, icon: IconFolder },
    { key: "content", label: "Hồ sơ & Nội dung", icon: IconLayers },
    {
      key: "inquiries",
      label: "Tin nhắn liên hệ",
      badge: inquiriesData.unreadCount || undefined,
      icon: IconInbox,
    },
    { key: "settings", label: "Cấu hình", icon: IconSettings },
  ];

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      {/* Persistent Desktop Left Sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-64 bg-surface-container-low border-r border-outline-variant/60 z-40 flex-col justify-between py-6 px-4">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3 px-2">
            <BrandMonogram className="w-8 h-8 shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="font-headline font-semibold text-sm tracking-tight text-on-surface truncate">
                {brandName}
              </span>
              <span className="text-[10px] font-mono text-on-surface-variant uppercase tracking-wider">
                Admin Workspace
              </span>
            </div>
          </div>

          <nav className="flex flex-col gap-1" aria-label="Điều hướng quản trị">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.key;
              return (
                <Link
                  key={item.key}
                  href={`/admin?tab=${item.key}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded text-sm transition-colors ${
                    isActive
                      ? "bg-primary-container text-on-primary-container font-semibold"
                      : "text-on-surface-variant hover:bg-surface-container-high/50 hover:text-on-surface"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof item.badge === "number" && (
                    <span className="text-[11px] font-mono px-1.5 py-0.5 bg-surface text-on-surface border border-outline-variant/60">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex flex-col gap-3 px-3 py-3 bg-surface border border-outline-variant/60 rounded">
          <div className="flex items-center gap-3">
            <div className="relative shrink-0">
              {avatar ? (
                <Image
                  src={avatar}
                  alt={brandName}
                  width={36}
                  height={36}
                  unoptimized
                  className="w-9 h-9 rounded-full object-cover"
                />
              ) : (
                <div className="w-9 h-9 rounded-full bg-surface-container-high text-xs font-mono font-semibold flex items-center justify-center">
                  {initials}
                </div>
              )}
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-tertiary rounded-full ring-2 ring-surface" />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-xs font-semibold text-on-surface truncate">Quản trị viên</span>
              <span className="text-[11px] text-tertiary truncate">{session.user.email}</span>
            </div>
          </div>

          <Link
            href="/"
            className="flex items-center justify-between text-xs text-on-surface-variant hover:text-primary pt-2 border-t border-outline-variant/50 transition-colors"
          >
            <span>Xem Portfolio công khai</span>
            <IconArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="lg:pl-64 flex flex-col min-h-screen">
        {/* Top Fixed Console Header */}
        <header className="sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant/60">
          <div className="h-16 px-4 sm:px-8 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-xs text-on-surface-variant min-w-0">
              <span className="font-mono uppercase tracking-widest text-[10px] text-primary bg-primary-container px-2 py-0.5 font-semibold shrink-0">
                Console
              </span>
              <span className="hidden sm:inline">/</span>
              <span className="text-on-surface font-semibold truncate">
                {navItems.find(n => n.key === activeTab)?.label ?? "Quản trị"}
              </span>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/"
                className="lg:hidden px-2.5 py-1.5 text-xs bg-surface-container border border-outline-variant text-on-surface"
              >
                Portfolio
              </Link>
              <span className="hidden md:inline-block text-xs font-mono text-on-surface-variant">
                {session.user.email}
              </span>
              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/admin" });
                }}
              >
                <button
                  type="submit"
                  className="px-3 py-1.5 text-xs font-semibold bg-surface-container hover:bg-surface-container-high border border-outline-variant text-on-surface transition-colors"
                >
                  Đăng xuất
                </button>
              </form>
            </div>
          </div>

          {/* Mobile Sticky Horizontal Navigation */}
          <nav
            aria-label="Điều hướng quản trị trên di động"
            className="lg:hidden flex items-center gap-1.5 px-4 pb-3 overflow-x-auto"
          >
            {navItems.map(item => {
              const isActive = activeTab === item.key;
              return (
                <Link
                  key={item.key}
                  href={`/admin?tab=${item.key}`}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3 py-1.5 text-xs whitespace-nowrap rounded transition-colors ${
                    isActive
                      ? "bg-primary-container text-on-primary-container font-semibold"
                      : "bg-surface-container text-on-surface-variant"
                  }`}
                >
                  {item.label}
                  {typeof item.badge === "number" ? ` (${item.badge})` : ""}
                </Link>
              );
            })}
          </nav>
        </header>

        {/* Active Workspace View */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8">
          {activeTab === "overview" && (
            <AdminOverview
              totalProjects={work.total}
              publishedProjects={work.publishedCount}
              skillsCount={skillItems.length}
              experiencesCount={jobItems.length}
              educationCount={studyItems.length}
              mediaCount={assetItems.length}
              recentProjects={work.items}
              inquiries={inquiriesData.items}
              unreadInquiries={inquiriesData.unreadCount}
            />
          )}

          {activeTab === "projects" && (
            <AdminProjectsManager
              items={work.items}
              total={work.total}
              filtered={work.filtered}
              publishedCount={work.publishedCount}
              draftCount={work.draftCount}
              archivedCount={work.archivedCount}
              page={work.page}
              pages={work.pages}
              filters={filters}
              allSkills={skillItems}
              projectSkillIds={work.projectSkillIds}
              mediaItems={assetItems}
            />
          )}

          {activeTab === "content" && (
            <div className="space-y-8">
              <div>
                <div className="flex items-center gap-2 mb-1 font-mono">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Biên tập
                  </span>
                  <span className="text-xs text-on-surface-variant">/</span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    Hồ sơ, Kỹ năng &amp; Tài nguyên
                  </span>
                </div>
                <h1 className="text-2xl lg:text-3xl font-headline font-semibold tracking-tight text-on-surface">
                  Hồ sơ &amp; Nội dung Portfolio
                </h1>
              </div>

              <div className="flex flex-wrap gap-2 text-xs font-mono">
                <a href="#profile" className="px-3 py-1.5 bg-surface-container border border-outline-variant hover:border-primary">
                  Hồ sơ
                </a>
                <a href="#skills" className="px-3 py-1.5 bg-surface-container border border-outline-variant hover:border-primary">
                  Kỹ năng ({skillItems.length})
                </a>
                <a href="#experience" className="px-3 py-1.5 bg-surface-container border border-outline-variant hover:border-primary">
                  Kinh nghiệm ({jobItems.length})
                </a>
                <a href="#education" className="px-3 py-1.5 bg-surface-container border border-outline-variant hover:border-primary">
                  Học vấn ({studyItems.length})
                </a>
                <a href="#media" className="px-3 py-1.5 bg-surface-container border border-outline-variant hover:border-primary">
                  Tài nguyên ({assetItems.length})
                </a>
              </div>

              <div id="profile">
                <ProfileForm profile={ownerProfile} />
              </div>
              <div id="skills">
                <SkillsForms items={skillItems} />
              </div>
              <div id="experience">
                <ExperienceForms items={jobItems} />
              </div>
              <div id="education">
                <EducationForms items={studyItems} />
              </div>
              <div id="media">
                <MediaForms items={assetItems} />
              </div>
            </div>
          )}

          {activeTab === "inquiries" && (
            <AdminInquiriesPanel
              items={inquiriesData.items}
              unreadCount={inquiriesData.unreadCount}
            />
          )}

          {activeTab === "settings" && (
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-1 font-mono">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-primary">
                    Hệ thống
                  </span>
                  <span className="text-xs text-on-surface-variant">/</span>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">
                    SEO &amp; Hiển thị
                  </span>
                </div>
                <h1 className="text-2xl lg:text-3xl font-headline font-semibold tracking-tight text-on-surface">
                  Cấu hình Website
                </h1>
              </div>

              {settingsItems.length > 1 ? (
                <div className="p-4 bg-error-container text-on-error-container border border-error/30 text-sm">
                  Có nhiều cấu hình website; cần xử lý dữ liệu trước khi chỉnh sửa.
                </div>
              ) : (
                <SettingsForm settings={settingsItems[0]} />
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
