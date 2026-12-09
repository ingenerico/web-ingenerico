# HERO

## QUÉ HACE

Portada con titular, subtítulo de qué se ofrece y para quién, y llamado a ver servicios. La cinta inferior se arma desde datos y duplica sus elementos para el bucle.

## POR QUÉ SE IMPLEMENTÓ ASÍ

El sitio recibe tráfico de anuncios: quien llega debe entender la oferta en la primera pantalla. Se retiró el ojo animado porque generaba desconfianza; el símbolo solo vive en el logo.

## CÓMO FUNCIONA

Texto estático en plantilla, a todo el ancho. `Hero.ts` solo arma la cinta desde `TICKER_ITEMS` y activa el bucle si el sistema permite movimiento.

## REGLAS DE NEGOCIO

| Regla       | Detalle                                         |
| ----------- | ----------------------------------------------- |
| Contenido   | Titular, subtítulo y llamado, legibles sin JS   |
| Ilustración | Ninguna; el ojo no se usa fuera del logo        |
| Movimiento  | La cinta se anima solo si el sistema lo permite |

## SEGURIDAD ESPECÍFICA

Sin datos ni enlaces externos. Vale lo definido en [§5.1](../AGENTS.md#51-prohibido-sin-excepción).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                   | Rol                                   |
| ---------------------- | ------------------------------------- |
| `src/components/Hero/` | Maquetado, estilos y cinta            |
| `src/data/site.ts`     | Elementos de la cinta                 |
| `e2e/hero.spec.ts`     | Contenido sin ojo, cinta y movimiento |

## TESTS

Flujos en Playwright.

## ENLACES INTERNOS RELACIONADOS

- [§7.2](../AGENTS.md#72-patrón-de-componentes-frontend)
- [§10.2](../AGENTS.md#102-flujos-playwright)
