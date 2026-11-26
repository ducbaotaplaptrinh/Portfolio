import type { Metadata } from "next";
import Link from "next/link";
import { IconArrowRight, IconArrowUpRight, IconCode, IconTerminal } from "@/components/icons";
import { ProjectsArchive } from "@/components/projects-archive";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hasDatabaseUrl } from "@/db/config";
import { getPublicContent } from "@/db/public";
import { safeUrl } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Dự án & Case Studies",
  description: "Danh sách sản phẩm, dự án kỹ thuật và bài phân tích chi tiết.",
};

export default async function ProjectsPage() {
  let data: Awaited<ReturnType<typeof getPublicContent>> | null = null;
  if (hasDatabaseUrl(process.env.DATABASE_URL)) {
    try {
      data = await getPublicContent();
    } catch {
      console.error("Unable to load projects archive");
    }
  }

  const profile = data?.profile;
  const settings = data?.settings;
  const displayName = profile?.fullName?.trim() || "Portfolio";
  const github = safeUrl(settings?.socialLinks?.github) || safeUrl(profile?.githubUrl);
  const linkedin = safeUrl(settings?.socialLinks?.linkedin) || safeUrl(profile?.linkedinUrl);
  const work = data?.work ?? [];
  const featuredCount = work.filter(p => p.featured).length;

  return (
    <>
      <SiteHeader
        active="projects"
        brandName={displayName}
        avatarUrl={profile?.avatarUrl}
        showProjects={settings?.sections?.projects !== false}
      />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-144px)]">
        {/* Top Technical Header Strip */}
        <section className="w-full bg-surface-container-low px-4 sm:px-6 lg:px-12 py-10 border-b border-outline-variant/60">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-flex items-center px-2 py-0.5 text-xs font-semibold bg-primary text-on-primary font-mono">
                  ARCHIVE
                </span>
                <span className="text-xs uppercase tracking-widest text-on-surface-variant font-mono">
                  Kho lưu trữ sản phẩm công khai
                </span>
              </div>
              <h1 className="font-headline text-3xl sm:text-4xl font-semibold tracking-tight text-on-surface">
                {work.length} Dự án đã công khai
              </h1>
              <p className="mt-2 text-sm sm:text-base text-on-surface-variant font-normal leading-relaxed">
                Tổng hợp các sản phẩm phần mềm, giao diện hệ thống và bài phân tích Case Study thực tế.
              </p>
            </div>

            <div className="flex items-center gap-6 bg-surface p-4 shadow-sm border border-outline-variant/60 shrink-0">
              <div className="flex flex-col">
                <span className="text-[11px] font-mono text-on-surface-variant">CÔNG KHAI</span>
                <span className="text-xl font-semibold text-on-surface">{work.length}</span>
              </div>
              <div className="w-px h-8 bg-outline-variant" />
              <div className="flex flex-col">
                <span className="text-[11px] font-mono text-on-surface-variant">NỔI BẬT</span>
                <span className="text-xl font-semibold text-primary">{featuredCount}</span>
              </div>
              <div className="w-px h-8 bg-outline-variant" />
              <div className="flex flex-col">
                <span className="text-[11px] font-mono text-on-surface-variant">KỸ NĂNG</span>
                <span className="text-xl font-semibold text-tertiary">
                  {data?.abilities.length ?? 0}
                </span>
              </div>
            </div>
          </div>
        </section>

        {!data && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 pt-6">
            <div
              role="status"
              className="p-4 bg-error-container text-on-error-container border border-error/25 text-xs font-medium"
            >
              Không thể tải danh sách dự án lúc này. Vui lòng thử lại sau.
            </div>
          </div>
        )}

        <ProjectsArchive items={work} projectSkillsMap={data?.projectSkillsMap ?? {}} />

        {/* Engineering Delivery Standards */}
        <section className="w-full bg-surface-container-low px-4 sm:px-6 lg:px-12 py-14 border-t border-outline-variant/60 mt-8">
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <span className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
                TIÊU CHUẨN TRIỂN KHAI
              </span>
              <h2 className="font-headline text-2xl font-semibold text-on-surface mt-1">
                Nguyên tắc xây dựng sản phẩm
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-surface p-6 shadow-sm border border-outline-variant/60">
                <div className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary mb-4 text-xs font-mono font-bold">
                  01
                </div>
                <h3 className="font-headline font-semibold text-base text-on-surface mb-2 flex items-center gap-2">
                  <span>Kiến trúc rõ ràng</span>
                  <IconTerminal className="w-4 h-4 text-primary" />
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Tách biệt rành mạch lớp dữ liệu, kiểm chứng đầu vào và giao diện người dùng để dễ bảo
                  trì và mở rộng lâu dài.
                </p>
              </div>

              <div className="bg-surface p-6 shadow-sm border border-outline-variant/60">
                <div className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary mb-4 text-xs font-mono font-bold">
                  02
                </div>
                <h3 className="font-headline font-semibold text-base text-on-surface mb-2 flex items-center gap-2">
                  <span>An toàn dữ liệu</span>
                  <IconCode className="w-4 h-4 text-primary" />
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Kiểm tra xác thực trên máy chủ, chuẩn hóa schema bằng Zod và không đánh đổi quyền
                  riêng tư người dùng.
                </p>
              </div>

              <div className="bg-surface p-6 shadow-sm border border-outline-variant/60">
                <div className="w-8 h-8 flex items-center justify-center bg-primary text-on-primary mb-4 text-xs font-mono font-bold">
                  03
                </div>
                <h3 className="font-headline font-semibold text-base text-on-surface mb-2 flex items-center gap-2">
                  <span>Trải nghiệm thực dụng</span>
                  <IconArrowUpRight className="w-4 h-4 text-primary" />
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  Ưu tiên độ tương phản rõ nét, phản hồi trạng thái trung thực và tương thích mượt trên
                  cả Desktop lẫn Mobile.
                </p>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-primary hover:underline"
              >
                <span>TRAO ĐỔI VỀ DỰ ÁN MỚI</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter
        brandName={displayName}
        email={profile?.email}
        githubUrl={github}
        linkedinUrl={linkedin}
      />
    </>
  );
}
