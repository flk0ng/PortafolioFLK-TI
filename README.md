# FLK-IT — Portafolio

Portafolio estático de FLK-IT. Desarrollo, infraestructura TI y soporte, presentado como una aplicación web.

## Requisitos

- Node.js 20 o superior
- pnpm

## Desarrollo

```bash
pnpm install
pnpm dev
```

## Producción

```bash
pnpm build
pnpm start
```

## Datos

Todo el contenido vive en `data/`. No hay backend, API ni base de datos.

| Archivo | Contenido |
| --- | --- |
| `data/profile.ts` | Nombre, texto, enlaces y URL del sitio |
| `data/projects.ts` | Proyectos y fichas `/proyectos/[slug]` |
| `data/experience.ts` | Línea de tiempo |
| `data/capabilities.ts` | Bloques de capacidades |
| `data/technologies.ts` | Stack por categoría |
| `data/resources.ts` | Recursos externos |

Los valores entre corchetes son placeholders. Reemplázalos por información real:

```text
[DESCRIPCIÓN DEL PROYECTO]
[LINK GITHUB]
[LINK DEMO]
[EMAIL]
[CV]
[FECHA]
```

Enlaces esperados:

- GitHub y LinkedIn: URL `https://...`
- Email: `nombre@dominio.com` o `mailto:...`
- CV: ruta pública, por ejemplo `/cv/flk-it.pdf` (el archivo va en `public/cv/`)
- Captura de un proyecto: `image: "/projects/nombre.png"` en `data/projects.ts`

La URL canónica sale de `NEXT_PUBLIC_SITE_URL`. Si no está definida, el sitio usa `http://localhost:3000`.

## Tema

El acento por defecto es verde. El selector del encabezado permite verde, café o azul. El modo claro/oscuro se guarda en el navegador.
