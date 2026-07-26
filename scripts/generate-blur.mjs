/**
 * Genera miniaturas de 12px en base64 para usarlas como `placeholder="blur"`.
 * Ejecutar tras añadir o reemplazar fotos:  node scripts/generate-blur.mjs
 */
import sharp from "sharp";
import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

const dir = "public/images";
const files = (await readdir(dir)).filter((file) => /\.(jpg|jpeg|png|webp)$/i.test(file)).sort();

const entries = {};
for (const file of files) {
  const buffer = await sharp(path.join(dir, file)).resize(12).webp({ quality: 40 }).toBuffer();
  entries[`/images/${file}`] = `data:image/webp;base64,${buffer.toString("base64")}`;
}

await writeFile(
  "src/lib/blur.ts",
  `/**
 * Miniaturas de 12px en base64. Generado por scripts/generate-blur.mjs — no editar a mano.
 * Sirven de marcador mientras carga cada foto: sin ellas, en una conexión lenta
 * las imágenes aparecen de golpe sobre un bloque gris.
 */
export const blurDataUrls: Record<string, string> = ${JSON.stringify(entries, null, 2)};

/** Devuelve el marcador de una imagen local, o undefined si no se generó. */
export function blurFor(src: string): string | undefined {
  return blurDataUrls[src];
}
`,
);

console.log(`Marcadores generados: ${files.length}`);
