# ESTADO DE INGENERICO

## MAPA DE FASES

| Fase | Nombre         | Cierre                                                               | Estado  |
| ---- | -------------- | -------------------------------------------------------------------- | ------- |
| 0    | Fundamentos    | Estructura base, tokens, helpers, datos tipados, CI y build en verde | Cerrada |
| 1    | Contenido base | Hero, servicios, proceso, casos, FAQ, CTA y footer en HTML real      | Cerrada |
| 2    | Interactividad | Tabs, ojo, reveal y enlace WhatsApp con limpieza correcta            | Cerrada |
| 3    | Pulido         | SEO, accesibilidad, responsive e imágenes                            | Cerrada |
| 4    | Producción     | Checklist final y publicación estática                               | Cerrada |

## DESPLIEGUES

Se actualiza al terminar cada pase.
| Ambiente                                      | Commit que corre | Última migración                            | Pendiente                                             |
| --------------------------------------------- | ---------------- | ------------------------------------------- | ----------------------------------------------------- |
| Producción (ingenerico.com, Cloudflare Pages) | `4f407eb`        | No aplica: sitio estático sin base de datos | Push de los commits locales que solo tocan `STATE.md` |

## REGLAS DE TAREAS

- Se trabaja una tarea en especifico solamente.
- Cada tarea finalizada se elimina del archivo.
- No se incrementa el mapa de fases en ningún momento.
- La deuda técnica se almacena y se ejecuta solo bajo orden del desarrollador, no por el agente libremente.
- Simpre preguntar con qué tarea seguir
- Si se te olvida el contexto vuelve a leer AGENTS.md y STATE.md
- Toda tarea nueva se registra como deuda técnica, al final de la lista y con el siguiente número, respetando el orden ya establecido.
- De esta sección hacia arriba no se toca la estructura ni el contenido; la única excepción es actualizar los datos de la tabla de despliegues al terminar cada pase.

## DEUDA TÉCNICA

#### 1. BIMI

> - Problema: el dominio no publica un logo verificado para las bandejas de entrada.
> - Impacto: el logo no aparece junto a los correos; no afecta la seguridad.
> - Decisión temporal: se omite mientras el dominio no envíe correo, porque no hay bandeja donde mostrar el logo.
> - Tarea pendiente: si el dominio llega a enviar correo, publicar el registro BIMI con el logo en SVG compatible.

#### 2. Precios

> - Problema: la web promete hosting, dominio y correo incluidos sin plazo ni renovación; "correo" puede leerse como buzón y en la tienda nadie paga Shopify.
> - Impacto: cada cliente nuevo suma un costo anual sin ingreso, de $40.000 a $860.000 por cliente.
> - Decisión temporal: la investigación está en `../negocio/precios-y-margenes.md`, fuera del repo.
> - Tarea pendiente: aplicar los 4 hallazgos de la sección 6 de ese documento en `src/data/site.ts`, servicios y FAQ.
