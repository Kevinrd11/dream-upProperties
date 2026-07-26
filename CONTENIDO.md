# Contenido pendiente de DreamUp

El sitio está construido para mostrar **sólo los datos confirmados**. Ningún campo
se rellena con valores inventados: si no hay dato, la sección no se muestra. Por
eso hoy faltan bloques enteros de la ficha de propiedad que ya están implementados
y esperando información.

Este documento es la lista de lo que hace falta para que el sitio se vea completo.

---

## 1. Datos técnicos de las propiedades — **prioridad alta**

Por cada una de las 8 propiedades en `src/lib/content.ts`:

| Campo | Tipo | Qué activa en el sitio |
|---|---|---|
| `area` | m² de construcción | Un dato clave más en la ficha y en la tarjeta del listado |
| `lotArea` | m² de lote | Un dato clave más |
| `yearBuilt` | año | Un dato clave más |
| `parking` | número de espacios | Un dato clave más |
| `amenities` | lista | **La sección "Amenidades" completa**, hoy oculta |
| `neighborhood` | texto es/en | **La sección "La zona"**, hoy oculta |
| `distances` | pares etiqueta/valor | Distancias a playa, aeropuerto, pueblo |

Las claves de amenidad disponibles están en `amenityLabels` (`src/lib/content.ts`):
`pool`, `oceanView`, `garden`, `airConditioning`, `furnished`, `gatedCommunity`,
`parking`, `terrace`, `beachAccess`, `golf`. Se pueden añadir más.

> Hoy los datos clave muestran dormitorios, baños y tipo — lo único verificado.
> Con estos campos pasan a mostrar hasta siete.

## 2. Asesores — **prioridad alta**

Nombre, cargo, idiomas, teléfono directo y **fotografía** de cada asesor. La ficha
de propiedad tiene el espacio del asesor resuelto pero hoy muestra el contacto
genérico de la empresa.

> Es además el insumo que bloquea la fase 2 del rediseño ([`REDISENO.md`](./REDISENO.md)):
> la sección de equipo del inicio es la de mayor retorno de conversión y no se
> puede construir sin caras y nombres reales.

## 2b. Horario de atención

El bloque de contacto directo (teléfono, WhatsApp y correo) ya está publicado en
la página de Contacto y en el cierre del inicio. Le falta el **horario de
atención**, que no se inventó. Es un dato de confianza barato y de efecto directo.

## 2c. Logo oficial

El sitio usa el wordmark tipográfico existente y una paleta monocromática
confirmada por el cliente. `icon.svg` lo generó el desarrollador. Sigue haciendo
falta el logo oficial en formato vectorial y sus reglas de uso; no se añadió
ningún color de acento porque no existe uno verificable dentro del proyecto.

## 3. Confirmación del inventario actual

- ¿Siguen disponibles y a ese precio las 7 propiedades marcadas como disponibles?
- `DUP-SOLD-001` (Residencia · La Abundancia) está marcada como vendida y sólo
  aparece si el visitante activa "incluir vendidas". Confirmar si debe seguir
  publicada como referencia de trabajo.
- Los `sourceUrl` de 7 de las 8 propiedades apuntan a la home del sitio actual,
  no a su ficha. Hacen falta las URLs reales si se quiere conservar la trazabilidad.

## 4. Fotografía — **prioridad alta**

**Todas las imágenes actuales son de 1024px de ancho como máximo.** El diseño se
adaptó para que eso no se note (hero partido, fotos que nunca ocupan el ancho
completo), pero es una limitación real.

Lo ideal, en orden de impacto:

1. Hero de portada: **2400×1600 px** o más.
2. Al menos 5–8 fotos por propiedad. Hoy hay entre 1 y 3, y seis propiedades
   tienen 2 o menos. La galería y el visor están listos para cualquier cantidad.
3. Fotos propias para Nosotros, Invertir y Contacto. Hoy esas tres páginas
   reutilizan fotos del portafolio con un lavado de color de marca, porque las
   tres imágenes originales eran duplicados exactos de las fotos de destino.

Tras añadir fotos nuevas, ejecutar:

```bash
node scripts/generate-blur.mjs
```

## 5. Texto legal

`/es/privacidad` y `/en/privacy` contienen un **borrador operativo** escrito para
describir lo que el sitio realmente hace con los datos. Debe revisarlo un
profesional antes de publicar. El formulario de contacto ya enlaza a esa página
desde la casilla de consentimiento.

## 6. Capa de confianza (aún no implementada)

No se construyó porque no hay contenido con el que llenarla:

- Testimonios de clientes con nombre y, si es posible, foto.
- Credenciales, colegiaturas o afiliaciones.
- Cifras de operación (propiedades vendidas, años de trayectoria, países de origen
  de los compradores).
- Casos de éxito: propiedades vendidas con una nota de contexto.

Para una inmobiliaria es la sección que más pesa en la decisión de compra. Con el
contenido disponible se puede añadir en poco tiempo.

## 7. Inventario

8 propiedades, 6 de ellas en Hacienda Pinilla, se ve delgado como portafolio.
Los filtros de zona, tipo, dormitorios y precio están construidos para un catálogo
mayor y hoy quedan grandes para lo que hay.

---

## Variables de entorno

| Variable | Para qué | Obligatoria |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL pública canónica. En Vercel se deduce sola. | No |
| `LEADS_WEBHOOK_URL` | Destino de los formularios (CRM o automatización). Sin ella, la consulta continúa por WhatsApp pero **no se guarda en ningún lado**. | **Sí, antes de publicar** |

Hay un [`.env.example`](./.env.example) con las dos variables comentadas.

## Tipo de cambio

`CRC_PER_USD` en `src/lib/content.ts` es una tasa de referencia fija que sólo
sirve para ordenar y filtrar por rango cuando se mezclan colones y dólares. No se
muestra como conversión al visitante. Conviene revisarla periódicamente o
sustituirla por una fuente en vivo.
