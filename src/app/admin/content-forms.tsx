import type { profiles, skills } from "@/db/schema";
import { deleteSkill, saveProfile, saveSkill } from "./content-actions";

type Profile = typeof profiles.$inferSelect;
type Skill = typeof skills.$inferSelect;

export function ProfileForm({ profile }: { profile?: Profile }) {
  return (
    <section className="admin-card">
      <div className="admin-card-header">
        <h2>Hồ sơ</h2>
        <p>Thông tin cá nhân hiển thị ở phần Hero, Giới thiệu và Chân trang.</p>
      </div>
      <form action={saveProfile} className="admin-form">
        {profile && <input type="hidden" name="id" value={profile.id} />}
        <label>
          Họ tên
          <input name="fullName" required maxLength={200} defaultValue={profile?.fullName ?? ""} />
        </label>
        <label>
          Tiêu đề
          <input name="headline" defaultValue={profile?.headline ?? ""} />
        </label>
        <label className="full-span">
          Giới thiệu
          <textarea name="bio" defaultValue={profile?.bio ?? ""} />
        </label>
        <label>
          Địa điểm
          <input name="location" defaultValue={profile?.location ?? ""} />
        </label>
        <label>
          Email
          <input name="email" type="email" defaultValue={profile?.email ?? ""} />
        </label>
        <label>
          URL ảnh đại diện
          <input name="avatarUrl" type="url" defaultValue={profile?.avatarUrl ?? ""} />
        </label>
        <label>
          URL CV
          <input name="resumeUrl" type="url" defaultValue={profile?.resumeUrl ?? ""} />
        </label>
        <label>
          GitHub
          <input name="githubUrl" type="url" defaultValue={profile?.githubUrl ?? ""} />
        </label>
        <label>
          LinkedIn
          <input name="linkedinUrl" type="url" defaultValue={profile?.linkedinUrl ?? ""} />
        </label>
        <div className="admin-form-actions">
          <button className="btn btn-primary">Lưu hồ sơ</button>
        </div>
      </form>
    </section>
  );
}

function SkillFields({ skill }: { skill?: Skill }) {
  return (
    <>
      {skill && <input type="hidden" name="id" value={skill.id} />}
      <label>
        Tên kỹ năng
        <input name="name" required defaultValue={skill?.name ?? ""} />
      </label>
      <label>
        Slug
        <input
          name="slug"
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          defaultValue={skill?.slug ?? ""}
        />
      </label>
      <label>
        Nhóm
        <input name="category" required defaultValue={skill?.category ?? ""} />
      </label>
      <label>
        Thứ tự
        <input name="displayOrder" type="number" min="0" defaultValue={skill?.displayOrder ?? 0} />
      </label>
      <label className="full-span">
        URL biểu tượng
        <input name="iconUrl" type="url" defaultValue={skill?.iconUrl ?? ""} />
      </label>
    </>
  );
}

export function SkillsForms({ items }: { items: Skill[] }) {
  return (
    <section className="admin-card">
      <div className="admin-card-header">
        <h2>Kỹ năng</h2>
        <p>Kỹ năng sẽ tự động gom theo nhóm trên trang Portfolio công khai.</p>
      </div>

      <details className="admin-disclosure">
        <summary>
          <span>+ Thêm kỹ năng mới</span>
          <span className="mono-label">Mở biểu mẫu</span>
        </summary>
        <div className="admin-disclosure-body">
          <form action={saveSkill} className="admin-form">
            <SkillFields />
            <div className="admin-form-actions">
              <button className="btn btn-primary">Thêm kỹ năng</button>
            </div>
          </form>
        </div>
      </details>

      <div className="admin-item-list">
        {items.length === 0 && <div className="empty-state">Chưa có kỹ năng nào được nhập.</div>}
        {items.map(skill => (
          <details className="admin-disclosure" key={skill.id}>
            <summary>
              <span>{skill.name}</span>
              <span className="pill">{skill.category}</span>
            </summary>
            <div className="admin-disclosure-body">
              <form action={saveSkill} className="admin-form">
                <SkillFields skill={skill} />
                <div className="admin-form-actions">
                  <button className="btn btn-primary">Lưu kỹ năng</button>
                </div>
              </form>
              <form action={deleteSkill} className="admin-danger-zone">
                <input type="hidden" name="id" value={skill.id} />
                <span className="mono-label">Xóa kỹ năng khỏi danh sách</span>
                <button className="btn btn-danger">Xóa kỹ năng</button>
              </form>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
