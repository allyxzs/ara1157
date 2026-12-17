// pagina.ts — trilingual diary page (EN default, PT, ES).
// Every UI string comes from DICIONARIOS; all three languages share the
// exact same key set (enforced by tests/i18n.test.ts). Preference is
// saved in localStorage; English is the default with no saved choice.
// Hero component: vertical pill columns, one per day — pill height is
// the mood (1-5), a ring marks sleep hours, an orange dot marks a
// symptom day and a star marks a milestone.

export const DICIONARIOS = {
  en: {
    title: "Children's Diary",
    subtitle: "A gentle daily diary of a child's mood, sleep, appetite, symptoms and milestones — recorded by you, summarised locally.",
    badge: "Vertical pill diary · local only",
    avgMood: "Average mood",
    avgSleep: "Average sleep",
    avgAppetite: "Average appetite",
    symptomDays: "Days with symptoms",
    trend: "Trend (2nd half vs 1st)",
    trend_improving: "Improving", trend_stable: "Stable",
    trend_declining: "Declining", trend_unknown: "Not enough days",
    daysTitle: "One pill per day",
    legendMood: "pill height = mood (1–5)",
    legendSleep: "ring = sleep hours",
    legendSymptoms: "orange dot = symptoms that day",
    legendMilestone: "★ = milestone",
    mood: "Mood", sleep: "Sleep", appetite: "Appetite",
    symptoms: "Symptoms", milestone: "Milestone",
    noSymptoms: "no symptoms",
    frequent: "Most frequent symptoms",
    milestones: "Milestones",
    noMilestones: "No milestones recorded yet.",
    bestDay: "Best day", hardestDay: "Hardest day",
    recommendations: "Gentle next steps",
    rec_persistent: "A symptom lasted 3 or more days — worth mentioning to the pediatrician.",
    rec_declining: "Mood trended down — keep notes and talk to a professional if it persists.",
    rec_sleep: "Average sleep looks low — review the bedtime routine.",
    rec_celebrate: "Celebrate the milestones recorded.",
    rec_keep: "Keep recording — the diary is looking steady.",
    addTitle: "Add a day",
    addHint: "Add today's entry to the diary shown above; nothing leaves this machine.",
    fDate: "Date", fMood: "Mood (1–5)", fSleep: "Sleep (hours)",
    fAppetite: "Appetite (1–5)", fSymptoms: "Symptoms (comma separated)",
    fMilestone: "Milestone (optional)",
    add: "Add day",
    reloadDemo: "Reload fictional demo",
    error: "Could not add that day. Check the values (mood/appetite 1–5, sleep 0–24, new date) and try again.",
    loading: "Loading the fictional diary…",
    limits: "Honest limits: this diary only organises what a caregiver observed. It does not replace a pediatrician or any health professional and it never diagnoses. Persistent or severe symptoms mean seeking care promptly. The demo child is fictional.",
    footer: "ARA 1157 · runs only on 127.0.0.1 · no account, no telemetry, no external network.",
    days: "days",
  },
  pt: {
    title: "Diário de Crianças",
    subtitle: "Um diário diário e gentil do humor, sono, apetite, sintomas e marcos de uma criança — registrado por você, resumido localmente.",
    badge: "Diário de pílulas verticais · só local",
    avgMood: "Humor médio",
    avgSleep: "Sono médio",
    avgAppetite: "Apetite médio",
    symptomDays: "Dias com sintomas",
    trend: "Tendência (2ª metade vs 1ª)",
    trend_improving: "Melhorando", trend_stable: "Estável",
    trend_declining: "Piorando", trend_unknown: "Dias insuficientes",
    daysTitle: "Uma pílula por dia",
    legendMood: "altura da pílula = humor (1–5)",
    legendSleep: "anel = horas de sono",
    legendSymptoms: "ponto laranja = sintomas no dia",
    legendMilestone: "★ = marco",
    mood: "Humor", sleep: "Sono", appetite: "Apetite",
    symptoms: "Sintomas", milestone: "Marco",
    noSymptoms: "sem sintomas",
    frequent: "Sintomas mais frequentes",
    milestones: "Marcos",
    noMilestones: "Nenhum marco registrado ainda.",
    bestDay: "Melhor dia", hardestDay: "Dia mais difícil",
    recommendations: "Próximos passos gentis",
    rec_persistent: "Um sintoma durou 3 ou mais dias — vale mencionar ao pediatra.",
    rec_declining: "O humor caiu na tendência — anote e fale com um profissional se persistir.",
    rec_sleep: "O sono médio parece baixo — reveja a rotina de dormir.",
    rec_celebrate: "Celebre os marcos registrados.",
    rec_keep: "Continue registrando — o diário parece estável.",
    addTitle: "Adicionar um dia",
    addHint: "Adicione o registro de hoje ao diário acima; nada sai desta máquina.",
    fDate: "Data", fMood: "Humor (1–5)", fSleep: "Sono (horas)",
    fAppetite: "Apetite (1–5)", fSymptoms: "Sintomas (separados por vírgula)",
    fMilestone: "Marco (opcional)",
    add: "Adicionar dia",
    reloadDemo: "Recarregar demo fictícia",
    error: "Não foi possível adicionar esse dia. Confira os valores (humor/apetite 1–5, sono 0–24, data nova) e tente de novo.",
    loading: "Carregando o diário fictício…",
    limits: "Limites honestos: este diário só organiza o que um cuidador observou. Não substitui pediatra nem profissional de saúde e nunca diagnostica. Sintomas persistentes ou graves pedem procurar atendimento sem demora. A criança da demo é fictícia.",
    footer: "ARA 1157 · roda só em 127.0.0.1 · sem conta, sem telemetria, sem rede externa.",
    days: "dias",
  },
  es: {
    title: "Diario de Niños",
    subtitle: "Un diario diario y amable del ánimo, sueño, apetito, síntomas e hitos de un niño — registrado por ti, resumido localmente.",
    badge: "Diario de píldoras verticales · solo local",
    avgMood: "Ánimo promedio",
    avgSleep: "Sueño promedio",
    avgAppetite: "Apetito promedio",
    symptomDays: "Días con síntomas",
    trend: "Tendencia (2ª mitad vs 1ª)",
    trend_improving: "Mejorando", trend_stable: "Estable",
    trend_declining: "Empeorando", trend_unknown: "Días insuficientes",
    daysTitle: "Una píldora por día",
    legendMood: "altura de la píldora = ánimo (1–5)",
    legendSleep: "anillo = horas de sueño",
    legendSymptoms: "punto naranja = síntomas ese día",
    legendMilestone: "★ = hito",
    mood: "Ánimo", sleep: "Sueño", appetite: "Apetito",
    symptoms: "Síntomas", milestone: "Hito",
    noSymptoms: "sin síntomas",
    frequent: "Síntomas más frecuentes",
    milestones: "Hitos",
    noMilestones: "Aún no hay hitos registrados.",
    bestDay: "Mejor día", hardestDay: "Día más difícil",
    recommendations: "Próximos pasos amables",
    rec_persistent: "Un síntoma duró 3 o más días — vale mencionarlo al pediatra.",
    rec_declining: "El ánimo bajó en la tendencia — anota y habla con un profesional si persiste.",
    rec_sleep: "El sueño promedio parece bajo — revisa la rutina de dormir.",
    rec_celebrate: "Celebra los hitos registrados.",
    rec_keep: "Sigue registrando — el diario se ve estable.",
    addTitle: "Agregar un día",
    addHint: "Agrega el registro de hoy al diario de arriba; nada sale de esta máquina.",
    fDate: "Fecha", fMood: "Ánimo (1–5)", fSleep: "Sueño (horas)",
    fAppetite: "Apetito (1–5)", fSymptoms: "Síntomas (separados por comas)",
    fMilestone: "Hito (opcional)",
    add: "Agregar día",
    reloadDemo: "Recargar demo ficticia",
    error: "No se pudo agregar ese día. Revisa los valores (ánimo/apetito 1–5, sueño 0–24, fecha nueva) e inténtalo de nuevo.",
    loading: "Cargando el diario ficticio…",
    limits: "Límites honestos: este diario solo organiza lo que un cuidador observó. No reemplaza al pediatra ni a un profesional de salud y nunca diagnostica. Los síntomas persistentes o graves piden buscar atención sin demora. La niña de la demo es ficticia.",
    footer: "ARA 1157 · funciona solo en 127.0.0.1 · sin cuenta, sin telemetría, sin red externa.",
    days: "días",
  },
} as const;

