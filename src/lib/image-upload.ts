import sharp from "sharp";
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
const allowedTypes = new Set(["image/jpeg", "image/png", "image/webp"]);
const allowedFormats = new Map([["jpeg","image/jpeg"], ["png","image/png"], ["webp","image/webp"]]);
export async function prepareImage(bytes: Uint8Array, type: string): Promise<Buffer> {
  if (!bytes.byteLength || bytes.byteLength > MAX_IMAGE_BYTES || !allowedTypes.has(type)) throw new Error("invalid image");
  const image = sharp(bytes, {failOn:"warning",limitInputPixels:40_000_000});
  const metadata = await image.metadata();
  if (!metadata.format || allowedFormats.get(metadata.format) !== type || (metadata.pages && metadata.pages > 1)) throw new Error("invalid image");
  return image.rotate().resize({width:2400,height:2400,fit:"inside",withoutEnlargement:true}).webp({quality:82}).toBuffer();
}
