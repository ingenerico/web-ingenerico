# FOOTER

## QUÉ HACE

Pie con identidad y enlace a redes. El contacto vive en los botones de WhatsApp, no en el pie.

## POR QUÉ SE IMPLEMENTÓ ASÍ

Tres columnas en escritorio, una apilada en móvil. Enlaces externos con `rel="noopener"`.

## CÓMO FUNCIONA

Maquetado estático en plantilla, incrustado en el build.

## REGLAS DE NEGOCIO

| Regla    | Detalle                                    |
| -------- | ------------------------------------------ |
| Teléfono | No se publica; el contacto va por WhatsApp |
| Externo  | YouTube abre en pestaña nueva              |

## SEGURIDAD ESPECÍFICA

`rel="noopener"` en el enlace externo. Vale lo definido en [§5.1](../AGENTS.md#51-prohibido-sin-excepción).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                     | Rol                         |
| ------------------------ | --------------------------- |
| `src/components/Footer/` | Maquetado, estilos y módulo |

## TESTS

Estático se verifica en Playwright.

## ENLACES INTERNOS RELACIONADOS

- [§7.2](../AGENTS.md#72-patrón-de-componentes-frontend)
