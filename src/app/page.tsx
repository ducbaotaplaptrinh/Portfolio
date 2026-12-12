import type { Metadata } from "next";
import { HomeView } from "@/components/home-view";
import { getPublicContent,getPublicSettings } from "@/db/public";
import { hasDatabaseUrl } from "@/db/config";
export const dynamic="force-dynamic";
export async function generateMetadata():Promise<Metadata>{if(!hasDatabaseUrl(process.env.DATABASE_URL))return {};try{const s=await getPublicSettings();return {title:s?.seoTitle||"Portfolio",description:s?.seoDescription||"Portfolio cá nhân"};}catch{return {};}}
export default async function Home(){let data:Awaited<ReturnType<typeof getPublicContent>>|null=null;if(hasDatabaseUrl(process.env.DATABASE_URL)){try{data=await getPublicContent();}catch{console.error("Unable to load public portfolio data");}}return <HomeView data={data}/>;}
