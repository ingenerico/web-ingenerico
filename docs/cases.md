# CASES

## QUÉ HACE

Proyectos reales publicados, con cliente, proyecto y enlace al sitio en vivo.

## POR QUÉ SE IMPLEMENTÓ ASÍ

El sitio se usa como destino de anuncios: solo se muestran trabajos verificables, sin cifras que no se puedan demostrar. La miniatura es un mockup local del sitio en `public/images/cases/`, sin imágenes externas.

## CÓMO FUNCIONA

Maquetado estático en plantilla, incrustado en el build, sin comportamiento. Cada tarjeta enlaza al sitio del cliente en pestaña nueva.

## REGLAS DE NEGOCIO

| Regla     | Detalle                                                                      |
| --------- | ---------------------------------------------------------------------------- |
| Casos     | Solo proyectos reales y publicados                                           |
| Contenido | Cliente y proyecto; cifras solo si son verificables                          |
| Enlace    | Sitio en vivo con `https`, `target="_blank"` y `rel="noopener"`              |
| Dominios  | Lista aprobada en `e2e/cases.spec.ts`; un caso nuevo la actualiza            |
| Miniatura | WebP 960×540, fondo de color de marca, `loading="lazy"` y `alt` descriptivo  |
| Terceros  | Nombres y caras de personas ajenas al cliente se difuminan antes de capturar |

## SEGURIDAD ESPECÍFICA

Los enlaces de clientes viven solo en la plantilla, igual que los del pie, y el flujo valida protocolo, dominio y `rel="noopener"`. Vale lo definido en [§5.1](../AGENTS.md#51-prohibido-sin-excepción).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                    | Rol                                  |
| ----------------------- | ------------------------------------ |
| `src/components/Cases/` | Maquetado, estilos y módulo          |
| `public/images/cases/`  | Miniaturas optimizadas               |
| `e2e/cases.spec.ts`     | Conteo, dominios, enlace y miniatura |

## TESTS

Flujo en Playwright y contraste con Axe en `e2e/accessibility.spec.ts`.

## ENLACES INTERNOS RELACIONADOS

- [§7.2](../AGENTS.md#72-patrón-de-componentes-frontend)
- [§8](../AGENTS.md#8-seguridad-solo-frontend)
