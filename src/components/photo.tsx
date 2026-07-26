import Image, { type ImageProps } from "next/image";
import { blurFor } from "@/lib/blur";

/**
 * `next/image` con el marcador difuminado ya resuelto. Se usa en lugar de
 * `Image` para no tener que recordar el `blurDataURL` en cada foto.
 */
export function Photo({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  const blurDataURL = blurFor(src);
  return blurDataURL
    ? <Image src={src} alt={alt} placeholder="blur" blurDataURL={blurDataURL} {...props} />
    : <Image src={src} alt={alt} {...props} />;
}
