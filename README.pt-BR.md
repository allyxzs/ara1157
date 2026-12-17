# ARA 1157 · Diário de Crianças

[English](README.md) · **Português** · [Español](README.es.md)

![Demo do ARA 1157 Diário de Crianças](assets/demo.gif)

<img src="assets/logo.svg" alt="Logo do ARA 1157" width="96" align="left">

**Uma pílula magenta por dia — um diário local e gentil do humor,
sono, apetite, sintomas e marcos de uma criança, resumido na sua
própria máquina.**

O ARA 1157 registra a evolução de uma criança dia a dia: cada
registro traz data, humor (1–5), horas de sono, apetite (1–5), uma
lista opcional de sintomas e um marco opcional. A partir desses
registros ele calcula médias de humor / sono / apetite, uma tendência
(2ª metade vs 1ª metade), dias com sintomas, os sintomas mais
frequentes, a maior sequência sem sintomas, o melhor dia e o dia mais
difícil, e os marcos do caminho. Tudo roda localmente: sem conta, sem
telemetria, sem rede externa, zero dependências (só a biblioteca
padrão do Node 22+).

<br clear="left">

![Página do diário com as colunas-pílula verticais](assets/print.png)

## O que ele faz

- **Registros diários** — `{data, humor 1–5, sono_h, apetite 1–5,
  sintomas[], marco?}` (aliases em inglês `date/mood/sleep_h/appetite/
  symptoms/milestone` também aceitos), validados e ordenados por
  data; datas duplicadas são rejeitadas.
- **Médias** — humor, horas de sono e apetite no período, com
  mínimo/máximo, melhor dia e dia mais difícil.
- **Tendência** — segunda metade do período vs primeira metade, com
  os deltas de humor / sono / apetite e direção melhorando / estável
  / piorando (a partir do delta de humor).
- **Sintomas** — dias com sintomas (contagem e %), sintomas mais
  frequentes (dias e % do período, sem diferenciar maiúsculas), maior
  sequência sem sintomas e sono médio em dias com sintomas vs dias
  limpos.
- **Marcos** — cada `marco` reunido numa linha do tempo.
- **Próximos passos gentis** — códigos de recomendação não médicos
  (um sintoma de 3+ dias vale mencionar ao pediatra, humor em queda,
  sono médio baixo, celebre os marcos, continue registrando).
- **Página de pílulas trilíngue** — interface completa em inglês
  (padrão), português e espanhol, com seletor EN/PT/ES visível e
  preferência salva em `localStorage`. O herói é uma fileira de
  colunas-pílula verticais, uma por dia: a altura da pílula é o
  humor, um anel marca as horas de sono, um ponto laranja marca dia
  com sintomas e uma estrela marca um marco. Dá para adicionar um
  dia no formulário e o diário se resume na hora.

![Colunas-pílula de humor por dia, geradas pelo agente](assets/grafico.svg)

## Exemplo real (demo determinística)

```console
$ ./bin/ara1157 demo --lang pt
ARA 1157 Diário de Crianças — demo (criança fictícia) (2026-12-17)
Dias: 14 · período 2026-12-04 → 2026-12-17 · Maya (fictional)
Médias: humor 4.07/5 · sono 10.21h · apetite 4.07/5
Tendência (2ª metade vs 1ª): melhorando (humor +1 · sono +0.86h · apetite +1)
Dias com sintomas: 5/14 (35.71%) · maior sequência sem sintomas: 6

Sintomas mais frequentes:
  cough — 3 (21.43%)
  runny nose — 3 (21.43%)
  fever — 1 (7.14%)

Marcos:
  2026-12-05 — rode a bike without training wheels
  2026-12-12 — read a whole picture book alone
  2026-12-17 — tied shoelaces by herself

Melhor dia: 2026-12-15 · Dia mais difícil: 2026-12-08
Próximos passos gentis: um sintoma durou 3+ dias — vale mencionar ao pediatra; celebre os marcos registrados
Nota: este diário só organiza o que um cuidador observou. Não
substitui pediatra nem profissional de saúde; sintomas persistentes
ou graves pedem procurar atendimento sem demora.
```

Os relatórios também falam inglês e espanhol:
`./bin/ara1157 demo --lang en` (ou `--lang es`). Os nomes de sintomas
e marcos são dados de quem registra — na demo fictícia estão em
inglês.

## Como rodar

Requer Node.js 22+ (type stripping nativo de TypeScript). Sem etapa
de instalação, zero dependências.

```console
./bin/ara1157 demo                        # demo offline (criança fictícia)
./bin/ara1157 demo --json                 # a mesma demo em JSON
./bin/ara1157 demo --lang pt              # relatório em português (en|pt|es)
./bin/ara1157 diary exemplo/diario.json   # resume seu JSON de diário
./bin/ara1157 diary arquivo.json --json   # análise completa em JSON
./bin/ara1157 grafico                     # imprime assets/grafico.svg
./bin/ara1157 serve                       # página em http://127.0.0.1:11570/
./bin/ara1157 --version
make test                                 # node --test tests/*.test.ts
make check                                # testes + diff do gráfico + demo + exemplo
```

O JSON de entrada é um array de registros, ou
`{"crianca":"...","registros":[...]}`:

```json
{"crianca": "Maya (fictional)", "registros": [
  {"data": "2026-12-08", "humor": 2, "sono_h": 8.5, "apetite": 2,
   "sintomas": ["cough", "fever"]},
  {"data": "2026-12-12", "humor": 5, "sono_h": 11, "apetite": 5,
   "sintomas": [], "marco": "read a whole picture book alone"}
]}
```

## API (só local, 127.0.0.1:11570)

| Rota | O que retorna |
|---|---|
| `GET /` | a página trilíngue do diário (EN padrão, PT, ES) |
| `GET /api/health` | `{"ok":true,"agente":"ara1157","porta":11570}` |
| `GET /api/demo` | análise completa do diário fictício da demo |
| `POST /api/diary` | análise dos registros enviados (mesmo JSON do CLI) |

## Testes

16 testes com `node --test`: médias/tendência/contagem de sintomas
do núcleo, validação (faixas, datas reais de calendário, datas
duplicadas, formatos), gráfico determinístico, relatórios nos 3
idiomas com a ressalva do pediatra, equivalência de chaves i18n +
seletor + `localStorage` + links dos READMEs, e o servidor HTTP
(contrato de health, demo, POST, 400s, 404).

## Privacidade

Local e privado por desenho: o servidor escuta só em `127.0.0.1`, sem
conta, sem telemetria, sem CDN e sem nenhuma chamada de rede externa.
O diário de uma criança nunca sai da máquina onde foi escrito.

## Limites honestos

- Este diário só organiza o que um cuidador observou e digitou.
  **Não substitui pediatra nem profissional de saúde, e nunca
  diagnostica.** Sintomas persistentes ou graves pedem procurar
  atendimento sem demora — não espere uma linha de tendência.
- Humor e apetite são escalas subjetivas de 1–5; o sono é o que foi
  registrado. Médias e tendências descrevem as anotações, não a
  criança.
- O aviso de "reveja o sono" usa um limiar aproximado de 9 horas de
  média e não conhece a idade da criança; trate como um convite a
  conferir, não como orientação médica.
- A criança da demo ("Maya") e seus 14 dias são fictícios e fixos
  (2026-12-04 → 2026-12-17) para a demo e o gráfico serem
  determinísticos.

## Licença

MIT © 2026 allyxzs. Parte da família ARA (11xx Pessoas, Cuidado &
Bem-Estar).
