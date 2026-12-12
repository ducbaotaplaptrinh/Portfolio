"use server";
import { requireAdmin } from "@/auth";
import { database } from "@/db";
import { siteSettings } from "@/db/schema";
import { siteContentSchema } from "@/lib/site-content";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
export async function saveInterfaceContent(_previous:{ok:boolean;message:string}, form:FormData) {
 await requireAdmin();
 let raw:unknown;try{raw=JSON.parse(String(form.get("content") ?? ""));}catch{return {ok:false,message:"Nội dung không hợp lệ."};}
 const parsed=siteContentSchema.safeParse(raw);
 if(!parsed.success)return {ok:false,message:parsed.error.issues.map(i=>`${i.path.join(".")}: ${i.message}`).slice(0,3).join("; ")};
 try{const db=database();const rows=await db.select({id:siteSettings.id}).from(siteSettings).limit(2);
 if(rows.length>1)return {ok:false,message:"Có nhiều cấu hình website. Cần xử lý dữ liệu trước khi lưu."};
 if(rows[0])await db.update(siteSettings).set({content:parsed.data}).where(eq(siteSettings.id,rows[0].id));
 else await db.insert(siteSettings).values({id:"00000000-0000-4000-8000-000000000001",content:parsed.data}).onConflictDoUpdate({target:siteSettings.id,set:{content:parsed.data}});
 revalidatePath("/","layout");return {ok:true,message:"Đã lưu nội dung giao diện."};
 }catch{return {ok:false,message:"Không thể lưu. Kiểm tra kết nối và áp dụng migration content trên môi trường phù hợp trước khi thử lại."};}
}