export type Idioma = keyof typeof DICIONARIOS;

export function paginaHtml(): string {
  const i18nJson = JSON.stringify(DICIONARIOS).replace(/</g, "\\u003c");
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>ARA 1157 · Children's Diary</title>
<style>
:root{--bg:#170a14;--panel:rgba(46,16,40,.72);--panel2:rgba(64,22,56,.6);--line:#5b2149;--mag:#e879f9;--mag2:#c026d3;--deep:#86198f;--text:#fdf4ff;--muted:#d8a7cc;--orange:#fb923c;--yellow:#facc15}
*{box-sizing:border-box}body{margin:0;background:radial-gradient(900px 500px at 88% -10%,#4a1042 0,transparent 60%),radial-gradient(700px 440px at -12% 34%,#2e0a2a 0,transparent 55%),var(--bg);color:var(--text);font-family:system-ui,-apple-system,"Segoe UI",sans-serif}
.wrap{max-width:1180px;margin:0 auto;padding:22px 18px 40px}
header{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end;justify-content:space-between}
.brand{display:flex;gap:16px;align-items:center;min-width:min(100%,340px);flex:1}
.mark{flex:0 0 auto;display:flex;gap:5px;align-items:flex-end;height:76px}
.mark i{display:block;width:15px;border-radius:99px;background:linear-gradient(180deg,#f0abfc,var(--mag2));box-shadow:0 0 18px rgba(232,121,249,.55)}
.mark i:nth-child(1){height:38px}.mark i:nth-child(2){height:64px}.mark i:nth-child(3){height:48px}.mark i:nth-child(4){height:76px}
h1{margin:0;font-size:clamp(28px,5vw,44px);letter-spacing:-.02em}h1 .n{color:var(--mag)}
.sub{color:var(--muted);max-width:640px;margin:6px 0 0;line-height:1.45}
.pill{display:inline-block;margin-top:10px;padding:4px 12px;border:1px solid var(--line);border-radius:999px;color:var(--mag);font-size:12.5px;background:var(--panel)}
.langs{display:flex;gap:6px;background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:5px}
.langs button{border:0;background:transparent;color:var(--muted);padding:7px 16px;border-radius:999px;font-weight:700;cursor:pointer;font-size:14px}
.langs button.on{background:var(--mag);color:#3b0764}
.stats{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,190px),1fr));gap:14px;margin:24px 0}
.stat{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:16px 18px;backdrop-filter:blur(8px)}
.stat .v{font-size:36px;font-weight:800;color:var(--mag);line-height:1;overflow-wrap:anywhere}
.stat .k{color:var(--muted);font-size:13px;margin-top:6px}
h2{font-size:20px;margin:26px 0 12px}
.panel{background:var(--panel);border:1px solid var(--line);border-radius:20px;padding:18px}
.legend{display:flex;flex-wrap:wrap;gap:8px 18px;color:var(--muted);font-size:13px;margin-bottom:14px}
.legend .dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--orange);vertical-align:-1px}
.legend .ring{display:inline-block;width:10px;height:10px;border-radius:50%;border:2px solid #f0abfc;vertical-align:-1px}
.legend .star{color:var(--yellow)}
.pills{display:flex;gap:10px;overflow-x:auto;padding:26px 4px 6px;align-items:flex-end}
.day{flex:0 0 52px;display:flex;flex-direction:column;align-items:center;gap:8px}
.track{position:relative;width:34px;height:220px;border-radius:99px;background:#2a0f22;border:1px solid var(--line)}
.fill{position:absolute;left:0;right:0;bottom:0;border-radius:99px;background:linear-gradient(180deg,#f0abfc,var(--mag2) 70%,var(--deep));box-shadow:0 0 16px rgba(232,121,249,.45)}
.ringm{position:absolute;left:50%;width:13px;height:13px;border-radius:50%;border:3px solid #fdf4ff;background:#170a14;transform:translate(-50%,50%)}
.sym{position:absolute;top:-22px;left:50%;width:11px;height:11px;border-radius:50%;background:var(--orange);transform:translateX(-50%);box-shadow:0 0 10px rgba(251,146,60,.8)}
.day .mv{font-weight:800;font-size:15px}
.day .dt{color:var(--muted);font-size:11.5px}
.day .st{color:var(--yellow);font-size:14px;height:16px}
.cols{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,300px),1fr));gap:14px}
.freq{display:flex;flex-direction:column;gap:10px}
.frow{display:flex;flex-wrap:wrap;gap:6px 12px;align-items:center}
.frow .name{font-weight:700;min-width:110px;overflow-wrap:anywhere}
.fbar{flex:1;min-width:90px;height:12px;border-radius:99px;background:#2a0f22;overflow:hidden}
.fbar i{display:block;height:100%;border-radius:99px;background:linear-gradient(90deg,var(--deep),var(--mag))}
.frow .n{color:var(--muted);font-size:13px}
ul.miles{margin:0;padding-left:20px;line-height:1.7}
ul.miles .d{color:var(--mag);font-weight:700}
.rows{color:var(--muted);font-size:14.5px;line-height:1.7}
.rows b{color:var(--text);float:right}
ul.rec{margin:8px 0;padding-left:20px;line-height:1.65}
form{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,170px),1fr));gap:12px}
label{font-size:13px;color:var(--muted);display:flex;flex-direction:column;gap:5px}
input{background:#22091c;border:1px solid var(--line);border-radius:12px;color:var(--text);padding:10px 12px;font-size:15px;width:100%}
.btn{background:var(--mag);color:#3b0764;border:0;border-radius:999px;padding:11px 22px;font-weight:800;cursor:pointer;font-size:15px}
.btn.ghost{background:transparent;color:var(--mag);border:1px solid var(--mag2)}
#result{margin-top:14px;white-space:pre-wrap;line-height:1.55;color:var(--orange)}
.muted{color:var(--muted)}footer{margin-top:30px;color:var(--muted);font-size:13px;line-height:1.6}
</style>
</head>
<body>
<div class="wrap">
<header>
  <div class="brand"><div class="mark" aria-hidden="true"><i></i><i></i><i></i><i></i></div>
    <div><h1><span class="n">ARA 1157</span> · <span data-i18n="title"></span></h1>
    <p class="sub" data-i18n="subtitle"></p>
    <span class="pill" data-i18n="badge"></span></div>
  </div>
  <nav class="langs" aria-label="Language">
    <button type="button" data-lang="en">EN</button>
    <button type="button" data-lang="pt">PT</button>
    <button type="button" data-lang="es">ES</button>
  </nav>
</header>

<section class="stats" id="stats"></section>

<h2 data-i18n="daysTitle"></h2>
<div class="panel">
  <div class="legend">
    <span data-i18n="legendMood"></span>
    <span><span class="ring"></span> <span data-i18n="legendSleep"></span></span>
    <span><span class="dot"></span> <span data-i18n="legendSymptoms"></span></span>
    <span><span class="star">★</span> <span data-i18n="legendMilestone"></span></span>
  </div>
  <div class="pills" id="pills"><p class="muted" data-i18n="loading"></p></div>
</div>
<p><button class="btn ghost" id="reload" type="button" data-i18n="reloadDemo"></button></p>

<div class="cols">
  <section><h2 data-i18n="frequent"></h2><div class="panel"><div class="freq" id="freq"></div></div></section>
  <section><h2 data-i18n="milestones"></h2><div class="panel" id="miles"></div></section>
</div>

<h2 data-i18n="recommendations"></h2>
<div class="panel" id="summary"></div>

<h2 data-i18n="addTitle"></h2>
<div class="panel">
  <p class="muted" data-i18n="addHint"></p>
  <form id="form">
    <label><span data-i18n="fDate"></span><input id="f-date" type="date" value="2026-12-18"></label>
    <label><span data-i18n="fMood"></span><input id="f-mood" type="number" step="any" min="1" max="5" value="4"></label>
    <label><span data-i18n="fSleep"></span><input id="f-sleep" type="number" step="any" min="0" max="24" value="10.5"></label>
    <label><span data-i18n="fAppetite"></span><input id="f-appetite" type="number" step="any" min="1" max="5" value="4"></label>
    <label><span data-i18n="fSymptoms"></span><input id="f-symptoms" value=""></label>
    <label><span data-i18n="fMilestone"></span><input id="f-milestone" value=""></label>
    <label><span>&nbsp;</span><button class="btn" type="submit" data-i18n="add"></button></label>
  </form>
  <div id="result" aria-live="polite"></div>
</div>

<footer><p data-i18n="limits"></p><p data-i18n="footer"></p></footer>
</div>
<script id="i18n-data" type="application/json">${i18nJson}</script>
<script>
var I18N = JSON.parse(document.getElementById("i18n-data").textContent);
var lang = localStorage.getItem("ara1157-lang") || "en";
if (!I18N[lang]) lang = "en";
var data = null;
function t(k){ return I18N[lang][k] || k; }
function esc(s){ return String(s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
var REC = {"persistent-symptoms":"rec_persistent","declining-mood":"rec_declining","review-sleep-routine":"rec_sleep","celebrate-milestones":"rec_celebrate","keep-recording":"rec_keep"};
function stat(v, k){ return '<div class="stat"><div class="v">' + v + '</div><div class="k">' + k + '</div></div>'; }
function render(){
  document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
  document.title = "ARA 1157 · " + t("title");
  document.querySelectorAll("[data-i18n]").forEach(function(el){ el.textContent = t(el.getAttribute("data-i18n")); });
  document.querySelectorAll("[data-lang]").forEach(function(b){ b.classList.toggle("on", b.getAttribute("data-lang") === lang); });
  if (!data) return;
  var s = data.resumo, tr = data.tendencia;
  document.getElementById("stats").innerHTML =
    stat(s.mediaHumor + "/5", t("avgMood")) +
    stat(s.mediaSonoH + "h", t("avgSleep")) +
    stat(s.mediaApetite + "/5", t("avgAppetite")) +
    stat(s.diasComSintomas + "/" + s.dias, t("symptomDays")) +
    stat(t("trend_" + tr.direcao), t("trend"));
  document.getElementById("pills").innerHTML = data.registros.map(function(r){
    var tip = r.data + " · " + t("mood") + " " + r.humor + "/5 · " + t("sleep") + " " + r.sono_h + "h · " +
      t("appetite") + " " + r.apetite + "/5 · " + t("symptoms") + ": " +
      (r.sintomas.length ? r.sintomas.join(", ") : t("noSymptoms")) +
      (r.marco ? " · " + t("milestone") + ": " + r.marco : "");
    return '<div class="day" title="' + esc(tip) + '"><div class="mv">' + r.humor + '</div>' +
      '<div class="track">' + (r.sintomas.length ? '<span class="sym"></span>' : "") +
      '<div class="fill" style="height:' + (r.humor / 5 * 100) + '%"></div>' +
      '<span class="ringm" style="bottom:' + Math.min(r.sono_h, 14) / 14 * 100 + '%"></span></div>' +
      '<div class="dt">' + esc(r.data.slice(5)) + '</div><div class="st">' + (r.marco ? "★" : "") + '</div></div>';
  }).join("");
  document.getElementById("freq").innerHTML = data.sintomasFrequentes.length ?
    data.sintomasFrequentes.map(function(x){
      return '<div class="frow"><span class="name">' + esc(x.sintoma) + '</span>' +
        '<span class="fbar"><i style="width:' + x.pctDias + '%"></i></span>' +
        '<span class="n">' + x.dias + " " + t("days") + " · " + x.pctDias + '%</span></div>';
    }).join("") : '<p class="muted">' + t("noSymptoms") + '</p>';
  document.getElementById("miles").innerHTML = data.marcos.length ?
    '<ul class="miles">' + data.marcos.map(function(m){
      return '<li><span class="d">' + esc(m.data) + '</span> — ' + esc(m.marco) + '</li>';
    }).join("") + '</ul>' : '<p class="muted">' + t("noMilestones") + '</p>';
  document.getElementById("summary").innerHTML =
    '<div class="rows">' + t("bestDay") + ' <b>' + esc(s.melhorDia) + '</b><br>' +
    t("hardestDay") + ' <b>' + esc(s.piorDia) + '</b></div>' +
    '<ul class="rec">' + s.recomendacoes.map(function(r){ return '<li>' + t(REC[r] || r) + '</li>'; }).join("") + '</ul>';
}
function loadDemo(){
  fetch("/api/demo").then(function(r){ return r.json(); }).then(function(d){ data = d; render(); })
    .catch(function(){ document.getElementById("pills").innerHTML = '<p class="muted">' + t("error") + '</p>'; });
}
document.querySelectorAll("[data-lang]").forEach(function(b){
  b.addEventListener("click", function(){ lang = b.getAttribute("data-lang"); localStorage.setItem("ara1157-lang", lang); render(); });
});
document.getElementById("reload").addEventListener("click", loadDemo);
document.getElementById("form").addEventListener("submit", function(ev){
  ev.preventDefault();
  var num = function(id){ return parseFloat(document.getElementById(id).value); };
  var sintomas = document.getElementById("f-symptoms").value.split(",").map(function(x){ return x.trim(); }).filter(Boolean);
  var marco = document.getElementById("f-milestone").value.trim();
  var novo = { data: document.getElementById("f-date").value, humor: num("f-mood"),
    sono_h: num("f-sleep"), apetite: num("f-appetite"), sintomas: sintomas };
  if (marco) novo.marco = marco;
  var registros = (data ? data.registros : []).concat([novo]);
  fetch("/api/diary", { method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ crianca: data ? data.crianca : null, registros: registros }) })
    .then(function(r){ return r.json().then(function(d){ if (!r.ok) throw new Error(d.error || "error"); return d; }); })
    .then(function(d){ data = d; document.getElementById("result").textContent = ""; render(); })
    .catch(function(){ document.getElementById("result").textContent = t("error"); });
});
render(); loadDemo();
</script>
</body>
</html>
`;
}
