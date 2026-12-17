// demo.ts — deterministic offline demo: 14 fictional days of a
// fictional child, fixed reference date. Report labels in EN/PT/ES.
import { analisar } from "./diario.ts";
import type { Analise, RegistroEntrada } from "./diario.ts";

export const DATA_REFERENCIA = "2026-12-17";
export type Idioma = "en" | "pt" | "es";

export const REGISTROS_DEMO: RegistroEntrada[] = [
  { data: "2026-12-04", humor: 4, sono_h: 10.5, apetite: 4, sintomas: [] },
  { data: "2026-12-05", humor: 5, sono_h: 11, apetite: 5, sintomas: [], marco: "rode a bike without training wheels" },
  { data: "2026-12-06", humor: 4, sono_h: 10, apetite: 4, sintomas: ["runny nose"] },
  { data: "2026-12-07", humor: 3, sono_h: 9, apetite: 3, sintomas: ["runny nose", "cough"] },
  { data: "2026-12-08", humor: 2, sono_h: 8.5, apetite: 2, sintomas: ["cough", "fever"] },
  { data: "2026-12-09", humor: 3, sono_h: 9.5, apetite: 3, sintomas: ["cough"] },
  { data: "2026-12-10", humor: 4, sono_h: 10, apetite: 4, sintomas: [] },
  { data: "2026-12-11", humor: 4, sono_h: 10.5, apetite: 4, sintomas: [] },
  { data: "2026-12-12", humor: 5, sono_h: 11, apetite: 5, sintomas: [], marco: "read a whole picture book alone" },
  { data: "2026-12-13", humor: 5, sono_h: 10.5, apetite: 4, sintomas: [] },
  { data: "2026-12-14", humor: 4, sono_h: 10, apetite: 5, sintomas: [] },
  { data: "2026-12-15", humor: 5, sono_h: 11.5, apetite: 5, sintomas: [] },
  { data: "2026-12-16", humor: 4, sono_h: 10, apetite: 4, sintomas: ["runny nose"] },
  { data: "2026-12-17", humor: 5, sono_h: 11, apetite: 5, sintomas: [], marco: "tied shoelaces by herself" },
];

export function executarDemo(): Analise {
  return analisar({ crianca: "Maya (fictional)", registros: REGISTROS_DEMO });
}

