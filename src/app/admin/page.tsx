import Link from "next/link";
import { asc } from "drizzle-orm";
import { auth, signIn, signOut } from "@/auth";
import { database } from "@/db";
import { listAdminProjects } from "@/db/admin-projects";
import { education, experiences, mediaAssets, profiles, siteSettings, skills } from "@/db/schema";
import { parseProjectFilters, projectPageUrl } from "@/lib/project-query";
import { createProject, deleteProject, updateProject } from "./actions";
import { ProfileForm, SkillsForms } from "./content-forms";
import { MediaForms } from "./media-forms";
import { SettingsForm } from "./settings-form";
import { EducationForms, ExperienceForms } from "./timeline-forms";

export const dynamic = "force-dynamic";

const STATUS_LABELS: Record<string, string> = {
  published: "Công khai",
  draft: "Bản nháp",
  archived: "Lưu trữ",
};

export default async function Admin({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const session = await auth();

  if (!session?.user) {
    return (
      <main className="status-page-shell">
        <div className="admin-login-card">
          <Link className="mono-label" href="/">
            ← Quay lại Portfolio
          </Link>
          <h1>Quản trị nội dung</h1>
          <p>Chỉ tài khoản Google nằm trong danh sách cấp quyền mới có thể đăng nhập vào hệ thống CMS.</p>
          <form
            action={async () => {
              "use server";
              await signIn("google", { redirectTo: "/admin" });
            }}
          >
            <button className="btn btn-primary" style={{ width: "100%" }}>
              Đăng nhập bằng Google <span className="btn-arrow" aria-hidden="true">→</span>
            </button>
          </form>
        </div>
      </main>
    );
  }

  const filters = parseProjectFilters(await searchParams);
  const [work, profile, skillItems, jobItems, studyItems, assetItems, settingsItems] =
    await Promise.all([
      listAdminProjects(filters),
      database().select().from(profiles).limit(1),
      database().select().from(skills),
      database().select().from(experiences).orderBy(asc(experiences.displayOrder)),
      database().select().from(education).orderBy(asc(education.startDate)),
      database().select().from(mediaAssets),
      database().select().from(siteSettings).limit(2),
    ]);

  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <Link className="admin-back-link" href="/">
          ← Xem trang Portfolio
        </Link>
        <nav className="admin-nav" aria-label="Quản trị">
          <a href="#overview">Tổng quan</a>
          <a href="#profile">Hồ sơ</a>
          <a href="#skills">Kỹ năng</a>
          <a href="#experience">Kinh nghiệm</a>
          <a href="#education">Học vấn</a>
          <a href="#projects">Dự án</a>
          <a href="#media">Tài nguyên</a>
          <a href="#settings">Cấu hình</a>
        </nav>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <div>
            <span className="mono-label">Portfolio CMS</span>
            <h1>Quản trị nội dung</h1>
          </div>
          <div className="admin-user-bar">
            <span className="pill">{session.user.email}</span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/admin" });
              }}
            >
              <button className="btn btn-ghost">Đăng xuất</button>
            </form>
          </div>
        </header>

        <section id="overview" className="admin-card">
          <div className="admin-card-header">
            <h2>Tổng quan</h2>
            <p>Số lượng bản ghi hiện có trong cơ sở dữ liệu.</p>
          </div>
          <dl className="admin-stats-grid">
            <div className="admin-stat-box">
              <dt>Dự án</dt>
              <dd>{work?.total ?? 0}</dd>
            </div>
            <div className="admin-stat-box">
              <dt>Kỹ năng</dt>
              <dd>{skillItems.length}</dd>
            </div>
            <div className="admin-stat-box">
              <dt>Kinh nghiệm</dt>
              <dd>{jobItems.length}</dd>
            </div>
            <div className="admin-stat-box">
              <dt>Học vấn</dt>
              <dd>{studyItems.length}</dd>
            </div>
          </dl>
        </section>

        <div id="profile">
          <ProfileForm profile={profile[0]} />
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

        <section id="projects" className="admin-card">
          <div className="admin-card-header">
            <h2>Dự án</h2>
            <p>Quản lý danh sách dự án, trạng thái hiển thị và nội dung case study.</p>
          </div>

          <form action="/admin#projects" method="get" className="admin-filter-bar">
            <label>
              Tìm theo tên
              <input
                name="q"
                maxLength={100}
                defaultValue={filters.query}
                placeholder="Nhập từ khóa dự án…"
              />
            </label>
            <label>
              Lọc trạng thái
              <select name="status" defaultValue={filters.status}>
                <option value="all">Tất cả</option>
                <option value="draft">Bản nháp</option>
                <option value="published">Công khai</option>
                <option value="archived">Lưu trữ</option>
              </select>
            </label>
            <button className="btn btn-secondary">Tìm dự án</button>
          </form>

          <details className="admin-disclosure" style={{ marginBottom: 20 }}>
            <summary>
              <span>+ Thêm dự án mới</span>
              <span className="mono-label">Mở biểu mẫu</span>
            </summary>
            <div className="admin-disclosure-body">
              <form action={createProject} className="admin-form">
                <label>
                  Tên dự án
                  <input name="title" required maxLength={200} />
                </label>
                <label>
                  Slug
                  <input name="slug" required pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="ten-du-an" />
                </label>
                <label className="full-span">
                  Tóm tắt
                  <textarea name="summary" required maxLength={1000} />
                </label>
                <label>
                  Trạng thái
                  <select name="status">
                    <option value="draft">Bản nháp</option>
                    <option value="published">Công khai</option>
                    <option value="archived">Lưu trữ</option>
                  </select>
                </label>
                <label>
                  Thứ tự
                  <input name="displayOrder" type="number" min="0" defaultValue="0" />
                </label>
                <label className="full-span">
                  Case study
                  <textarea name="content" maxLength={50000} />
                </label>
                <label className="checkbox-label full-span">
                  <input name="featured" type="checkbox" />
                  Đánh dấu là dự án nổi bật
                </label>
                <div className="admin-form-actions">
                  <button className="btn btn-primary">Thêm dự án</button>
                </div>
              </form>
            </div>
          </details>

          <p className="mono-label" style={{ margin: "0 0 12px" }}>
            {work?.filtered ?? 0} dự án phù hợp
          </p>

          <div className="admin-item-list" style={{ marginTop: 0 }}>
            {work?.items.length === 0 && (
              <div className="empty-state">Chưa có dự án nào khớp với bộ lọc hiện tại.</div>
            )}
            {work?.items.map(p => (
              <details className="admin-disclosure" key={p.id}>
                <summary>
                  <span>{p.title}</span>
                  <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                    {p.featured && <span className="pill pill-accent">Nổi bật</span>}
                    <span className="pill">{STATUS_LABELS[p.status] ?? p.status}</span>
                  </span>
                </summary>
                <div className="admin-disclosure-body">
                  <form action={updateProject} className="admin-form">
                    <input type="hidden" name="id" value={p.id} />
                    <label>
                      Tên dự án
                      <input name="title" defaultValue={p.title} required />
                    </label>
                    <label>
                      Slug
                      <input name="slug" defaultValue={p.slug} required />
                    </label>
                    <label className="full-span">
                      Tóm tắt
                      <textarea name="summary" defaultValue={p.summary} required />
                    </label>
                    <label>
                      Trạng thái
                      <select name="status" defaultValue={p.status}>
                        <option value="draft">Bản nháp</option>
                        <option value="published">Công khai</option>
                        <option value="archived">Lưu trữ</option>
                      </select>
                    </label>
                    <label>
                      Thứ tự
                      <input name="displayOrder" type="number" min="0" defaultValue={p.displayOrder} />
                    </label>
                    <label className="full-span">
                      Case study
                      <textarea name="content" defaultValue={p.content ?? ""} />
                    </label>
                    <label className="checkbox-label full-span">
                      <input name="featured" type="checkbox" defaultChecked={p.featured} />
                      Đánh dấu là dự án nổi bật
                    </label>
                    <div className="admin-form-actions">
                      <button className="btn btn-primary">Lưu dự án</button>
                      {p.status === "published" && (
                        <Link className="btn btn-ghost" href={`/projects/${p.slug}`}>
                          Xem trang công khai ↗
                        </Link>
                      )}
                    </div>
                  </form>

                  <form action={deleteProject} className="admin-danger-zone">
                    <input type="hidden" name="id" value={p.id} />
                    <label>
                      <input type="checkbox" name="confirm" value="yes" required />
                      Xác nhận xóa dự án này
                    </label>
                    <button className="btn btn-danger">Xóa dự án</button>
                  </form>
                </div>
              </details>
            ))}
          </div>

          {work && work.pages > 1 && (
            <nav className="admin-pagination" aria-label="Phân trang dự án">
              {work.page > 1 ? (
                <Link className="btn btn-ghost" href={projectPageUrl(filters, work.page - 1)}>
                  ← Trang trước
                </Link>
              ) : (
                <span />
              )}
              <span className="mono-label">
                Trang {work.page} / {work.pages}
              </span>
              {work.page < work.pages ? (
                <Link className="btn btn-ghost" href={projectPageUrl(filters, work.page + 1)}>
                  Trang sau →
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </section>

        <div id="media">
          <MediaForms items={assetItems} />
        </div>

        <div id="settings">
          {settingsItems.length > 1 ? (
            <section className="admin-card">
              <p role="alert" className="admin-status-msg">
                Có nhiều cấu hình website; cần xử lý dữ liệu trước khi chỉnh sửa.
              </p>
            </section>
          ) : (
            <SettingsForm settings={settingsItems[0]} />
          )}
        </div>
      </div>
    </main>
  );
}
