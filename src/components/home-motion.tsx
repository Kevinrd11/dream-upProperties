"use client";

import { useEffect } from "react";

/**
 * Movimiento vinculado al scroll de la portada.
 *
 * Un único componente para las tres secuencias que necesitan progreso continuo
 * —el hero, el parallax de las zonas y la progresión de la guía—, de modo que
 * GSAP se cargue una sola vez y todo viva en el mismo `gsap.context`.
 *
 * El anclaje del hero lo hace `position: sticky` en CSS, no el `pin` de
 * ScrollTrigger: así no se inyectan contenedores en el árbol, el buscador
 * siguiente no queda por debajo de nada y, si esta capa nunca llega a cargar,
 * el hero se comporta como una sección normal. GSAP aquí sólo lee el progreso.
 *
 * Todo lo demás del sitio —las entradas al viewport— sigue en `Reveal` y CSS:
 * no necesita una librería y así las páginas interiores no la descargan.
 */
export function HomeMotion() {
  useEffect(() => {
    const scope = document.getElementById("main");
    const scene = document.querySelector<HTMLElement>(".hero-scene");
    if (!scope || !scene) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let context: { revert: () => void } | undefined;
    let disposed = false;

    const build = async () => {
      if (media.matches || context || disposed) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (disposed || media.matches) return;
      gsap.registerPlugin(ScrollTrigger);

      context = gsap.context(() => {
        /* ------------------------------ hero ------------------------------ */
        const travel = scene.offsetHeight - window.innerHeight;
        const glyphs = scene.querySelector<SVGGElement>('[data-hero="glyphs"]');

        /*
         * La palabra se escala escribiendo el `transform` a mano en vez de
         * dejárselo a GSAP: el grupo vive dentro de un <mask>, que no se
         * renderiza, así que `getBBox()` devuelve una caja vacía y el origen
         * de transformación que GSAP deduce de ella sale desplazado —la
         * palabra crecía hacia la derecha y se salía de la pantalla—. Con el
         * origen escrito en coordenadas del viewBox no hay nada que medir.
         */
        const glyph = { scale: 1.12, shift: 0 };
        const drawGlyphs = () => {
          glyphs?.setAttribute(
            "transform",
            `translate(50 ${12 + glyph.shift}) scale(${glyph.scale}) translate(-50 -12)`,
          );
        };
        drawGlyphs();

        if (travel > 60) {
          const hero = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              trigger: scene,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.55,
              // `will-change` sólo mientras la secuencia está activa.
              onToggle: (self) => scene.classList.toggle("is-live", self.isActive),
            },
          });

          hero
            // 0–30 %: la foto crece, el overlay cede y el texto se retira.
            .to('[data-hero="media"]', { scale: 1.06, duration: 0.3 }, 0)
            .to('[data-hero="scrim"]', { opacity: 0.74, duration: 0.3 }, 0)
            .to('[data-hero="title"]', { yPercent: -13, duration: 0.3 }, 0)
            .to('[data-hero="eyebrow"]', { opacity: 0, y: -18, duration: 0.13 }, 0.02)
            .to('[data-hero="lede"]', { opacity: 0, y: -22, duration: 0.16 }, 0.06)
            .to('[data-hero="actions"]', { opacity: 0, y: -22, duration: 0.16 }, 0.11)
            .to('[data-hero="title"]', { opacity: 0, duration: 0.11 }, 0.19)
            // El nombre y la ubicación aguantan unos instantes más.
            .to('[data-hero="caption"]', { opacity: 0, duration: 0.08 }, 0.27)

            // 30–70 %: la fotografía sigue moviéndose apenas y la palabra entra.
            .to('[data-hero="media"]', { scale: 1.1, duration: 0.4 }, 0.3)
            // El gradiente cede casi del todo: lo que se ve dentro de las
            // letras es fotografía, no fotografía bajo un velo.
            .to('[data-hero="scrim"]', { opacity: 0.24, duration: 0.25 }, 0.3)
            .fromTo('[data-hero="wordmask"]', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.31)
            .to(glyph, { scale: 1, duration: 0.4, onUpdate: drawGlyphs }, 0.3)

            // 70–100 %: se asienta, aparece la frase y cede paso al buscador.
            .to(glyph, { scale: 0.94, shift: -0.9, duration: 0.3, onUpdate: drawGlyphs }, 0.7)
            .fromTo('[data-hero="phrase"]', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.1 }, 0.74)
            // Velo de papel: evita el corte duro contra el fondo claro siguiente.
            .to('[data-hero="veil"]', { opacity: 1, duration: 0.14 }, 0.86);
        }

        /* --------------------------- zonas: parallax --------------------------- */
        gsap.utils.toArray<HTMLElement>(".zone-row__thumb-inner").forEach((image) => {
          gsap.fromTo(
            image,
            { yPercent: -4.5 },
            {
              yPercent: 4.5,
              ease: "none",
              scrollTrigger: {
                trigger: image.closest("li") ?? image,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });

        /* -------------------------- guía: progresión -------------------------- */
        const steps = gsap.utils.toArray<HTMLElement>(".guidance-step");
        if (steps.length) {
          gsap.fromTo(
            ".guidance-steps__rail-fill",
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: "none",
              scrollTrigger: {
                trigger: ".guidance-steps",
                start: "top 74%",
                end: "bottom 68%",
                scrub: 0.4,
              },
            },
          );
          steps.forEach((step) => {
            ScrollTrigger.create({
              trigger: step,
              start: "top 72%",
              onEnter: () => step.classList.add("is-active"),
            });
          });
        }

        // `revert()` deshace lo que escribe GSAP, no un setAttribute nuestro.
        return () => glyphs?.removeAttribute("transform");
      }, scope);
    };

    const onChange = () => {
      if (media.matches) {
        context?.revert();
        context = undefined;
        scene.classList.remove("is-live");
      } else {
        void build();
      }
    };

    void build();
    media.addEventListener("change", onChange);

    return () => {
      disposed = true;
      media.removeEventListener("change", onChange);
      context?.revert();
      scene.classList.remove("is-live");
    };
  }, []);

  return null;
}
