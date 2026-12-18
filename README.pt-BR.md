<p align="center"><img src="assets/demo.gif" alt="ARA 1661 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1661 logo" width="120"></p>

# ARA 1661 — Caderno de Farmacologia Básica

**Veja uma dose cair pela metade, e de novo.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1661/actions/workflows/ci.yml/badge.svg)

## O que faz

Mostra eliminação de primeira ordem: quanto de uma quantidade fictícia resta após as meias-vidas, a fração eliminada e o tempo até cair abaixo de 10%.

- **Restante (mg)**
- **Eliminado (%)**
- **Horas até ficar abaixo de 10%**
- Trilingual interface EN (default) / PT / ES with saved preference
- CLI + local JSON API, deterministic offline demo, chart SVG from the code itself

## Interface

![ARA 1661](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Só biblioteca padrão, zero dependências. (TypeScript)

```bash
./bin/ara1661 demo
./bin/ara1661 analyze exemplo/input.json
./bin/ara1661 grafico assets/grafico.svg
./bin/ara1661 serve   # http://127.0.0.1:16610
make check
```

## Demo determinística (dados fictícios, 2026-12-18)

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

## Entrada de exemplo

Veja [`exemplo/input.json`](exemplo/input.json) — dados fictícios e fixos, totalmente offline.

| Field | Meaning | Demo value |
|---|---|---|
| `dose_mg` | Quantidade inicial (mg) | 100 |
| `half_life_hours` | Meia-vida (horas) | 6 |
| `elapsed_hours` | Tempo decorrido (horas) | 12 |

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1661","porta":16610}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/analyze` | analisa sua entrada JSON |

## Como funciona

Restante = dose x 0,5^(tempo / meia-vida); tempo até 10% = meia-vida x log2(10) - tempo.

## Testes

```bash
make check
```

Fórmulas do núcleo, dicionários trilíngues da página (mesmas chaves EN/PT/ES), os três READMEs e seus links, gráfico determinístico, endpoints health/demo/analyze.

## Privacidade

Roda só em `127.0.0.1`, não envia nada para lugar nenhum, sem telemetria, sem contas. Seus números nunca saem desta máquina.

## Limites honestos

> Apenas aritmética farmacológica educativa, NÃO é orientação médica: nunca dose, interrompa ou mude medicação com base nesta ferramenta.

## Licença

MIT — veja [LICENSE](LICENSE).
