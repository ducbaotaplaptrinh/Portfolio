import type { profiles, skills } from "@/db/schema";
import { deleteSkill, saveProfile, saveSkill } from "./content-actions";

type Profile = typeof profiles.$inferSelect;
type Skill = typeof skills.$inferSelect;

export function ProfileForm({ profile }: { profile?: Profile }) {
  return (
    <section className="bg-surface-container-low border border-outline-variant/70 p-6">
      <div className="pb-4 mb-6 border-b border-outline-variant/60">
        <h2 className="text-lg font-headline font-semibold text-on-surface">Hồ sơ cá nhân</h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Thông tin hiển thị ở Hero, Giới thiệu và Chân trang công khai.
        </p>
      </div>

      <form action={saveProfile} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {profile && <input type="hidden" name="id" value={profile.id} />}
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          Họ tên *
          <input
            name="fullName"
            required
            maxLength={200}
            defaultValue={profile?.fullName ?? ""}
            className="carbon-input"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          Tiêu đề / Chức danh
          <input
            name="headline"
            defaultValue={profile?.headline ?? ""}
            className="carbon-input"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
          Giới thiệu ngắn
          <textarea
            name="bio"
            rows={4}
            defaultValue={profile?.bio ?? ""}
            className="carbon-input resize-y"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          Địa điểm
          <input
            name="location"
            defaultValue={profile?.location ?? ""}
            className="carbon-input"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          Email công khai
          <input
            name="email"
            type="email"
            defaultValue={profile?.email ?? ""}
            className="carbon-input"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          URL ảnh đại diện
          <input
            name="avatarUrl"
            type="url"
            defaultValue={profile?.avatarUrl ?? ""}
            className="carbon-input font-mono text-xs"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          URL CV
          <input
            name="resumeUrl"
            type="url"
            defaultValue={profile?.resumeUrl ?? ""}
            className="carbon-input font-mono text-xs"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          GitHub
          <input
            name="githubUrl"
            type="url"
            defaultValue={profile?.githubUrl ?? ""}
            className="carbon-input font-mono text-xs"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
          LinkedIn
          <input
            name="linkedinUrl"
            type="url"
            defaultValue={profile?.linkedinUrl ?? ""}
            className="carbon-input font-mono text-xs"
          />
        </label>
        <div className="md:col-span-2 pt-2">
          <button
            type="submit"
            className="px-5 py-2.5 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
          >
            Lưu hồ sơ
          </button>
        </div>
      </form>
    </section>
  );
}

function SkillFields({ skill }: { skill?: Skill }) {
  return (
    <>
      {skill && <input type="hidden" name="id" value={skill.id} />}
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Tên kỹ năng *
        <input name="name" required defaultValue={skill?.name ?? ""} className="carbon-input" />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Slug *
        <input
          name="slug"
          required
          pattern="[a-z0-9]+(-[a-z0-9]+)*"
          defaultValue={skill?.slug ?? ""}
          className="carbon-input font-mono text-xs"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Nhóm *
        <input
          name="category"
          required
          defaultValue={skill?.category ?? ""}
          placeholder="Frontend, Backend, DevOps..."
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Thứ tự
        <input
          name="displayOrder"
          type="number"
          min="0"
          defaultValue={skill?.displayOrder ?? 0}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
        URL biểu tượng
        <input
          name="iconUrl"
          type="url"
          defaultValue={skill?.iconUrl ?? ""}
          className="carbon-input font-mono text-xs"
        />
      </label>
    </>
  );
}

export function SkillsForms({ items }: { items: Skill[] }) {
  return (
    <section className="bg-surface-container-low border border-outline-variant/70 p-6">
      <div className="pb-4 mb-6 border-b border-outline-variant/60">
        <h2 className="text-lg font-headline font-semibold text-on-surface">Kỹ năng chuyên môn</h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Tự động gom theo nhóm trên trang Portfolio và dùng để gắn vào từng dự án.
        </p>
      </div>

      <details className="carbon-disclosure bg-surface border border-outline-variant mb-4">
        <summary className="px-4 py-3 cursor-pointer flex items-center justify-between text-xs font-semibold text-primary">
          <span>+ Thêm kỹ năng mới</span>
          <span className="font-mono text-on-surface-variant">Mở biểu mẫu</span>
        </summary>
        <div className="p-4 border-t border-outline-variant/60">
          <form action={saveSkill} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SkillFields />
            <div className="md:col-span-2">
              <button
                type="submit"
                className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Thêm kỹ năng
              </button>
            </div>
          </form>
        </div>
      </details>

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="p-6 bg-surface border border-dashed border-outline-variant text-xs text-on-surface-variant text-center">
            Chưa có kỹ năng nào được nhập.
          </p>
        )}
        {items.map(skill => (
          <details
            key={skill.id}
            className="carbon-disclosure bg-surface border border-outline-variant/70"
          >
            <summary className="px-4 py-3 cursor-pointer flex items-center justify-between gap-2 text-xs font-semibold text-on-surface">
              <span>{skill.name}</span>
              <span className="px-2 py-0.5 bg-surface-container font-mono text-[11px] text-on-surface-variant">
                {skill.category}
              </span>
            </summary>
            <div className="p-4 border-t border-outline-variant/60 space-y-4">
              <form action={saveSkill} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <SkillFields skill={skill} />
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Lưu kỹ năng
                  </button>
                </div>
              </form>
              <form
                action={deleteSkill}
                className="pt-3 border-t border-outline-variant/50 flex items-center justify-between"
              >
                <input type="hidden" name="id" value={skill.id} />
                <span className="text-[11px] font-mono text-on-surface-variant">
                  Xóa kỹ năng khỏi danh sách
                </span>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-error-container text-on-error-container border border-error/30 hover:bg-error hover:text-on-error text-xs font-semibold transition-colors"
                >
                  Xóa kỹ năng
                </button>
              </form>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
