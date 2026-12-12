import { test } from "node:test";
import assert from "node:assert/strict";
import sharp from "sharp";
import { MAX_IMAGE_BYTES, prepareImage } from "../src/lib/image-upload";
test("valid images are decoded and converted to webp", async () => {
  const png=await sharp({create:{width:4,height:4,channels:3,background:"#ffffff"}}).png().toBuffer();
  const result=await prepareImage(png,"image/png");
  assert.equal((await sharp(result).metadata()).format,"webp");
});
test("invalid, oversized, and mismatched image files are rejected", async () => {
  await assert.rejects(prepareImage(Buffer.from("not an image"),"image/png"));
  await assert.rejects(prepareImage(Buffer.alloc(MAX_IMAGE_BYTES+1),"image/png"));
  const png=await sharp({create:{width:1,height:1,channels:3,background:"#ffffff"}}).png().toBuffer();
  await assert.rejects(prepareImage(png,"image/jpeg"));
});
