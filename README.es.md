# ARA 1157 · Diario de Niños

[English](README.md) · [Português](README.pt-BR.md) · **Español**

![Demo del ARA 1157 Diario de Niños](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo del ARA 1157" width="96" align="left">

**Una píldora magenta por día — un diario local y amable del ánimo,
sueño, apetito, síntomas e hitos de un niño, resumido en tu propia
máquina.**

El ARA 1157 registra la evolución de un niño día a día: cada registro
trae fecha, ánimo (1–5), horas de sueño, apetito (1–5), una lista
opcional de síntomas y un hito opcional. A partir de esos registros
calcula promedios de ánimo / sueño / apetito, una tendencia (2ª mitad
vs 1ª mitad), días con síntomas, los síntomas más frecuentes, la
mayor racha sin síntomas, el mejor día y el día más difícil, y los
hitos del camino. Todo funciona localmente: sin cuenta, sin
telemetría, sin red externa, cero dependencias (solo la biblioteca
estándar de Node 22+).

<br clear="left">

![Página del diario con las columnas-píldora verticales](assets/print.png)

## Qué hace

- **Registros diarios** — `{data, humor 1–5, sono_h, apetite 1–5,
  sintomas[], marco?}` (alias en inglés `date/mood/sleep_h/appetite/
  symptoms/milestone` también aceptados), validados y ordenados por
  fecha; las fechas duplicadas se rechazan.
- **Promedios** — ánimo, horas de sueño y apetito en el período, con
  mínimo/máximo, mejor día y día más difícil.
- **Tendencia** — segunda mitad del período vs primera mitad, con los
  deltas de ánimo / sueño / apetito y dirección mejorando / estable /
  empeorando (desde el delta de ánimo).
- **Síntomas** — días con síntomas (conteo y %), síntomas más
  frecuentes (días y % del período, sin distinguir mayúsculas), mayor
  racha sin síntomas y sueño promedio en días con síntomas vs días
  limpios.
- **Hitos** — cada `marco` reunido en una línea de tiempo.
- **Próximos pasos amables** — códigos de recomendación no médicos
  (un síntoma de 3+ días vale mencionarlo al pediatra, ánimo en baja,
  sueño promedio bajo, celebra los hitos, sigue registrando).
- **Página de píldoras trilingüe** — interfaz completa en inglés
  (predeterminado), portugués y español, con selector EN/PT/ES
  visible y preferencia guardada en `localStorage`. El héroe es una
  fila de columnas-píldora verticales, una por día: la altura de la
  píldora es el ánimo, un anillo marca las horas de sueño, un punto
  naranja marca un día con síntomas y una estrella marca un hito.
  Puedes agregar un día en el formulario y el diario se resume al
  instante.

![Columnas-píldora de ánimo por día, generadas por el agente](assets/grafico.svg)

## Ejemplo real (demo determinística)

```console
$ ./bin/ara1157 demo --lang es
ARA 1157 Diario de Niños — demo (niña ficticia) (2026-12-17)
Días: 14 · período 2026-12-04 → 2026-12-17 · Maya (fictional)
Promedios: ánimo 4.07/5 · sueño 10.21h · apetito 4.07/5
Tendencia (2ª mitad vs 1ª): mejorando (ánimo +1 · sueño +0.86h · apetito +1)
Días con síntomas: 5/14 (35.71%) · mayor racha sin síntomas: 6

Síntomas más frecuentes:
  cough — 3 (21.43%)
  runny nose — 3 (21.43%)
  fever — 1 (7.14%)

Hitos:
  2026-12-05 — rode a bike without training wheels
  2026-12-12 — read a whole picture book alone
  2026-12-17 — tied shoelaces by herself

Mejor día: 2026-12-15 · Día más difícil: 2026-12-08
Próximos pasos amables: un síntoma duró 3+ días — vale mencionarlo al pediatra; celebra los hitos registrados
Nota: este diario solo organiza lo que un cuidador observó. No
reemplaza al pediatra ni a un profesional de salud; los síntomas
persistentes o graves piden buscar atención sin demora.
```

Los informes también hablan inglés y portugués:
`./bin/ara1157 demo --lang en` (o `--lang pt`). Los nombres de
síntomas e hitos son datos de quien registra — en la demo ficticia
están en inglés.

## Cómo ejecutar

Requiere Node.js 22+ (type stripping nativo de TypeScript). Sin paso
de instalación, cero dependencias.

```console
./bin/ara1157 demo                        # demo sin conexión (niña ficticia)
./bin/ara1157 demo --json                 # la misma demo en JSON
./bin/ara1157 demo --lang es              # informe en español (en|pt|es)
./bin/ara1157 diary ejemplo/diario.json   # resume tu JSON de diario
./bin/ara1157 diary archivo.json --json   # análisis completo en JSON
./bin/ara1157 grafico                     # imprime assets/grafico.svg
./bin/ara1157 serve                       # página en http://127.0.0.1:11570/
./bin/ara1157 --version
make test                                 # node --test tests/*.test.ts
make check                                # pruebas + diff del gráfico + demo + ejemplo
```

El JSON de entrada es un array de registros, o
`{"crianca":"...","registros":[...]}`:

```json
{"crianca": "Maya (fictional)", "registros": [
  {"data": "2026-12-08", "humor": 2, "sono_h": 8.5, "apetite": 2,
   "sintomas": ["cough", "fever"]},
  {"data": "2026-12-12", "humor": 5, "sono_h": 11, "apetite": 5,
   "sintomas": [], "marco": "read a whole picture book alone"}
]}
```

## API (solo local, 127.0.0.1:11570)

| Ruta | Qué devuelve |
|---|---|
| `GET /` | la página trilingüe del diario (EN predeterminado, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1157","porta":11570}` |
| `GET /api/demo` | análisis completo del diario ficticio de la demo |
| `POST /api/diary` | análisis de los registros enviados (mismo JSON que el CLI) |

## Pruebas

16 pruebas con `node --test`: promedios/tendencia/conteo de síntomas
del núcleo, validación (rangos, fechas reales de calendario, fechas
duplicadas, formatos), gráfico determinístico, informes en los 3
idiomas con la salvedad del pediatra, equivalencia de claves i18n +
selector + `localStorage` + enlaces de los README, y el servidor HTTP
(contrato de health, demo, POST, 400s, 404).

## Privacidad

Local y privado por diseño: el servidor escucha solo en `127.0.0.1`,
sin cuenta, sin telemetría, sin CDN y sin ninguna llamada de red
externa. El diario de un niño nunca sale de la máquina donde se
escribió.

## Límites honestos

- Este diario solo organiza lo que un cuidador observó y escribió.
  **No reemplaza al pediatra ni a un profesional de salud, y nunca
  diagnostica.** Los síntomas persistentes o graves piden buscar
  atención sin demora — no esperes una línea de tendencia.
- El ánimo y el apetito son escalas subjetivas de 1–5; el sueño es lo
  que se registró. Los promedios y tendencias describen las notas, no
  al niño.
- El aviso de "revisa el sueño" usa un umbral aproximado de 9 horas
  de promedio y no conoce la edad del niño; trátalo como una
  invitación a revisar, no como orientación médica.
- La niña de la demo ("Maya") y sus 14 días son ficticios y fijos
  (2026-12-04 → 2026-12-17) para que la demo y el gráfico sean
  determinísticos.

## Licencia

MIT © 2026 allyxzs. Parte de la familia ARA (11xx Pessoas, Cuidado &
Bem-Estar).
