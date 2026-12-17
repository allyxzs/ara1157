// diario.ts — core of ARA 1157 Children's Diary (Diário de Crianças).
//
// Pure, testable logic: daily entries {data, humor 1-5, sono_h,
// apetite 1-5, sintomas[], marco?} become averages (mood / sleep /
// appetite), a trend (second half vs first half), symptom days and
// most frequent symptoms, milestones and gentle, non-medical
// recommendation codes. It records and summarises what a caregiver
// observed; it never diagnoses anything.

export class ErroDiario extends Error {}

export interface RegistroEntrada {
  data: string; // YYYY-MM-DD
  humor: number; // 1..5
  sono_h: number; // hours of sleep, 0..24
  apetite: number; // 1..5
  sintomas?: string[];
  marco?: string;
}

export interface Registro {
  data: string;
  humor: number;
  sono_h: number;
  apetite: number;
  sintomas: string[];
  marco: string | null;
}

export type Direcao = "improving" | "stable" | "declining" | "unknown";

export interface Analise {
  crianca: string | null;
  registros: Registro[];
  resumo: {
    dias: number;
    inicio: string;
    fim: string;
    mediaHumor: number;
    mediaSonoH: number;
    mediaApetite: number;
    humorMin: number;
    humorMax: number;
    sonoMinH: number;
    sonoMaxH: number;
    diasComSintomas: number;
    pctDiasComSintomas: number;
    maiorSequenciaSemSintomas: number;
    mediaSonoComSintomasH: number | null;
    mediaSonoSemSintomasH: number | null;
    melhorDia: string;
    piorDia: string;
    recomendacoes: string[];
  };
  tendencia: {
    direcao: Direcao;
    diasPrimeiraMetade: number;
    diasSegundaMetade: number;
    deltaHumor: number | null;
    deltaSonoH: number | null;
    deltaApetite: number | null;
  };
  sintomasFrequentes: { sintoma: string; dias: number; pctDias: number }[];
  marcos: { data: string; marco: string }[];
}

const round2 = (v: number) => Math.round(v * 100) / 100;
const media = (vs: number[]) => vs.reduce((a, b) => a + b, 0) / vs.length;

function ehObjeto(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function numero(v: unknown, campo: string, i: number): number {
  if (typeof v !== "number" || !Number.isFinite(v))
    throw new ErroDiario(`entry ${i}: "${campo}" must be a number`);
  return v;
}

function validarData(v: unknown, i: number): string {
  if (typeof v !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(v))
    throw new ErroDiario(`entry ${i}: "data" must be a date in YYYY-MM-DD format`);
  const d = new Date(`${v}T00:00:00Z`);
  if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v)
    throw new ErroDiario(`entry ${i}: "data" is not a real calendar date: ${v}`);
  return v;
}

function validarRegistro(bruto: unknown, i: number): Registro {
  if (!ehObjeto(bruto)) throw new ErroDiario(`entry ${i}: must be an object`);
  const data = validarData(bruto.data ?? bruto.date, i);
  const humor = numero(bruto.humor ?? bruto.mood, "humor", i);
  if (humor < 1 || humor > 5)
    throw new ErroDiario(`entry ${i} (${data}): "humor" must be between 1 and 5`);
  const sono = numero(bruto.sono_h ?? bruto.sleep_h ?? bruto.sonoH, "sono_h", i);
  if (sono < 0 || sono > 24)
    throw new ErroDiario(`entry ${i} (${data}): "sono_h" must be between 0 and 24`);
  const apetite = numero(bruto.apetite ?? bruto.appetite, "apetite", i);
  if (apetite < 1 || apetite > 5)
    throw new ErroDiario(`entry ${i} (${data}): "apetite" must be between 1 and 5`);

  let sintomas: string[] = [];
  const brutoSintomas = bruto.sintomas ?? bruto.symptoms;
  if (brutoSintomas !== undefined) {
    if (!Array.isArray(brutoSintomas) || brutoSintomas.some((s) => typeof s !== "string"))
      throw new ErroDiario(`entry ${i} (${data}): "sintomas" must be an array of strings`);
    sintomas = [...new Set(brutoSintomas.map((s) => (s as string).trim()).filter(Boolean))];
  }
  let marco: string | null = null;
  const brutoMarco = bruto.marco ?? bruto.milestone;
  if (brutoMarco !== undefined && brutoMarco !== null) {
    if (typeof brutoMarco !== "string")
      throw new ErroDiario(`entry ${i} (${data}): "marco" must be a string`);
    marco = brutoMarco.trim() || null;
  }
  return { data, humor, sono_h: sono, apetite, sintomas, marco };
}

