import { createLocalImageStore } from "@/lib/local-image-storage";
export const runtime = "nodejs";
export async function GET(_request: Request, {params}: {params: Promise<{name:string}>}) {
  const {name} = await params;
  try {
    const data = await createLocalImageStore().read(name);
    return new Response(new Uint8Array(data), {headers:{"Content-Type":"image/webp", "X-Content-Type-Options":"nosniff", "Cache-Control":"public, max-age=3600"}});
  } catch { return new Response("Not found", {status:404}); }
}
