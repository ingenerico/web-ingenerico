# CI

## QUÉ HACE

Puerta de entrada en cada push y pull request. Nada entra a `main` en rojo.

## POR QUÉ SE IMPLEMENTÓ ASÍ

Un solo workflow ordenado evita que el tipado, los tests o el build se salten por descuido.

## CÓMO FUNCIONA

Corre los pasos en este orden y falla al primero en rojo. Las acciones (`actions/checkout@v7`, `pnpm/action-setup@v6`, `actions/setup-node@v7`) corren sobre Node.js 24; una versión que use un Node.js retirado se actualiza.

## REGLAS DE NEGOCIO

| Paso           | Comando                                          |
| -------------- | ------------------------------------------------ |
| Lint y formato | `pnpm exec biome check .`                        |
| Tipado         | `pnpm exec tsc --noEmit`                         |
| Unitarios      | `node --test tests/`                             |
| Build          | `pnpm exec vite build`                           |
| Flujos         | `pnpm exec playwright test --pass-with-no-tests` |
| Dependencias   | `pnpm audit --audit-level critical`              |

## SEGURIDAD ESPECÍFICA

La auditoría falla ante CVE crítico. Sin secretos en el workflow.

El token solo tiene `contents: read`. Biome no revisa `pnpm-lock.yaml` porque lo genera pnpm. Límites de la auditoría en [Seguridad](./security.md#reglas-de-negocio).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                       | Rol                                   |
| -------------------------- | ------------------------------------- |
| `.github/workflows/ci.yml` | Definición del gate                   |
| `playwright.config.ts`     | Flujos contra `e2e/` y servidor local |

## TESTS

El workflow es el test del gate. Los flujos corren contra el `dist/` recién construido.

## ENLACES INTERNOS RELACIONADOS

- [§10.3](../AGENTS.md#103-ci)
- [§13](../AGENTS.md#13-checklist-de-lanzamiento)
- [Seguridad](./security.md#reglas-de-negocio)
