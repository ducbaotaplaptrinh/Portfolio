import type { Metadata } from "next";
import { ContactGatewayForm } from "@/components/contact-gateway-form";
import { FaqAccordion } from "@/components/faq-accordion";
import { IconArrowUpRight, IconCode, IconMail, IconUser } from "@/components/icons";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { hasDatabaseUrl } from "@/db/config";
import { getPublicContent } from "@/db/public";
import { safeUrl } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Liên hệ & Hợp tác",
  description: "Gửi yêu cầu trao đổi công việc, dự án hoặc tư vấn kỹ thuật.",
};

export default async function ContactPage() {
  let data: Awaited<ReturnType<typeof getPublicContent>> | null = null;
  if (hasDatabaseUrl(process.env.DATABASE_URL)) {
    try {
      data = await getPublicContent();
    } catch {
      console.error("Unable to load contact page profile");
    }
  }

  const profile = data?.profile;
  const settings = data?.settings;
  const displayName = profile?.fullName?.trim() || "Portfolio";
  const github = safeUrl(settings?.socialLinks?.github) || safeUrl(profile?.githubUrl);
  const linkedin = safeUrl(settings?.socialLinks?.linkedin) || safeUrl(profile?.linkedinUrl);
  const resume = safeUrl(profile?.resumeUrl);

  return (
    <>
      <SiteHeader
        active="contact"
        brandName={displayName}
        avatarUrl={profile?.avatarUrl}
        showProjects={settings?.sections?.projects !== false}
      />

      <main className="w-full pt-16 bg-surface min-h-[calc(100vh-144px)]">
        {/* Top Accent Strip */}
        <div className="w-full bg-primary h-1" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 lg:py-16">
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-block w-2.5 h-2.5 bg-primary" />
              <span className="text-xs uppercase tracking-widest font-semibold text-primary font-mono">
                Liên hệ &amp; Hợp tác
              </span>
            </div>
            <h1 className="text-3xl lg:text-4xl font-headline font-semibold text-on-surface tracking-tight">
              Trao đổi cơ hội làm việc
            </h1>
            <p className="mt-2 text-sm text-on-surface-variant max-w-2xl">
              Kênh liên hệ trực tiếp cho vị trí kỹ sư phần mềm, phát triển sản phẩm hoặc tư vấn kỹ thuật.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left Column: Availability, Telemetry & Links */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-surface-container-low p-6 border border-outline-variant/60">
                <div className="flex items-start gap-3">
                  <span className="relative flex h-3 w-3 mt-1 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-tertiary opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-tertiary" />
                  </span>
                  <div className="space-y-1">
                    <span className="text-xs uppercase font-semibold text-tertiary tracking-wider font-mono">
                      Trạng thái tiếp nhận
                    </span>
                    <p className="text-sm font-medium text-on-surface leading-snug">
                      Sẵn sàng trao đổi cho các vị trí và dự án phù hợp
                    </p>
                    <p className="text-xs text-on-surface-variant">
                      Tin nhắn được lưu trực tiếp vào hệ thống quản trị CMS.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-surface-container-low p-6 space-y-4 border border-outline-variant/60">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant font-mono">
                  Thông tin liên hệ trực tiếp
                </h2>
                <div className="space-y-3 text-sm">
                  {profile?.email && (
                    <div className="flex items-center justify-between gap-2 py-2 bg-surface px-3 border border-outline-variant/40">
                      <span className="text-xs text-on-surface-variant">Email</span>
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-medium text-primary hover:underline flex items-center gap-1 truncate"
                      >
                        <span className="truncate">{profile.email}</span>
                        <IconArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                      </a>
                    </div>
                  )}
                  <div className="flex items-center justify-between gap-2 py-2 bg-surface px-3 border border-outline-variant/40">
                    <span className="text-xs text-on-surface-variant">Khu vực</span>
                    <span className="font-medium text-on-surface">
                      {profile?.location || "Việt Nam / Remote"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 py-2 bg-surface px-3 border border-outline-variant/40">
                    <span className="text-xs text-on-surface-variant">Hồ sơ</span>
                    <span className="font-medium text-on-surface">{displayName}</span>
                  </div>
                </div>

                {profile?.email && (
                  <div className="pt-2">
                    <a
                      href={`mailto:${profile.email}`}
                      className="w-full bg-primary hover:bg-on-primary-fixed-variant transition-colors text-on-primary text-xs uppercase tracking-wider font-semibold py-3 px-4 flex items-center justify-center gap-2"
                    >
                      <IconMail className="w-4 h-4" />
                      <span>Mở trình gửi Email</span>
                    </a>
                  </div>
                )}
              </div>

              {(github || linkedin || resume) && (
                <div className="bg-surface-container-low p-6 space-y-3 border border-outline-variant/60">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-on-surface-variant font-mono">
                    Mạng lưới &amp; Tài liệu
                  </h2>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {github && (
                      <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 bg-surface border border-outline-variant/40 hover:bg-primary-container hover:text-on-primary-container transition-colors"
                      >
                        <span className="font-medium">GitHub</span>
                        <IconCode className="w-4 h-4" />
                      </a>
                    )}
                    {linkedin && (
                      <a
                        href={linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 bg-surface border border-outline-variant/40 hover:bg-primary-container hover:text-on-primary-container transition-colors"
                      >
                        <span className="font-medium">LinkedIn</span>
                        <IconUser className="w-4 h-4" />
                      </a>
                    )}
                    {resume && (
                      <a
                        href={resume}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between p-2.5 bg-surface border border-outline-variant/40 hover:bg-primary-container hover:text-on-primary-container transition-colors col-span-2"
                      >
                        <span className="font-medium">Hồ sơ năng lực (CV)</span>
                        <IconArrowUpRight className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Full Inquiry Form */}
            <div className="lg:col-span-7 bg-surface-container-low p-6 lg:p-8 border border-outline-variant/60">
              <div className="mb-6 pb-4 border-b border-outline-variant/60">
                <h2 className="text-lg font-headline font-semibold text-on-surface tracking-tight">
                  Gửi đề xuất &amp; Lời nhắn
                </h2>
                <p className="text-xs text-on-surface-variant mt-1">
                  Vui lòng điền thông tin cơ bản và nội dung cần trao đổi.
                </p>
              </div>
              <ContactGatewayForm variant="full" />
            </div>
          </div>

          <FaqAccordion />
        </div>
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

