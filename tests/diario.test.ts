import { test } from "node:test";
import assert from "node:assert/strict";
import { analisar, ErroDiario } from "../src/diario.ts";
import { executarDemo, relatorio, REGISTROS_DEMO } from "../src/demo.ts";
import { gerarGrafico } from "../src/grafico.ts";

test("demo: averages, symptom days, milestones, trend", () => {
  const a = executarDemo();
  assert.equal(a.resumo.dias, 14);
  assert.equal(a.resumo.inicio, "2026-12-04");
  assert.equal(a.resumo.fim, "2026-12-17");
  assert.equal(a.resumo.mediaHumor, 4.07);
  assert.equal(a.resumo.mediaSonoH, 10.21);
  assert.equal(a.resumo.mediaApetite, 4.07);
  assert.equal(a.resumo.diasComSintomas, 5);
  assert.equal(a.resumo.pctDiasComSintomas, 35.71);
  assert.equal(a.resumo.maiorSequenciaSemSintomas, 6);
  assert.equal(a.resumo.melhorDia, "2026-12-15");
  assert.equal(a.resumo.piorDia, "2026-12-08");
  assert.equal(a.tendencia.direcao, "improving");
  assert.equal(a.tendencia.deltaHumor, 1);
  assert.equal(a.tendencia.deltaSonoH, 0.86);
  assert.equal(a.marcos.length, 3);
  assert.deepEqual(
    a.sintomasFrequentes.map((s) => [s.sintoma, s.dias]),
    [["cough", 3], ["runny nose", 3], ["fever", 1]]);
  assert.ok(a.resumo.recomendacoes.includes("persistent-symptoms"));
  assert.ok(a.resumo.recomendacoes.includes("celebrate-milestones"));
});

test("entries are sorted by date and english aliases are accepted", () => {
  const a = analisar([
    { date: "2026-01-02", mood: 5, sleep_h: 11, appetite: 5, symptoms: [], milestone: "first steps" },
    { date: "2026-01-01", mood: 3, sleep_h: 9, appetite: 3 },
  ]);
  assert.deepEqual(a.registros.map((r) => r.data), ["2026-01-01", "2026-01-02"]);
  assert.equal(a.marcos[0].marco, "first steps");
  assert.equal(a.tendencia.direcao, "improving");
});

test("single day: trend unknown, sleep split nulls handled", () => {
  const a = analisar([{ data: "2026-01-01", humor: 4, sono_h: 10, apetite: 4, sintomas: ["cough"] }]);
  assert.equal(a.tendencia.direcao, "unknown");
  assert.equal(a.tendencia.deltaHumor, null);
  assert.equal(a.resumo.mediaSonoSemSintomasH, null);
  assert.equal(a.resumo.mediaSonoComSintomasH, 10);
});

test("declining mood and low sleep produce gentle recommendation codes", () => {
  const a = analisar([
    { data: "2026-01-01", humor: 5, sono_h: 8, apetite: 5 },
    { data: "2026-01-02", humor: 5, sono_h: 8, apetite: 5 },
    { data: "2026-01-03", humor: 2, sono_h: 7, apetite: 2 },
    { data: "2026-01-04", humor: 2, sono_h: 7, apetite: 2 },
  ]);
  assert.equal(a.tendencia.direcao, "declining");
  assert.ok(a.resumo.recomendacoes.includes("declining-mood"));
  assert.ok(a.resumo.recomendacoes.includes("review-sleep-routine"));
});

test("symptom counting is case-insensitive and de-duplicated per day", () => {
  const a = analisar([
    { data: "2026-01-01", humor: 3, sono_h: 9, apetite: 3, sintomas: ["Cough", "cough", " cough "] },
    { data: "2026-01-02", humor: 4, sono_h: 10, apetite: 4, sintomas: ["COUGH"] },
  ]);
  assert.equal(a.sintomasFrequentes.length, 1);
  assert.equal(a.sintomasFrequentes[0].dias, 2);
  assert.equal(a.sintomasFrequentes[0].sintoma, "Cough");
});

test("validation rejects bad ranges, dates, duplicates and shapes", () => {
  const base = { data: "2026-01-01", humor: 3, sono_h: 9, apetite: 3 };
  assert.throws(() => analisar([{ ...base, humor: 6 }]), ErroDiario);
  assert.throws(() => analisar([{ ...base, humor: 0 }]), ErroDiario);
  assert.throws(() => analisar([{ ...base, sono_h: 25 }]), ErroDiario);
  assert.throws(() => analisar([{ ...base, apetite: "4" }]), ErroDiario);
  assert.throws(() => analisar([{ ...base, data: "2026-02-30" }]), ErroDiario);
  assert.throws(() => analisar([{ ...base, data: "01/01/2026" }]), ErroDiario);
  assert.throws(() => analisar([{ ...base, sintomas: "cough" }]), ErroDiario);
  assert.throws(() => analisar([base, base]), /duplicate/);
  assert.throws(() => analisar([]), ErroDiario);
  assert.throws(() => analisar({ nope: true }), ErroDiario);
  assert.throws(() => analisar("diary"), ErroDiario);
});

test("report speaks en/pt/es and carries the pediatrician caveat", () => {
  assert.match(relatorio(executarDemo(), "en"), /does\s*\nnot replace a pediatrician/);
  assert.match(relatorio(executarDemo(), "pt"), /Não\s*\nsubstitui pediatra/);
  assert.match(relatorio(executarDemo(), "es"), /No\s*\nreemplaza al pediatra/);
  assert.match(relatorio(executarDemo(), "pt"), /Tendência/);
  assert.match(relatorio(executarDemo(), "es"), /Tendencia/);
});

test("chart is deterministic SVG with one pill per demo day", () => {
  const svg = gerarGrafico();
  assert.equal(svg, gerarGrafico());
  assert.ok(svg.startsWith("<svg"));
  assert.equal((svg.match(/url\(#mag\)/g) ?? []).length, REGISTROS_DEMO.length);
});
