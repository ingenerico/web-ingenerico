# ESTADO DE INGENERICO

## MAPA DE FASES

| Fase | Nombre         | Cierre                                                               | Estado  |
| ---- | -------------- | -------------------------------------------------------------------- | ------- |
| 0    | Fundamentos    | Estructura base, tokens, helpers, datos tipados, CI y build en verde | Cerrada |
| 1    | Contenido base | Hero, servicios, proceso, casos, FAQ, CTA y footer en HTML real      | Cerrada |
| 2    | Interactividad | Tabs, ojo, reveal y enlace WhatsApp con limpieza correcta            | Cerrada |
| 3    | Pulido         | SEO, accesibilidad, responsive e imágenes                            | Cerrada |
| 4    | Producción     | Checklist final y publicación estática                               | Cerrada |

## REGLAS DE TAREAS

- Se trabaja una tarea en especifico solamente.
- Cada tarea finalizada se elimina del archivo.
- No se incrementa el mapa de fases en ningún momento.
- La deuda técnica se almacena y se ejecuta solo bajo orden del desarrollador, no por el agente libremente.
- Simpre preguntar con qué tarea seguir
- Si se te olvida el contexto vuelve a leer AGENTS.md y STATE.md

## DEUDA TÉCNICA

Solo se anota o ejecuta bajo orden del desarrollador. Ambas son de configuración en Cloudflare, no de código.

| Deuda | Problema                                                       | Impacto                                                          | Decisión temporal                                              | Tarea pendiente                                                                               |
| ----- | -------------------------------------------------------------- | ---------------------------------------------------------------- | -------------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| DMARC | La política del dominio está en `p=none`                       | Un correo falso con @ingenerico.com no se frena, solo se informa | Monitoreo con informes en DMARC Management desde el 2026-12-08 | Revisar informes; si no hay fuentes ajenas, subir a `p=quarantine` y luego evaluar `p=reject` |
| BIMI  | El dominio no publica logo verificado para bandejas de entrada | El logo no aparece junto a los correos; sin efecto en seguridad  | Se omite: exige DMARC en `quarantine` o más estricto           | Tras cerrar la deuda DMARC, publicar registro BIMI con el logo en SVG compatible              |

## SIGUIENTE TAREA CONCRETA

Agregar en el hero un segundo botón directo a WhatsApp, junto a "Ver servicios", para el tráfico de anuncios. El enlace se arma con el helper y el número centralizado, igual que el CTA de cierre.

## TAREAS PENDIENTES

Sin pendientes.
