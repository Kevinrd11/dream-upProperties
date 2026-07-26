import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = "image/png";

/**
 * Las fotos viven en /public: para el lienzo hay que incrustarlas en línea.
 * Todo se normaliza a JPEG porque el renderizador de estas tarjetas no
 * decodifica WebP, y parte del inventario está en ese formato.
 */
async function inlineImage(src: string) {
  try {
    const file = await readFile(path.join(process.cwd(), "public", src.replace(/^\//, "")));
    const jpeg = await sharp(file)
      .resize(1200, 630, { fit: "cover", position: "attention" })
      .jpeg({ quality: 80 })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderOgImage({
  eyebrow,
  title,
  meta,
  image,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  image?: string;
}) {
  const src = image ? await inlineImage(image) : null;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          backgroundColor: "#0d2924",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        {src && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={src} alt="" width={1200} height={630} style={{ position: "absolute", top: 0, left: 0, objectFit: "cover" }} />
        )}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            // Satori no resuelve `inset`: sin ancho y alto explícitos la capa
            // colapsa y el degradado no llega a pintarse.
            width: OG_SIZE.width,
            height: OG_SIZE.height,
            // Satori sólo entiende degradados en `backgroundImage`; con el
            // atajo `background` la capa no se pintaba y el texto quedaba
            // ilegible sobre la foto.
            backgroundImage: src
              ? "linear-gradient(90deg, rgba(13,41,36,0.95) 0%, rgba(13,41,36,0.86) 42%, rgba(13,41,36,0.34) 100%)"
              : "linear-gradient(120deg, #0d2924 0%, #173a33 100%)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: 68,
            width: OG_SIZE.width,
            height: OG_SIZE.height,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
            <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: 2 }}>DREAM</span>
            <span style={{ fontSize: 34, fontWeight: 300, letterSpacing: 2, marginLeft: -10 }}>UP</span>
            <span style={{ fontSize: 15, letterSpacing: 6, opacity: 0.75, marginLeft: 6 }}>PROPERTIES</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column", maxWidth: 860 }}>
            <span style={{ fontSize: 20, letterSpacing: 4, textTransform: "uppercase", color: "#f0c9ad" }}>
              {eyebrow}
            </span>
            <span style={{ fontSize: 62, lineHeight: 1.1, marginTop: 20 }}>{title}</span>
            {meta && <span style={{ fontSize: 30, marginTop: 24, color: "rgba(255,255,255,0.86)" }}>{meta}</span>}
          </div>

          <div style={{ display: "flex", fontSize: 20, color: "rgba(255,255,255,0.7)" }}>
            Costa Rica · dreamupproperties.com
          </div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
