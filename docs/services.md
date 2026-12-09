# SERVICES

## QUÉ HACE

Índice de servicios con ficha del primer servicio y enlace de diagnóstico. En escritorio son pestañas; en móvil, acordeón.

## POR QUÉ SE IMPLEMENTÓ ASÍ

El contenido estático queda en la plantilla para leerse sin JS. Los tabs reconstruyen el panel desde los datos. En móvil, ver los cuatro títulos seguidos y luego una sola descripción confundía: por eso el panel se abre debajo de su servicio.

## CÓMO FUNCIONA

El índice marca el primer servicio. Al elegir un tab, el panel se reconstruye desde los datos con `createElement` y el enlace se recodifica con el plan elegido. Los listeners se liberan con `AbortController` en `destroy()`.

Con `matchMedia("(width <= 900px)")` el componente cambia de patrón:

| Ancho     | Patrón   | Roles y estado                                | Orden del panel                                                               |
| --------- | -------- | --------------------------------------------- | ----------------------------------------------------------------------------- |
| > 900 px  | Pestañas | `tablist`, `tab`, `tabpanel`, `aria-selected` | Al lado del índice                                                            |
| <= 900 px | Acordeón | Botones con `aria-expanded`, panel `region`   | Debajo del servicio abierto: ficha y luego descripción, sin repetir el nombre |

## REGLAS DE NEGOCIO

| Regla                   | Detalle                                     |
| ----------------------- | ------------------------------------------- |
| Servicio visible sin JS | El primero de la lista                      |
| Precios                 | Opcionales; formato COP con `formatCOP`     |
| Contacto                | Enlace `wa.me` con mensaje del plan elegido |

## SEGURIDAD ESPECÍFICA

Enlace centralizado y validado en tests. Vale lo definido en [§5.1](../AGENTS.md#51-prohibido-sin-excepción).

## ARCHIVOS / SECCIONES / EVENTOS INVOLUCRADOS

| Ruta                       | Rol                                 |
| -------------------------- | ----------------------------------- |
| `src/components/Services/` | Maquetado, estilos y comportamiento |
| `src/data/site.ts`         | Fuente de servicios y planes        |

## TESTS

Estático y dinámico coinciden en formato. Se verifica en Playwright y con unitarios en `tests/site.test.ts`.

## ENLACES INTERNOS RELACIONADOS

- [§7.2](../AGENTS.md#72-patrón-de-componentes-frontend)
- [§10.2](../AGENTS.md#102-flujos-playwright)
