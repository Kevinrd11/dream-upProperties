import Image, { type ImageProps } from "next/image";
import { blurFor } from "@/lib/blur";

/**
 * `next/image` con el marcador difuminado ya resuelto. Se usa en lugar de
 * `Image` para no tener que recordar el `blurDataURL` en cada foto.
 *
 * La clase `photo` aplica el grado uniforme (ver `globals.css`): las 22
 * imágenes vienen de fuentes distintas y sin él se leen como un collage. El
 * lightbox lo anula para mostrar la foto original.
 */
export function Photo({ src, alt, className, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  const blurDataURL = blurFor(src);
  const classes = className ? `photo ${className}` : "photo";
  return blurDataURL
    ? <Image src={src} alt={alt} className={classes} placeholder="blur" blurDataURL={blurDataURL} {...props} />
    : <Image src={src} alt={alt} className={classes} {...props} />;
}