export function analisar(entrada: unknown): Analise {
  let lista: unknown;
  let crianca: string | null = null;
  if (Array.isArray(entrada)) {
    lista = entrada;
  } else if (ehObjeto(entrada)) {
    lista = entrada.registros ?? entrada.entries ?? entrada.diario ?? entrada.diary;
    const nome = entrada.crianca ?? entrada.child ?? entrada.nome ?? entrada.name;
    if (nome !== undefined && nome !== null) {
      if (typeof nome !== "string") throw new ErroDiario('"crianca" must be a string');
      crianca = nome.trim() || null;
    }
  }
  if (!Array.isArray(lista))
    throw new ErroDiario('input must be an array of entries or {"registros":[...]}');
  if (lista.length === 0) throw new ErroDiario("at least one daily entry is required");

  const registros = lista.map(validarRegistro).sort((a, b) => a.data.localeCompare(b.data));
  for (let i = 1; i < registros.length; i++) {
    if (registros[i].data === registros[i - 1].data)
      throw new ErroDiario(`duplicate entry for date ${registros[i].data}`);
  }

  const n = registros.length;
  const comSintomas = registros.filter((r) => r.sintomas.length > 0);
  const semSintomas = registros.filter((r) => r.sintomas.length === 0);

  // Symptom frequency: days each symptom appears (case-insensitive,
  // keeping the first spelling seen).
  const contagem = new Map<string, { sintoma: string; dias: number }>();
  for (const r of registros) {
    const vistos = new Set<string>();
    for (const s of r.sintomas) {
      const chave = s.toLocaleLowerCase();
      if (vistos.has(chave)) continue;
      vistos.add(chave);
      const atual = contagem.get(chave) ?? { sintoma: s, dias: 0 };
      atual.dias += 1;
      contagem.set(chave, atual);
    }
  }
  const sintomasFrequentes = [...contagem.values()]
    .map((c) => ({ sintoma: c.sintoma, dias: c.dias, pctDias: round2((c.dias / n) * 100) }))
    .sort((a, b) => b.dias - a.dias || a.sintoma.localeCompare(b.sintoma));

  // Trend: second half vs first half (middle day goes to the second
  // half when n is odd). Direction follows the mood delta.
  let tendencia: Analise["tendencia"];
  if (n < 2) {
    tendencia = {
      direcao: "unknown", diasPrimeiraMetade: n, diasSegundaMetade: 0,
      deltaHumor: null, deltaSonoH: null, deltaApetite: null,
    };
  } else {
    const corte = Math.floor(n / 2);
    const primeira = registros.slice(0, corte);
    const segunda = registros.slice(corte);
    const deltaHumor = round2(media(segunda.map((r) => r.humor)) - media(primeira.map((r) => r.humor)));
    tendencia = {
      direcao: deltaHumor >= 0.3 ? "improving" : deltaHumor <= -0.3 ? "declining" : "stable",
      diasPrimeiraMetade: primeira.length,
      diasSegundaMetade: segunda.length,
      deltaHumor,
      deltaSonoH: round2(media(segunda.map((r) => r.sono_h)) - media(primeira.map((r) => r.sono_h))),
      deltaApetite: round2(media(segunda.map((r) => r.apetite)) - media(primeira.map((r) => r.apetite))),
    };
  }

  let maiorSequencia = 0;
  let sequencia = 0;
  for (const r of registros) {
    sequencia = r.sintomas.length === 0 ? sequencia + 1 : 0;
    maiorSequencia = Math.max(maiorSequencia, sequencia);
  }

  const melhor = [...registros].sort(
    (a, b) => b.humor - a.humor || b.sono_h - a.sono_h || a.data.localeCompare(b.data))[0];
  const pior = [...registros].sort(
    (a, b) => a.humor - b.humor || a.sono_h - b.sono_h || a.data.localeCompare(b.data))[0];

  const marcos = registros
    .filter((r) => r.marco !== null)
    .map((r) => ({ data: r.data, marco: r.marco as string }));

  const mediaSono = media(registros.map((r) => r.sono_h));
  const recomendacoes: string[] = [];
  if (sintomasFrequentes.some((s) => s.dias >= 3)) recomendacoes.push("persistent-symptoms");
  if (tendencia.direcao === "declining") recomendacoes.push("declining-mood");
  if (mediaSono < 9) recomendacoes.push("review-sleep-routine");
  if (marcos.length > 0) recomendacoes.push("celebrate-milestones");
  if (recomendacoes.length === 0) recomendacoes.push("keep-recording");

  return {
    crianca,
    registros,
    resumo: {
      dias: n,
      inicio: registros[0].data,
      fim: registros[n - 1].data,
      mediaHumor: round2(media(registros.map((r) => r.humor))),
      mediaSonoH: round2(mediaSono),
      mediaApetite: round2(media(registros.map((r) => r.apetite))),
      humorMin: Math.min(...registros.map((r) => r.humor)),
      humorMax: Math.max(...registros.map((r) => r.humor)),
      sonoMinH: Math.min(...registros.map((r) => r.sono_h)),
      sonoMaxH: Math.max(...registros.map((r) => r.sono_h)),
      diasComSintomas: comSintomas.length,
      pctDiasComSintomas: round2((comSintomas.length / n) * 100),
      maiorSequenciaSemSintomas: maiorSequencia,
      mediaSonoComSintomasH: comSintomas.length ? round2(media(comSintomas.map((r) => r.sono_h))) : null,
      mediaSonoSemSintomasH: semSintomas.length ? round2(media(semSintomas.map((r) => r.sono_h))) : null,
      melhorDia: melhor.data,
      piorDia: pior.data,
      recomendacoes,
    },
    tendencia,
    sintomasFrequentes,
    marcos,
  };
}
