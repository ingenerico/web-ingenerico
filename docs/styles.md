# STYLES

## QUÉ HACE

Tokens visuales, base global y punto de entrada de los estilos de cada componente.

## POR QUÉ SE IMPLEMENTÓ ASÍ

Un solo lugar para color, tipografía y base. Las secciones solo anidan bajo su clase raíz.

## CÓMO FUNCIONA

`tokens.css` importa las fuentes empaquetadas y expone variables. `styles.css` importa los tokens y el CSS de cada componente, y fija la base mobile first.

## REGLAS DE NEGOCIO

| Regla         | Detalle                                                                    |
| ------------- | -------------------------------------------------------------------------- |
| Unidades      | `px` para tamaños; `%`, `fr` y viewport solo donde tengan sentido          |
| Media queries | Sintaxis moderna `@media (width > 768px)`                                  |
| Movimiento    | `prefers-reduced-motion` desactiva el desplazamiento suave                 |
| Contenedor    | `.wrap` solo fija `padding-inline`; el vertical es de cada sección         |
| Numeración    | Ninguna visible en secciones, servicios, pasos ni preguntas; se ve escolar |

## SEGURIDAD ESPECÍFICA

Sin datos ni enlaces aquí. Vale lo definido en [§5.1](../AGENTS.md#51-prohibido-sin-excepción).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                    | Rol                                |
| ----------------------- | ---------------------------------- |
| `src/styles/tokens.css` | Paleta, tipografías y ancho máximo |
| `src/styles/styles.css` | Base global, foco e importaciones  |

## TESTS

Sin tests unitarios para CSS. Se verifica con `pnpm exec biome check .`, revisión visual y Axe en `e2e/accessibility.spec.ts`.

## ENLACES INTERNOS RELACIONADOS

- [§6](../AGENTS.md#6-stack)
- [§7.1](../AGENTS.md#71-general)
- [§11](../AGENTS.md#11-seo-rendimiento-accesibilidad-y-compatibilidad)
