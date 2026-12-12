import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

/** Store generated filenames only; never construct paths from a user-provided filename. */
export function createLocalImageStore(root = process.cwd()) {
  const directory = path.join(root, "public", "uploads", "projects");
  function filePath(name: string) {
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.webp$/.test(name)) throw new Error("Invalid image name");
    return path.join(directory, name);
  }
  return {
    async put(data: Uint8Array) {
      await mkdir(directory, { recursive: true });
      const name = `${randomUUID()}.webp`;
      await writeFile(filePath(name), data, { flag: "wx" });
      return {name, url: `/api/uploads/projects/${name}`};
    },
    async read(name: string) { return readFile(filePath(name)); },
    async remove(name: string) { await unlink(filePath(name)); },
  };
}
