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
| Ambiente                                      | Commit que corre | Última migración                            | Pendiente |
| --------------------------------------------- | ---------------- | ------------------------------------------- | --------- |
| Producción (ingenerico.com, Cloudflare Pages) | `1964244`        | No aplica: sitio estático sin base de datos | Ninguno   |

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

1. **Acciones del CI sobre Node.js 20.**
   - Problema: `actions/checkout@v4`, `actions/setup-node@v4` y `pnpm/action-setup@v4` usan Node.js 20, retirado en los runners de GitHub; el CI muestra un aviso.
   - Impacto: hoy solo es un aviso; cuando GitHub deje de forzar Node.js 24 el CI puede fallar.
   - Decisión temporal: se mantienen las `v4`.
   - Tarea pendiente: subir a `actions/checkout@v7`, `actions/setup-node@v7` y `pnpm/action-setup@v6` (compatibles con las entradas actuales) y verificar el CI en verde.
