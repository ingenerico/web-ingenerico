# SECURITY

## QUÉ HACE

Cabeceras HTTP de seguridad del sitio publicado, límites del servidor de desarrollo y del CI.

## POR QUÉ SE IMPLEMENTÓ ASÍ

La CSP en `meta` no admite `frame-ancestors`, así que sola no evita que otro sitio incruste la página. Cloudflare Pages lee `_headers` desde la raíz de `dist/` y lo aplica a cada respuesta. La `meta` se conserva como mínimo si el hosting cambia.

## CÓMO FUNCIONA

Vite copia `public/_headers` a `dist/`. El hosting envía estas cabeceras en todas las rutas, incluida la 404.

| Cabecera                     | Valor resumido                                          | Protege contra                       |
| ---------------------------- | ------------------------------------------------------- | ------------------------------------ |
| `Content-Security-Policy`    | La de `meta` + `form-action` y `frame-ancestors 'none'` | Scripts ajenos y clickjacking        |
| `Strict-Transport-Security`  | `max-age` de un año, sin subdominios                    | Primera visita por HTTP              |
| `X-Frame-Options`            | `DENY`                                                  | Clickjacking en navegadores antiguos |
| `X-Content-Type-Options`     | `nosniff`                                               | Interpretación errónea de tipos      |
| `Referrer-Policy`            | `strict-origin-when-cross-origin`                       | Fuga de rutas a sitios externos      |
| `Permissions-Policy`         | Cámara, micrófono, ubicación, pago y USB apagados       | Uso indebido de APIs del navegador   |
| `Cross-Origin-Opener-Policy` | `same-origin`                                           | Control de la ventana desde otra     |

## REGLAS DE NEGOCIO

| Regla                  | Detalle                                                                                      |
| ---------------------- | -------------------------------------------------------------------------------------------- |
| CSP                    | Toda directiva de la `meta` existe también en `_headers`; sin `unsafe-*`, `blob:` ni `data:` |
| HSTS en subdominios    | No se activa hasta confirmar que todos los subdominios sirven HTTPS                          |
| Servidor de desarrollo | Solo `localhost`; nunca `--host`, `server.host`, `allowedHosts`, proxy ni túnel              |
| Versión de Vite        | `7.3.8` o superior por CVE-2026-140097 (ejecución remota de código)                          |
| Avisos nuevos          | `pnpm audit` puede tardar en registrarlos; se compara con el aviso oficial                   |
| CI                     | Token de GitHub solo con `contents: read`                                                    |

## SEGURIDAD ESPECÍFICA

Este documento es la referencia. Vale además lo definido en [§8](../AGENTS.md#8-seguridad-solo-frontend).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                       | Rol                                |
| -------------------------- | ---------------------------------- |
| `public/_headers`          | Cabeceras servidas por el hosting  |
| `index.html`               | CSP mínima en `meta`               |
| `.github/workflows/ci.yml` | Permisos del token                 |
| `tests/headers.test.ts`    | Directivas y coherencia con `meta` |

## TESTS

Unitarios con `node:test`. El servidor de `vite preview` no aplica `_headers`; tras publicar se comprueba con `curl -sI https://ingenerico.com/`.

## ENLACES INTERNOS RELACIONADOS

- [§8](../AGENTS.md#8-seguridad-solo-frontend)
- [Gate de CI](./ci.md#reglas-de-negocio)
- [Metadatos](./seo.md#cómo-funciona)
