import { z } from "zod";
const text = (max:number) => z.string().trim().max(max).refine(value => !/[<>]/.test(value), "Chỉ nhập văn bản thuần").default("");
export const contentFields = [
  ["heroIntro","Banner: dòng giới thiệu",160], ["heroTitle","Banner: tiêu đề (trống để dùng tên hồ sơ)",200],
  ["heroDescription","Banner: mô tả (trống để dùng headline hồ sơ)",600], ["heroBackdrop","Banner: chữ nền",24],
  ["heroCtaLabel","Banner: nhãn nút chính",60], ["heroCtaHref","Banner: đích nút chính",2048],
  ["aboutTitle","Giới thiệu: tiêu đề",160], ["aboutDescription","Giới thiệu: mô tả thêm",600],
  ["skillsTitle","Kỹ năng: tiêu đề",160], ["skillsDescription","Kỹ năng: mô tả",600],
  ["experienceTitle","Kinh nghiệm: tiêu đề",160], ["experienceDescription","Kinh nghiệm: mô tả",600], ["educationTitle","Học vấn: tiêu đề",160], ["educationDescription","Học vấn: mô tả",600],
  ["projectsTitle","Dự án nổi bật: tiêu đề",160], ["projectsDescription","Dự án nổi bật: mô tả",600],
  ["projectsCtaLabel","Dự án: nhãn xem tất cả",60],
  ["archiveTitle","Trang dự án: tiêu đề",160], ["archiveDescription","Trang dự án: mô tả",600],
  ["contactTitle","Liên hệ: tiêu đề",160], ["contactDescription","Liên hệ: mô tả",600],
  ["contactCtaLabel","Liên hệ: nhãn nút",60], ["faqTitle","FAQ: tiêu đề",160],
  ["footerText","Footer: dòng giới thiệu",300],
] as const;
const shape = Object.fromEntries(contentFields.map(([key,,max]) => [key,text(max)])) as Record<typeof contentFields[number][0],ReturnType<typeof text>>;
const href = z.string().trim().max(2048).refine(value => {
  if (!value) return true;
  if (/[<>\\\s]/.test(value) || /%(?:2f|5c|00|0a|0d)/i.test(value)) return false;
  if (/^#[a-z][a-z0-9-]*$/i.test(value)) return true;
  if (/^\/(?!\/)/.test(value)) return !/[\\<>\s]/.test(value);
  try { const u=new URL(value); return u.protocol === "https:" || (u.protocol === "mailto:" && z.email().safeParse(u.pathname).success); } catch { return false; }
}, "Dùng đường dẫn nội bộ, HTTPS hoặc mailto hợp lệ").default("");
export const siteContentSchema = z.object({...shape, heroCtaHref:href,
 showSkills:z.boolean().default(true),showExperience:z.boolean().default(true),showEducation:z.boolean().default(true),showContact:z.boolean().default(true),
 faqs:z.array(z.object({question:text(200).refine(v=>!!v,"Nhập câu hỏi"),answer:text(2000).refine(v=>!!v,"Nhập câu trả lời")})).max(12).default([]),
}).strict();
export type SiteContent = z.infer<typeof siteContentSchema>;
export const defaultSiteContent = siteContentSchema.parse({heroBackdrop:"JavaScript"});
export function readSiteContent(value:unknown):SiteContent {
 const parsed=siteContentSchema.partial().safeParse(value ?? {});
 if(!parsed.success || typeof value !== "object" || value === null) return {...defaultSiteContent};
 const present=Object.fromEntries(Object.entries(parsed.data).filter(([key])=>Object.hasOwn(value,key)));
 return {...defaultSiteContent,...present};
}

export function heroLinkVisible(href:string,anchors:readonly string[]):boolean {
 if(!href)return false;
 if(href.startsWith("#"))return anchors.includes(href);
 if(href.startsWith("/#"))return anchors.includes(href.slice(1));
 return true;
}
