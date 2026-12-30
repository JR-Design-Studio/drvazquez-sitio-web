/*
 * Writes src/lib/blur-data.json: a tiny blurred copy of every photo and video
 * poster, shown while the real one loads. Run `npm run blur` after adding or
 * replacing files in public/images or public/videos.
 */
import { readdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const files = (
  await Promise.all(
    ["images", "videos"].map(async (dir) =>
      (await readdir(`public/${dir}`, { recursive: true })).map((file) => `/${dir}/${file}`),
    ),
  )
)
  .flat()
  .filter((file) => /\.(jpe?g|png|webp)$/.test(file) && !file.includes("/brand/"))
  .sort();

const blur = {};
for (const file of files) {
  const image = sharp(`public${file}`);
  // Cut-out figures have no rectangle to fill
  if (!(await image.stats()).isOpaque) continue;
  const tiny = await image.resize(16, 16, { fit: "inside" }).webp({ quality: 40 }).toBuffer();
  blur[file] = `data:image/webp;base64,${tiny.toString("base64")}`;
}
await writeFile("src/lib/blur-data.json", `${JSON.stringify(blur, null, 2)}\n`);
console.log(`${Object.keys(blur).length} of ${files.length} files`);
