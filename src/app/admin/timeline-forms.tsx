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
      <label>
        Công ty / tổ chức
        <input name="company" required maxLength={200} defaultValue={item?.company ?? ""} />
      </label>
      <label>
        Vị trí
        <input name="position" required maxLength={200} defaultValue={item?.position ?? ""} />
      </label>
      <label>
        Loại công việc
        <input name="employmentType" maxLength={100} defaultValue={item?.employmentType ?? ""} />
      </label>
      <label>
        Địa điểm
        <input name="location" maxLength={200} defaultValue={item?.location ?? ""} />
      </label>
      <label>
        Ngày bắt đầu
        <input name="startDate" type="date" defaultValue={item?.startDate ?? ""} />
      </label>
      <label>
        Ngày kết thúc (để trống nếu đang làm)
        <input name="endDate" type="date" defaultValue={item?.endDate ?? ""} />
      </label>
      <label className="checkbox-label full-span">
        <input name="isCurrent" type="checkbox" defaultChecked={item?.isCurrent ?? false} />
        Đang làm việc tại đây
      </label>
      <label className="full-span">
        Mô tả công việc
        <textarea name="description" maxLength={10000} defaultValue={item?.description ?? ""} />
      </label>
      <label>
        Thứ tự hiển thị
        <input
          name="displayOrder"
          type="number"
          min="0"
          max="100000"
          defaultValue={item?.displayOrder ?? 0}
        />
      </label>
    </>
  );
}

export function ExperienceForms({ items }: { items: Experience[] }) {
  return (
    <section className="admin-card" aria-labelledby="admin-experience-title">
      <div className="admin-card-header">
        <h2 id="admin-experience-title">Kinh nghiệm làm việc</h2>
        <p>Chỉ nhập thông tin thực tế. Nếu đánh dấu đang làm việc, để trống ngày kết thúc.</p>
      </div>

      <details className="admin-disclosure">
        <summary>
          <span>+ Thêm kinh nghiệm mới</span>
          <span className="mono-label">Mở biểu mẫu</span>
        </summary>
        <div className="admin-disclosure-body">
          <form action={saveExperience} className="admin-form">
            <ExperienceFields />
            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary">
                Thêm kinh nghiệm
              </button>
            </div>
          </form>
        </div>
      </details>

      <div className="admin-item-list">
        {items.length === 0 && (
          <div className="empty-state">Chưa có kinh nghiệm nào được nhập.</div>
        )}
        {items.map(item => (
          <details className="admin-disclosure" key={item.id}>
            <summary>
              <span>
                {item.position} — {item.company}
              </span>
              {item.isCurrent && <span className="pill pill-accent">Hiện tại</span>}
            </summary>
            <div className="admin-disclosure-body">
              <form action={saveExperience} className="admin-form">
                <ExperienceFields item={item} />
                <div className="admin-form-actions">
                  <button type="submit" className="btn btn-primary">
                    Lưu kinh nghiệm
                  </button>
                </div>
              </form>
              <form action={deleteExperience} className="admin-danger-zone">
                <input type="hidden" name="id" value={item.id} />
                <span className="mono-label">Xóa mục kinh nghiệm này</span>
                <button type="submit" className="btn btn-danger">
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
      <label className="full-span">
        Trường / cơ sở đào tạo
        <input name="institution" required maxLength={200} defaultValue={item?.institution ?? ""} />
      </label>
      <label>
        Bằng cấp
        <input name="degree" maxLength={200} defaultValue={item?.degree ?? ""} />
      </label>
      <label>
        Chuyên ngành
        <input name="fieldOfStudy" maxLength={200} defaultValue={item?.fieldOfStudy ?? ""} />
      </label>
      <label>
        Ngày bắt đầu
        <input name="startDate" type="date" defaultValue={item?.startDate ?? ""} />
      </label>
      <label>
        Ngày kết thúc (có thể để trống)
        <input name="endDate" type="date" defaultValue={item?.endDate ?? ""} />
      </label>
      <label className="full-span">
        Mô tả
        <textarea name="description" maxLength={10000} defaultValue={item?.description ?? ""} />
      </label>
    </>
  );
}

export function EducationForms({ items }: { items: Education[] }) {
  return (
    <section className="admin-card" aria-labelledby="admin-education-title">
      <div className="admin-card-header">
        <h2 id="admin-education-title">Học vấn</h2>
        <p>Quá trình đào tạo và chứng chỉ chuyên môn.</p>
      </div>

      <details className="admin-disclosure">
        <summary>
          <span>+ Thêm học vấn mới</span>
          <span className="mono-label">Mở biểu mẫu</span>
        </summary>
        <div className="admin-disclosure-body">
          <form action={saveEducation} className="admin-form">
            <EducationFields />
            <div className="admin-form-actions">
              <button type="submit" className="btn btn-primary">
                Thêm học vấn
              </button>
            </div>
          </form>
        </div>
      </details>

      <div className="admin-item-list">
        {items.length === 0 && <div className="empty-state">Chưa có thông tin học vấn.</div>}
        {items.map(item => (
          <details className="admin-disclosure" key={item.id}>
            <summary>
              <span>{item.institution}</span>
              {item.degree && <span className="pill">{item.degree}</span>}
            </summary>
            <div className="admin-disclosure-body">
              <form action={saveEducation} className="admin-form">
                <EducationFields item={item} />
                <div className="admin-form-actions">
                  <button type="submit" className="btn btn-primary">
                    Lưu học vấn
                  </button>
                </div>
              </form>
              <form action={deleteEducation} className="admin-danger-zone">
                <input type="hidden" name="id" value={item.id} />
                <span className="mono-label">Xóa mục học vấn này</span>
                <button type="submit" className="btn btn-danger">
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
