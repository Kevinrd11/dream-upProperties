# DreamUp Properties

Rediseño bilingüe y orientado a conversión para DreamUp Properties.
Next.js 16 · React 19 · sin dependencias de UI externas.

## Revisión local

```bash
npm install
npm run dev
```

Abrir:

- Español: http://localhost:3000/es
- English: http://localhost:3000/en
- Inventario: http://localhost:3000/es/propiedades

> Para revisar rendimiento o las tarjetas Open Graph use `npm run build && npm start`:
> en desarrollo la optimización de imágenes es mucho más lenta y no representa
> el comportamiento real.

## Estructura de rutas

Ambos idiomas se sirven desde un único árbol, `src/app/[locale]`, con las rutas
traducidas resueltas por un mapa central:

- `src/lib/content.ts` → `routeSlugs` es el único lugar donde vive la traducción
  de URLs (`propiedades`/`properties`, `nosotros`/`about`, …).
- `pagePath(locale, kind, slug?)` construye cualquier enlace interno.
- `resolveRoute(locale, segments)` hace el camino inverso y lo usa tanto el
  catch-all como el selector de idioma del header.

Añadir una página nueva = una entrada en `routeSlugs`, una en `pageMeta`
(`src/lib/metadata.ts`) y un caso en `[locale]/[...segments]/page.tsx`.

## Validación

```bash
npm run typecheck
npm run lint
npm run build
npm audit --omit=dev
```

## Imágenes

Todas las fotos viven en `public/images` y se sirven con `next/image` a través del
componente `Photo`, que aplica automáticamente el marcador difuminado. Tras añadir
o reemplazar fotos:

```bash
node scripts/generate-blur.mjs
```

## Variables de entorno

| Variable | Para qué |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL canónica. En Vercel se deduce sola; en local cae a `http://localhost:3000`. |
| `LEADS_WEBHOOK_URL` | Destino de los formularios (CRM o automatización). Sin ella la consulta continúa por WhatsApp pero no se almacena. |

## Pendientes

- **Rediseño**: ver [`REDISENO.md`](./REDISENO.md) — la fase 1 está hecha; las
  fases 2 a 4 (reestructura del inicio, ficha con datos, responsive) esperan los
  insumos del cliente que se listan al final de ese documento.
- **Contenido**: ver [`CONTENIDO.md`](./CONTENIDO.md) — datos técnicos de las
  propiedades, asesores, fotografía en alta y texto legal.
- **CMS**: el contrato está documentado en `src/lib/cms-schema.ts` y los campos de
  `Property` están alineados con él, pero su activación requiere definir proveedor,
  credenciales y flujo editorial.

No existe ningún despliegue de esta versión. La revisión actual se sirve en local.
