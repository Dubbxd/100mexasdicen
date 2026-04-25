# Design System — 100 mexas dicen

Identidad visual: **"Teatro de Concurso"**.

Inspirada en el género clásico de game show (marquesinas de teatro, scoreboards
de pinball, cortina de terciopelo, displays LED de los 80–90). **No** copia
nombres, logos, tipografías, paletas ni assets de programas de TV existentes.

Marca oficial: `100 mexas dicen`.

---

## 1. Paleta

| Token Tailwind            | Hex       | Uso                                                |
| ------------------------- | --------- | -------------------------------------------------- |
| `stage.ink`               | `#0B0612` | Fondo base del escenario                           |
| `stage.curtain`           | `#7A1020` | Terciopelo rojo (cortinas, paneles, marcos)        |
| `stage.curtainDark`       | `#3D0810` | Sombra de cortina, fondos profundos                |
| `stage.curtainLight`      | `#A0182A` | Hover sobre cortina                                |
| `stage.gold`              | `#F5C518` | Bordes, marquesinas, acentos                       |
| `stage.goldDark`          | `#8A6A0A` | Sombra dorada, marcos secundarios                  |
| `stage.goldGlow`          | `#FFE070` | Brillo / shimmer                                   |
| `stage.bulb`              | `#FFE680` | Foco de marquesina encendido                       |
| `stage.bulbOff`           | `#3A2C0A` | Foco apagado                                       |
| `stage.board` / `.blue`   | `#0A1A3D` | Tablero central (azul medianoche)                  |
| `stage.boardDeep`         | `#040A1F` | Sombra del tablero                                 |
| `stage.white`             | `#F4ECD8` | Texto crema                                        |
| `stage.digit`             | `#FFD83D` | Dígitos LED del marcador                           |
| `stage.strike`            | `#E11D2E` | X de strike                                        |
| `stage.green`             | `#1FB85A` | Estado correcto / online                           |

## 2. Tipografía (Google Fonts)

| Familia                | Clase             | Uso                                           |
| ---------------------- | ----------------- | --------------------------------------------- |
| `Bungee`               | `.font-display`   | Títulos, headers, respuestas reveladas        |
| `Bungee Inline`        | `.font-marquee`   | Marquee, branding                             |
| `Share Tech Mono`      | `.segment`        | Dígitos LED (marcadores, timer, sala)         |
| `Oswald`               | `font-sans` (def) | UI, botones, texto general                    |
| `Inter`                | `font-body`       | Texto largo / formularios densos              |

## 3. Componentes (`apps/web/components/`)

### Layout
- `layout/PublicStageBackground.tsx` — escenario con cortinas laterales,
  marquesina arriba/abajo y spotlight central.
- `layout/GameShell.tsx` — shell host/player con header de placa dorada y
  fila de focos.
- `layout/MarqueeLights.tsx` — fila o marco de bulbos con `bulb-chase`
  escalonada. Exporta `MarqueeLights` y `MarqueeFrame`.

### Game
- `game/GameBoard.tsx` — header pregunta tipo marquesina + grid de respuestas
  en tablero azul medianoche con marco dorado.
- `game/AnswerTile.tsx` — flip 3D (`.flip-card.is-flipped`).
  Front: plaque de cortina con número dorado y línea punteada.
  Back: plaque azul medianoche con número en placa dorada, texto Bungee y
  puntos en display LED.
- `game/ScoreBoard.tsx` — gabinetes gemelos con `SegmentDigits`.
- `game/TeamPanel.tsx` — panel de equipo con halo dorado cuando está activo.
- `game/StrikeBoard.tsx` — 3 slots; X grande con `stamp-in` y resplandor rojo.
- `game/BuzzerButton.tsx` — botón circular físico, `pulse-gold` al estar
  armado, vibración háptica.
- `game/TimerDisplay.tsx` — círculo dorado con dígitos LED.
- `game/SegmentDigits.tsx` — números con dígito fantasma `888…` detrás.
- `game/FastMoneyBoard.tsx` — display LED + barra shimmer hacia meta.
- `game/PublicDisplayLayout.tsx` — layout 16:9 del display público.

### UI primitives
- `ui/button.tsx` — variantes `primary` (gold), `secondary` (curtain),
  `danger` (red), `ghost`. Tipografía display, bordes dorados.
- `ui/card.tsx` — marco dorado grueso sobre gradiente cortina→negro.
- `ui/input.tsx` — borde dorado, fondo negro, texto dorado, glow al focus.

## 4. Estados visuales

| Estado            | Patrón                                                                        |
| ----------------- | ----------------------------------------------------------------------------- |
| Correcto          | Flip 3D + borde dorado + `shadow-glow`                                        |
| Incorrecto/Strike | X roja con `animate-stamp-in` + drop shadow rojo                              |
| Turno activo      | `TeamPanel` con `border-stage-gold` + `ring-stage-gold/60`                    |
| Robo              | (pendiente) banda dorada `animate-shimmer` cruzando el tablero                |
| Ronda final       | `FastMoneyBoard` + barra shimmer                                              |
| Ganador           | (pendiente) confeti dorado/rojo + `animate-pulse-gold`                        |

## 5. Animaciones (Tailwind keyframes)

| Animación        | Uso                                                                |
| ---------------- | ------------------------------------------------------------------ |
| `bulb-chase`     | Focos de marquesina, recorrido secuencial                          |
| `bulb-flicker`   | Parpadeo realista de focos                                         |
| `stamp-in`       | X de strike entra a escala 2.2 con rotación                        |
| `shake-x`        | Sacudida horizontal en errores                                     |
| `shimmer`        | Barridos dorados (Fast Money, robo)                                |
| `pulse-gold`     | Halo dorado pulsante en buzzer / badges activas                    |
| Flip 3D          | `.flip-card.is-flipped` rota el inner 180° en Y                    |

## 6. Layouts

- **Móvil (player):** `GameShell` `max-w-md` apilado: scoreboard, badge de
  turno, selector de equipo, buzzer gigante, input de respuesta.
- **Desktop/tablet (host):** `GameShell` 3 columnas
  (`360px_1fr_340px`).
- **Display 16:9 (público):** `PublicStageBackground` +
  `PublicDisplayLayout` con cabinas de equipo a los lados, tablero central y
  strikes inferior, enmarcado por marquesinas.

## 7. Accesibilidad

- Texto crema (`#F4ECD8`) sobre cortina (`#7A1020`) → válido para texto display
  grande. Para texto <14px usar `stage.gold` o `stage.white` sobre fondos
  negros.
- Botones `min-h-11` (touch target).
- `aria-hidden` en bulbos y decoración pura.
- Tipografía display sólo para títulos cortos; cuerpo en `Oswald` / `Inter`.

## 8. Restricciones legales

- **No** se usa nombre, logo, eslogan, jingle, tipografía característica ni
  paleta exacta de ningún programa de TV existente.
- Marquesina de focos, cortina de terciopelo y tablero azul son elementos
  genéricos del género, no de un set específico.
- Marca: **100 mexas dicen**.
