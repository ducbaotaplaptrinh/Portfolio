import { createLocalImageStore } from "@/lib/local-image-storage";
import { MAX_IMAGE_BYTES, prepareImage } from "@/lib/image-upload";
import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/auth";
import { database } from "@/db";
import { mediaAssets } from "@/db/schema";

export const runtime = "nodejs";
const maxBytes = MAX_IMAGE_BYTES;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  try { if (!origin || !host || new URL(origin).host !== host) return Response.json({error:"Yêu cầu không hợp lệ."},{status:403}); }
  catch { return Response.json({error:"Yêu cầu không hợp lệ."},{status:403}); }
  try { await requireAdmin(); } catch { return Response.json({error:"Vui lòng đăng nhập quản trị."},{status:401}); }
  if (process.env.VERCEL) return Response.json({error:"Upload vào thư mục dự án chỉ khả dụng khi chạy trên máy chủ có ổ đĩa lưu trữ bền vững; Vercel không hỗ trợ cách này."},{status:503});
  const length = Number(request.headers.get("content-length"));
  if (Number.isFinite(length) && length > maxBytes + 65536) return Response.json({error:"Ảnh vượt quá 4 MB."},{status:413});
  let form: FormData;
  try { form = await request.formData(); } catch { return Response.json({error:"Không đọc được tệp tải lên."},{status:400}); }
  const file = form.get("file");
  if (!(file instanceof File) || file.size === 0 || file.size > maxBytes) return Response.json({error:"Chọn ảnh có kích thước từ 1 byte đến 4 MB."},{status:400});
  if (!["image/jpeg","image/png","image/webp"].includes(file.type)) return Response.json({error:"Chỉ hỗ trợ JPEG, PNG và WebP."},{status:400});
  let output: Buffer;
  try {
    output=await prepareImage(new Uint8Array(await file.arrayBuffer()),file.type);
  } catch { return Response.json({error:"Tệp không phải ảnh hợp lệ hoặc ảnh quá lớn."},{status:400}); }
  let saved: {name:string; url:string} | undefined;
  const store = createLocalImageStore();
  try {
    saved=await store.put(output);
    await database().insert(mediaAssets).values({fileName:file.name.slice(0,255),fileUrl:saved.url,mimeType:"image/webp",fileSize:output.length,assetType:"image"});
    revalidatePath("/admin");
    return Response.json({url:saved.url},{status:201});
  } catch {
    if (saved) { try { await store.remove(saved.name); } catch { console.error("Could not clean up uploaded image after database failure"); } }
    return Response.json({error:"Không thể lưu ảnh. Vui lòng kiểm tra quyền ghi thư mục và kết nối database."},{status:500});
  }
}
