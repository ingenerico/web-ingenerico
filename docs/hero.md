# HERO

## QUÉ HACE

Portada con titular, subtítulo de qué se ofrece y para quién, y un único botón directo a WhatsApp. La cinta inferior se arma desde datos y duplica sus elementos para el bucle.

## POR QUÉ SE IMPLEMENTÓ ASÍ

El sitio recibe tráfico de anuncios: quien llega debe entender la oferta en la primera pantalla. El titular es corto y bastante más grande que el subtítulo para que no se confundan. Se retiró el ojo animado porque generaba desconfianza; el símbolo solo vive en el logo.

## CÓMO FUNCIONA

Texto estático en plantilla, a todo el ancho. `Hero.ts` solo arma la cinta desde `TICKER_ITEMS` y activa el bucle si el sistema permite movimiento.

## REGLAS DE NEGOCIO

| Regla       | Detalle                                               |
| ----------- | ----------------------------------------------------- |
| Contenido   | Titular, subtítulo y un solo llamado, legibles sin JS |
| Contacto    | Botón principal a `wa.me` con `HERO_WHATSAPP_MESSAGE` |
| Ilustración | Ninguna; el ojo no se usa fuera del logo              |
| Movimiento  | La cinta se anima solo si el sistema lo permite       |
| Botón       | Ancho según su texto, también en móvil                |

## SEGURIDAD ESPECÍFICA

El enlace `wa.me` va codificado en la plantilla para funcionar sin JS; el flujo lo compara con `buildWhatsAppUrl` y el número central. Vale lo definido en [§5.1](../AGENTS.md#51-prohibido-sin-excepción).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                   | Rol                                     |
| ---------------------- | --------------------------------------- |
| `src/components/Hero/` | Maquetado, estilos y cinta              |
| `src/data/site.ts`     | Cinta y mensaje de WhatsApp             |
| `e2e/hero.spec.ts`     | WhatsApp, contenido, cinta y movimiento |

## TESTS

Flujos en Playwright.

## ENLACES INTERNOS RELACIONADOS

- [§7.2](../AGENTS.md#72-patrón-de-componentes-frontend)
- [§10.2](../AGENTS.md#102-flujos-playwright)
