<p align="center"><img src="assets/demo.gif" alt="ARA 1661 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1661 logo" width="120"></p>

# ARA 1661 — Cuaderno de Farmacología Básica

**Mira una dosis reducirse a la mitad, y otra vez.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1661/actions/workflows/ci.yml/badge.svg)

## Qué hace

Muestra eliminación de primer orden: cuánto queda de una cantidad ficticia tras las vidas medias, la fracción eliminada y el tiempo hasta bajar del 10%.

- **Restante (mg)**
- **Eliminado (%)**
- **Horas hasta bajar del 10%**
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interfaz

![ARA 1661](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Solo biblioteca estándar, cero dependencias. (TypeScript)

```bash
./bin/ara1661 demo
./bin/ara1661 analyze exemplo/input.json
./bin/ara1661 grafico assets/grafico.svg
./bin/ara1661 serve   # http://127.0.0.1:16610
make check
```

## Demo determinista (datos ficticios, 2026-12-18)

```json
{
  "agente": "ara1661",
  "input": {
    "dose_mg": 100,
    "half_life_hours": 6,
    "elapsed_hours": 12
  },
  "metrics": [
    25.0,
    75.0,
    7.9316
  ],
  "score": 75.0,
  "verdict": "high"
}
```

## Entrada de ejemplo

Mira [`exemplo/input.json`](exemplo/input.json) — datos ficticios y fijos, totalmente sin conexión.

| Field | Meaning | Demo value |
|---|---|---|
| `dose_mg` | Cantidad inicial (mg) | 100 |
| `half_life_hours` | Vida media (horas) | 6 |
| `elapsed_hours` | Tiempo transcurrido (horas) | 12 |

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1661","porta":16610}` — verificación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/analyze` | analiza tu entrada JSON |

## Cómo funciona

Restante = dosis x 0,5^(tiempo / vida media); tiempo al 10% = vida media x log2(10) - tiempo.

## Pruebas

```bash
make check
```

Fórmulas del núcleo, diccionarios trilingües de la página (mismas claves EN/PT/ES), los tres README y sus enlaces, gráfico determinista, endpoints health/demo/analyze.

## Privacidad

Funciona solo en `127.0.0.1`, no envía nada a ningún sitio, sin telemetría, sin cuentas. Tus números nunca salen de esta máquina.

## Límites honestos

> Solo aritmética farmacológica educativa, NO es consejo médico: nunca dosifiques, interrumpas ni cambies medicación con esta herramienta.

## Licencia

MIT — mira [LICENSE](LICENSE).
