import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createLocalImageStore } from "../src/lib/local-image-storage";
test("uploaded image is stored, read and cleaned up within the project directory", async () => {
  const root=await mkdtemp(path.join(tmpdir(),"portfolio-images-"));
  try {const store=createLocalImageStore(root);const saved=await store.put(Buffer.from("test"));assert.match(saved.url,/^\/api\/uploads\/projects\/[0-9a-f-]+\.webp$/);assert.equal((await store.read(saved.name)).toString(),"test");await store.remove(saved.name);await assert.rejects(store.read(saved.name));await assert.rejects(store.read("../secret.webp"));} finally {await rm(root,{recursive:true,force:true});}
});
