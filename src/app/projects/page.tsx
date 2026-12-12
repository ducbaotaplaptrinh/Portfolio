import { ProjectsArchive } from "@/components/projects-archive";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { DataUnavailable } from "@/components/data-unavailable";
import { getPublicContent } from "@/db/public";
import { readSiteContent } from "@/lib/site-content";
export const dynamic="force-dynamic";
export default async function ProjectsPage(){let data:Awaited<ReturnType<typeof getPublicContent>>|null=null;try{data=await getPublicContent();}catch{console.error("Unable to load projects");}const c=readSiteContent(data?.settings?.content),p=data?.profile;return <><SiteHeader active="projects" brandName={p?.fullName||"Portfolio"} avatarUrl={p?.avatarUrl} showProjects={data?.settings?.sections?.projects !== false && !!data?.work.length}/><main className="pt-16 public-page"><section className="site-section site-container"><h1 className="section-heading">{c.archiveTitle||"Dự án"}</h1>{c.archiveDescription&&<p className="mt-5 max-w-2xl leading-relaxed text-on-surface-variant">{c.archiveDescription}</p>}</section>{!data?<DataUnavailable/>:data.work.length?<ProjectsArchive items={data.work} projectSkillsMap={data.projectSkillsMap}/>:<div className="site-container pb-20"><p className="text-on-surface-variant">Chưa có dự án công khai.</p></div>}</main><SiteFooter brandName={p?.fullName||"Portfolio"} email={p?.email} githubUrl={data?.settings?.socialLinks?.github||p?.githubUrl} linkedinUrl={data?.settings?.socialLinks?.linkedin||p?.linkedinUrl} description={c.footerText}/></>;}
