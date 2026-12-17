// main.ts — CLI of ARA 1157 Children's Diary (Diário de Crianças).
//
//   bin/ara1157 demo [--json] [--lang en|pt|es]
//   bin/ara1157 diary exemplo/diario.json [--json] [--lang en|pt|es]
//   bin/ara1157 grafico [file.svg]
//   bin/ara1157 serve [--porta 11570]
//   bin/ara1157 --version

import { readFileSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { analisar, ErroDiario } from "./diario.ts";
import { executarDemo, relatorio } from "./demo.ts";
import type { Idioma } from "./demo.ts";
import { gerarGrafico } from "./grafico.ts";
import { servir, PORTA_PADRAO, VERSAO } from "./servidor.ts";

export { VERSAO };

const AJUDA = `ARA 1157 · Children's Diary ${VERSAO}
A gentle daily diary of a child's evolution and symptoms — local and private.

Daily entries {data, humor 1-5, sono_h, apetite 1-5, sintomas[],
marco?} become mood/sleep/appetite averages, a trend (second half vs
first half), symptom days and most frequent symptoms, and milestones.
It only organises what a caregiver observed: it does not replace a
pediatrician or any health professional, and it never diagnoses.
Persistent or severe symptoms mean seeking care promptly.

Usage:
  ./bin/ara1157 demo                          offline demo (fictional child)
  ./bin/ara1157 demo --json                   the same demo as JSON
  ./bin/ara1157 demo --lang pt                report in Portuguese (en|pt|es)
  ./bin/ara1157 diary exemplo/diario.json     summarise a diary JSON file
  ./bin/ara1157 diary file.json --json        full analysis as JSON
  ./bin/ara1157 grafico                       print assets/grafico.svg
  ./bin/ara1157 grafico out.svg               write the chart to out.svg
  ./bin/ara1157 serve                         diary page at http://127.0.0.1:${PORTA_PADRAO}/
  ./bin/ara1157 --version                     version
  ./bin/ara1157 help                          this help

Input JSON: an array of entries, or {"crianca":"...","registros":[...]}.
Each entry: data (YYYY-MM-DD), humor (1-5), sono_h (0-24),
apetite (1-5), and optionally sintomas (array of strings) and
marco (milestone text). English aliases date/mood/sleep_h/appetite/
symptoms/milestone are also accepted.
`;

function opcao(args: string[], nome: string): string | undefined {
  const i = args.indexOf(nome);
  return i >= 0 ? args[i + 1] : undefined;
}

function idioma(args: string[]): Idioma {
  const lang = opcao(args, "--lang") ?? "en";
  if (lang !== "en" && lang !== "pt" && lang !== "es")
    throw new ErroDiario("--lang must be en, pt or es");
  return lang;
}

export function main(argv: string[]): number {
  const [cmd, ...rest] = argv;
  try {
    if (cmd === "--version" || cmd === "-v" || cmd === "version") {
      console.log(`ara1157 ${VERSAO}`);
    } else if (cmd === undefined || cmd === "help" || cmd === "--help" || cmd === "-h") {
      console.log(AJUDA);
    } else if (cmd === "demo") {
      const demo = executarDemo();
      console.log(rest.includes("--json")
        ? JSON.stringify(demo, null, 2)
        : relatorio(demo, idioma(rest)).trimEnd());
    } else if (cmd === "diary" || cmd === "diario") {
      const file = rest.find((a) => !a.startsWith("--") && a !== opcao(rest, "--lang"));
      if (!file) throw new ErroDiario("usage: ara1157 diary <diario.json> [--json] [--lang en|pt|es]");
      let parsed: unknown;
      try { parsed = JSON.parse(readFileSync(file, "utf-8")); }
      catch (e) { throw new ErroDiario(`could not read JSON from ${file}: ${(e as Error).message}`); }
      const analise = analisar(parsed);
      const lang = idioma(rest);
      const titulo = lang === "pt" ? `diário de ${file}` : lang === "es" ? `diario de ${file}` : `diary from ${file}`;
      console.log(rest.includes("--json")
        ? JSON.stringify(analise, null, 2)
        : relatorio(analise, lang, titulo).trimEnd());
    } else if (cmd === "grafico") {
      const svg = gerarGrafico();
      const file = rest.find((a) => !a.startsWith("--"));
      if (file) { writeFileSync(file, svg); console.log(`wrote ${file}`); }
      else process.stdout.write(svg);
    } else if (cmd === "serve") {
      const porta = Number(opcao(rest, "--porta") ?? opcao(rest, "--port") ?? PORTA_PADRAO);
      if (!Number.isInteger(porta) || porta < 1 || porta > 65535)
        throw new ErroDiario("--porta must be an integer 1..65535");
      servir(porta);
    } else {
      console.error(`unknown command: ${cmd}\n\n${AJUDA}`);
      return 2;
    }
    return 0;
  } catch (e) {
    console.error(`error: ${e instanceof Error ? e.message : String(e)}`);
    return 1;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  process.exitCode = main(process.argv.slice(2));
}