const ROTULOS = {
  en: {
    titulo: "Children's Diary", demo: "demo (fictional child)", analiseDe: "diary from",
    dias: "Days", periodo: "period", medias: "Averages", humor: "mood", sono: "sleep",
    apetite: "appetite", horas: "h", tendencia: "Trend (2nd half vs 1st)",
    improving: "improving", stable: "stable", declining: "declining", unknown: "not enough days",
    diasSintomas: "Days with symptoms", sequencia: "longest symptom-free streak",
    frequentes: "Most frequent symptoms", nenhum: "none recorded",
    marcos: "Milestones", melhor: "Best day", pior: "Hardest day",
    recomendacoes: "Gentle next steps",
    rec: {
      "persistent-symptoms": "a symptom lasted 3+ days — worth mentioning to the pediatrician",
      "declining-mood": "mood trended down — keep notes and talk to a professional if it persists",
      "review-sleep-routine": "average sleep looks low — review the bedtime routine",
      "celebrate-milestones": "celebrate the milestones recorded",
      "keep-recording": "keep recording — the diary is looking steady",
    } as Record<string, string>,
    nota: [
      "Note: this diary only organises what a caregiver observed. It does",
      "not replace a pediatrician or any health professional; persistent",
      "or severe symptoms mean seeking care promptly.",
    ],
  },
  pt: {
    titulo: "Diário de Crianças", demo: "demo (criança fictícia)", analiseDe: "diário de",
    dias: "Dias", periodo: "período", medias: "Médias", humor: "humor", sono: "sono",
    apetite: "apetite", horas: "h", tendencia: "Tendência (2ª metade vs 1ª)",
    improving: "melhorando", stable: "estável", declining: "piorando", unknown: "dias insuficientes",
    diasSintomas: "Dias com sintomas", sequencia: "maior sequência sem sintomas",
    frequentes: "Sintomas mais frequentes", nenhum: "nenhum registrado",
    marcos: "Marcos", melhor: "Melhor dia", pior: "Dia mais difícil",
    recomendacoes: "Próximos passos gentis",
    rec: {
      "persistent-symptoms": "um sintoma durou 3+ dias — vale mencionar ao pediatra",
      "declining-mood": "o humor caiu na tendência — anote e fale com um profissional se persistir",
      "review-sleep-routine": "o sono médio parece baixo — reveja a rotina de dormir",
      "celebrate-milestones": "celebre os marcos registrados",
      "keep-recording": "continue registrando — o diário parece estável",
    } as Record<string, string>,
    nota: [
      "Nota: este diário só organiza o que um cuidador observou. Não",
      "substitui pediatra nem profissional de saúde; sintomas persistentes",
      "ou graves pedem procurar atendimento sem demora.",
    ],
  },
  es: {
    titulo: "Diario de Niños", demo: "demo (niña ficticia)", analiseDe: "diario de",
    dias: "Días", periodo: "período", medias: "Promedios", humor: "ánimo", sono: "sueño",
    apetite: "apetito", horas: "h", tendencia: "Tendencia (2ª mitad vs 1ª)",
    improving: "mejorando", stable: "estable", declining: "empeorando", unknown: "días insuficientes",
    diasSintomas: "Días con síntomas", sequencia: "mayor racha sin síntomas",
    frequentes: "Síntomas más frecuentes", nenhum: "ninguno registrado",
    marcos: "Hitos", melhor: "Mejor día", pior: "Día más difícil",
    recomendacoes: "Próximos pasos amables",
    rec: {
      "persistent-symptoms": "un síntoma duró 3+ días — vale mencionarlo al pediatra",
      "declining-mood": "el ánimo bajó en la tendencia — anota y habla con un profesional si persiste",
      "review-sleep-routine": "el sueño promedio parece bajo — revisa la rutina de dormir",
      "celebrate-milestones": "celebra los hitos registrados",
      "keep-recording": "sigue registrando — el diario se ve estable",
    } as Record<string, string>,
    nota: [
      "Nota: este diario solo organiza lo que un cuidador observó. No",
      "reemplaza al pediatra ni a un profesional de salud; los síntomas",
      "persistentes o graves piden buscar atención sin demora.",
    ],
  },
} as const;

const sinal = (v: number | null) => (v === null ? "—" : `${v >= 0 ? "+" : ""}${v}`);

export function relatorio(
  a: Analise = executarDemo(),
  lang: Idioma = "en",
  titulo?: string,
): string {
  const r = ROTULOS[lang];
  const s = a.resumo;
  const t = a.tendencia;
  const lines = [
    `ARA 1157 ${r.titulo} — ${titulo ?? r.demo} (${DATA_REFERENCIA})`,
    `${r.dias}: ${s.dias} · ${r.periodo} ${s.inicio} → ${s.fim}${a.crianca ? ` · ${a.crianca}` : ""}`,
    `${r.medias}: ${r.humor} ${s.mediaHumor}/5 · ${r.sono} ${s.mediaSonoH}${r.horas} · ${r.apetite} ${s.mediaApetite}/5`,
    `${r.tendencia}: ${r[t.direcao]} (${r.humor} ${sinal(t.deltaHumor)} · ${r.sono} ${sinal(t.deltaSonoH)}${r.horas} · ${r.apetite} ${sinal(t.deltaApetite)})`,
    `${r.diasSintomas}: ${s.diasComSintomas}/${s.dias} (${s.pctDiasComSintomas}%) · ${r.sequencia}: ${s.maiorSequenciaSemSintomas}`,
    "",
    `${r.frequentes}:`,
    ...(a.sintomasFrequentes.length
      ? a.sintomasFrequentes.map((x) => `  ${x.sintoma} — ${x.dias} (${x.pctDias}%)`)
      : [`  ${r.nenhum}`]),
    "",
    `${r.marcos}:`,
    ...(a.marcos.length
      ? a.marcos.map((m) => `  ${m.data} — ${m.marco}`)
      : [`  ${r.nenhum}`]),
    "",
    `${r.melhor}: ${s.melhorDia} · ${r.pior}: ${s.piorDia}`,
    `${r.recomendacoes}: ${s.recomendacoes.map((c) => r.rec[c] ?? c).join("; ")}`,
    ...r.nota,
  ];
  return lines.join("\n") + "\n";
}
