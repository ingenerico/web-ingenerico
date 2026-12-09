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

Solo se anota o ejecuta bajo orden del desarrollador. DMARC y BIMI son de configuración en Cloudflare; Precios toca contenido y datos de la web.

| Deuda   | Problema                                                                                                                                 | Impacto                                                                          | Decisión temporal                                                                       | Tarea pendiente                                                                                 |
| ------- | ---------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| DMARC   | La política del dominio está en `p=none`                                                                                                 | Un correo falso con @ingenerico.com no se frena, solo se informa                 | Monitoreo con informes en DMARC Management desde el 2026-12-08                          | Revisar informes; si no hay fuentes ajenas, subir a `p=quarantine` y luego evaluar `p=reject`   |
| BIMI    | El dominio no publica logo verificado para bandejas de entrada                                                                           | El logo no aparece junto a los correos; sin efecto en seguridad                  | Se omite: exige DMARC en `quarantine` o más estricto                                    | Tras cerrar la deuda DMARC, publicar registro BIMI con el logo en SVG compatible                |
| Precios | La web promete hosting, dominio y correo incluidos sin plazo ni renovación; correo puede leerse como buzón; Shopify no tiene responsable | Cada cliente nuevo suma costo anual sin ingreso ($40.000 a $860.000 por cliente) | Investigación hecha el 2026-12-08 en `../negocio/precios-y-margenes.md`, fuera del repo | Aplicar los 4 hallazgos de la sección 6 de ese documento en `src/data/site.ts`, servicios y FAQ |

## PUBLICACIÓN

Última publicación verificada en producción el 2026-12-08: casos reales con miniaturas, hero sin ojo con WhatsApp, sin teléfono ni botón de agendar en barra y pie.

## SIGUIENTE TAREA CONCRETA

Revisión del desarrollador y activación manual de la campaña de Google Ads `c_web_servicios`, creada en pausa el 2026-12-08. No se activa sin su orden.

| Ajuste             | Valor                                                                                                            |
| ------------------ | ---------------------------------------------------------------------------------------------------------------- |
| Tipo y red         | Búsqueda, solo red de Búsqueda de Google                                                                         |
| Puja y presupuesto | Maximizar clics, tope CPC $2.500, $10.000/día                                                                    |
| Ubicación          | Bogotá, Medellín, Cali, Barranquilla y Bucaramanga, solo presencia                                               |
| Horario            | Lunes a viernes 8:00–11:00 y 14:00–17:00, hora Colombia                                                          |
| Palabras clave     | 20 en frase o exacta                                                                                             |
| Negativas          | Lista compartida `neg_competencia_y_no_clientes` (35 términos: competencia, plataformas, gratis, empleo, cursos) |
| Anuncio            | 1 adaptable de búsqueda, 15 títulos y 4 descripciones con precios de la web                                      |

## TAREAS PENDIENTES

Sin pendientes.
