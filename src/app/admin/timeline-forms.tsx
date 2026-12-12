import type { education, experiences } from "@/db/schema";
import {
  deleteEducation,
  deleteExperience,
  saveEducation,
  saveExperience,
} from "./timeline-actions";

type Experience = typeof experiences.$inferSelect;
type Education = typeof education.$inferSelect;

function ExperienceFields({ item }: { item?: Experience }) {
  return (
    <>
      {item && <input type="hidden" name="id" value={item.id} />}
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Công ty / tổ chức *
        <input
          name="company"
          required
          maxLength={200}
          defaultValue={item?.company ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Vị trí *
        <input
          name="position"
          required
          maxLength={200}
          defaultValue={item?.position ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Loại công việc
        <input
          name="employmentType"
          maxLength={100}
          defaultValue={item?.employmentType ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Địa điểm
        <input
          name="location"
          maxLength={200}
          defaultValue={item?.location ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Ngày bắt đầu
        <input
          name="startDate"
          type="date"
          defaultValue={item?.startDate ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Ngày kết thúc (để trống nếu đang làm)
        <input
          name="endDate"
          type="date"
          defaultValue={item?.endDate ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="inline-flex items-center gap-2 text-xs font-medium text-on-surface md:col-span-2 cursor-pointer py-1">
        <input
          name="isCurrent"
          type="checkbox"
          defaultChecked={item?.isCurrent ?? false}
          className="accent-primary w-4 h-4"
        />
        <span>Đang làm việc tại đây</span>
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
        Mô tả công việc
        <textarea
          name="description"
          rows={3}
          maxLength={10000}
          defaultValue={item?.description ?? ""}
          className="carbon-input resize-y"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Thứ tự hiển thị
        <input
          name="displayOrder"
          type="number"
          min="0"
          max="100000"
          defaultValue={item?.displayOrder ?? 0}
          className="carbon-input"
        />
      </label>
    </>
  );
}

export function ExperienceForms({ items }: { items: Experience[] }) {
  return (
    <section
      className="bg-surface-container-low border border-outline-variant/70 p-6"
      aria-labelledby="admin-experience-title"
    >
      <div className="pb-4 mb-6 border-b border-outline-variant/60">
        <h2 id="admin-experience-title" className="text-lg font-headline font-semibold text-on-surface">
          Kinh nghiệm làm việc
        </h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Nếu đánh dấu đang làm việc, vui lòng để trống ngày kết thúc.
        </p>
      </div>

      <details className="carbon-disclosure bg-surface border border-outline-variant mb-4">
        <summary className="px-4 py-3 cursor-pointer flex items-center justify-between text-xs font-semibold text-primary">
          <span>+ Thêm kinh nghiệm mới</span>
          <span className="font-mono text-on-surface-variant">Mở biểu mẫu</span>
        </summary>
        <div className="p-4 border-t border-outline-variant/60">
          <form action={saveExperience} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <ExperienceFields />
            <div className="md:col-span-2">
              <button
                type="submit"
                className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Thêm kinh nghiệm
              </button>
            </div>
          </form>
        </div>
      </details>

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="p-6 bg-surface border border-dashed border-outline-variant text-xs text-on-surface-variant text-center">
            Chưa có kinh nghiệm nào được nhập.
          </p>
        )}
        {items.map(item => (
          <details
            key={item.id}
            className="carbon-disclosure bg-surface border border-outline-variant/70"
          >
            <summary className="px-4 py-3 cursor-pointer flex items-center justify-between gap-2 text-xs font-semibold text-on-surface">
              <span>
                {item.position} — {item.company}
              </span>
              {item.isCurrent && (
                <span className="px-2 py-0.5 bg-tertiary-container text-on-tertiary-container font-mono text-[11px]">
                  Hiện tại
                </span>
              )}
            </summary>
            <div className="p-4 border-t border-outline-variant/60 space-y-4">
              <form action={saveExperience} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <ExperienceFields item={item} />
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Lưu kinh nghiệm
                  </button>
                </div>
              </form>
              <form
                action={deleteExperience}
                className="pt-3 border-t border-outline-variant/50 flex items-center justify-between"
              >
                <input type="hidden" name="id" value={item.id} />
                <span className="text-[11px] font-mono text-on-surface-variant">
                  Xóa mục kinh nghiệm này
                </span>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-error-container text-on-error-container border border-error/30 hover:bg-error hover:text-on-error text-xs font-semibold transition-colors"
                >
                  Xóa kinh nghiệm
                </button>
              </form>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

function EducationFields({ item }: { item?: Education }) {
  return (
    <>
      {item && <input type="hidden" name="id" value={item.id} />}
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
        Trường / cơ sở đào tạo *
        <input
          name="institution"
          required
          maxLength={200}
          defaultValue={item?.institution ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Bằng cấp
        <input
          name="degree"
          maxLength={200}
          defaultValue={item?.degree ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Chuyên ngành
        <input
          name="fieldOfStudy"
          maxLength={200}
          defaultValue={item?.fieldOfStudy ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Ngày bắt đầu
        <input
          name="startDate"
          type="date"
          defaultValue={item?.startDate ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface">
        Ngày kết thúc (có thể để trống)
        <input
          name="endDate"
          type="date"
          defaultValue={item?.endDate ?? ""}
          className="carbon-input"
        />
      </label>
      <label className="flex flex-col gap-1.5 text-xs font-semibold text-on-surface md:col-span-2">
        Mô tả
        <textarea
          name="description"
          rows={3}
          maxLength={10000}
          defaultValue={item?.description ?? ""}
          className="carbon-input resize-y"
        />
      </label>
    </>
  );
}

export function EducationForms({ items }: { items: Education[] }) {
  return (
    <section
      className="bg-surface-container-low border border-outline-variant/70 p-6"
      aria-labelledby="admin-education-title"
    >
      <div className="pb-4 mb-6 border-b border-outline-variant/60">
        <h2 id="admin-education-title" className="text-lg font-headline font-semibold text-on-surface">
          Học vấn
        </h2>
        <p className="text-xs text-on-surface-variant mt-1">
          Quá trình đào tạo đại học, chuyên môn và chứng chỉ.
        </p>
      </div>

      <details className="carbon-disclosure bg-surface border border-outline-variant mb-4">
        <summary className="px-4 py-3 cursor-pointer flex items-center justify-between text-xs font-semibold text-primary">
          <span>+ Thêm học vấn mới</span>
          <span className="font-mono text-on-surface-variant">Mở biểu mẫu</span>
        </summary>
        <div className="p-4 border-t border-outline-variant/60">
          <form action={saveEducation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <EducationFields />
            <div className="md:col-span-2">
              <button
                type="submit"
                className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Thêm học vấn
              </button>
            </div>
          </form>
        </div>
      </details>

      <div className="space-y-2">
        {items.length === 0 && (
          <p className="p-6 bg-surface border border-dashed border-outline-variant text-xs text-on-surface-variant text-center">
            Chưa có thông tin học vấn.
          </p>
        )}
        {items.map(item => (
          <details
            key={item.id}
            className="carbon-disclosure bg-surface border border-outline-variant/70"
          >
            <summary className="px-4 py-3 cursor-pointer flex items-center justify-between gap-2 text-xs font-semibold text-on-surface">
              <span>{item.institution}</span>
              {item.degree && (
                <span className="px-2 py-0.5 bg-surface-container font-mono text-[11px] text-on-surface-variant">
                  {item.degree}
                </span>
              )}
            </summary>
            <div className="p-4 border-t border-outline-variant/60 space-y-4">
              <form action={saveEducation} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <EducationFields item={item} />
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-primary hover:bg-on-primary-fixed-variant text-on-primary text-xs font-semibold uppercase tracking-wider transition-colors"
                  >
                    Lưu học vấn
                  </button>
                </div>
              </form>
              <form
                action={deleteEducation}
                className="pt-3 border-t border-outline-variant/50 flex items-center justify-between"
              >
                <input type="hidden" name="id" value={item.id} />
                <span className="text-[11px] font-mono text-on-surface-variant">
                  Xóa mục học vấn này
                </span>
                <button
                  type="submit"
                  className="px-3 py-1.5 bg-error-container text-on-error-container border border-error/30 hover:bg-error hover:text-on-error text-xs font-semibold transition-colors"
                >
                  Xóa học vấn
                </button>
              </form>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
