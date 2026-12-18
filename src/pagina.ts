export const DICIONARIOS = {
  "en": {
    "run": "Analyze",
    "demo": "Load demo",
    "result": "Result",
    "score": "Score",
    "low": "Needs attention",
    "mid": "Reasonable",
    "high": "Strong",
    "privacy": "Local and private: runs only on 127.0.0.1, no cloud, no telemetry, zero dependencies.",
    "inputs": "Your inputs",
    "verdict": "Reading",
    "title": "Pharmacology Basics Notebook",
    "subtitle": "Dose, half-life and clearance explained — not medical advice",
    "slogan": "Watch a dose halve, then halve again.",
    "in0": "Initial amount (mg)",
    "in1": "Half-life (hours)",
    "in2": "Elapsed time (hours)",
    "m0": "Remaining (mg)",
    "m1": "Eliminated (%)",
    "m2": "Hours until below 10%",
    "disclaimer": "Educational pharmacology arithmetic only, NOT medical advice: never dose, stop or change medication based on this tool."
  },
  "pt": {
    "run": "Analisar",
    "demo": "Carregar demo",
    "result": "Resultado",
    "score": "Pontuação",
    "low": "Precisa de atenção",
    "mid": "Razoável",
    "high": "Forte",
    "privacy": "Local e privado: roda só em 127.0.0.1, sem nuvem, sem telemetria, zero dependências.",
    "inputs": "Suas entradas",
    "verdict": "Leitura",
    "title": "Caderno de Farmacologia Básica",
    "subtitle": "Dose, meia-vida e eliminação explicadas — não é orientação médica",
    "slogan": "Veja uma dose cair pela metade, e de novo.",
    "in0": "Quantidade inicial (mg)",
    "in1": "Meia-vida (horas)",
    "in2": "Tempo decorrido (horas)",
    "m0": "Restante (mg)",
    "m1": "Eliminado (%)",
    "m2": "Horas até ficar abaixo de 10%",
    "disclaimer": "Apenas aritmética farmacológica educativa, NÃO é orientação médica: nunca dose, interrompa ou mude medicação com base nesta ferramenta."
  },
  "es": {
    "run": "Analizar",
    "demo": "Cargar demo",
    "result": "Resultado",
    "score": "Puntuación",
    "low": "Necesita atención",
    "mid": "Razonable",
    "high": "Fuerte",
    "privacy": "Local y privado: funciona solo en 127.0.0.1, sin nube, sin telemetría, cero dependencias.",
    "inputs": "Tus entradas",
    "verdict": "Lectura",
    "title": "Cuaderno de Farmacología Básica",
    "subtitle": "Dosis, vida media y eliminación explicadas — no es consejo médico",
    "slogan": "Mira una dosis reducirse a la mitad, y otra vez.",
    "in0": "Cantidad inicial (mg)",
    "in1": "Vida media (horas)",
    "in2": "Tiempo transcurrido (horas)",
    "m0": "Restante (mg)",
    "m1": "Eliminado (%)",
    "m2": "Horas hasta bajar del 10%",
    "disclaimer": "Solo aritmética farmacológica educativa, NO es consejo médico: nunca dosifiques, interrumpas ni cambies medicación con esta herramienta."
  }
};

export const paginaHtml = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Pharmacology Basics Notebook</title>
<style>
:root{--accent:#a3e635;color-scheme:dark}
*{box-sizing:border-box}body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;color:#f1f5f9;
background:radial-gradient(900px 500px at 85% -10%,color-mix(in srgb,var(--accent) 32%,transparent),transparent),linear-gradient(150deg,#070b14,#0d1322 55%,#111827);min-height:100vh}
main{max-width:1120px;margin:0 auto;padding:26px 18px 44px}
header{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-start;justify-content:space-between}
h1{font-size:clamp(1.7rem,4.5vw,3rem);margin:.1em 0;line-height:1.05;overflow-wrap:anywhere}
.sub{color:#cbd5e1;max-width:62ch}.slogan{color:var(--accent);font-weight:800}
.langs{display:flex;gap:6px;flex-wrap:wrap}.langs button,.actions button{border:1px solid #334155;background:#ffffff14;color:#f1f5f9;
border-radius:999px;padding:9px 16px;font-weight:750;cursor:pointer;backdrop-filter:blur(8px)}
.langs button[aria-pressed="true"],.actions button.primary{background:var(--accent);color:#0b1020;border-color:transparent}
.layout{display:grid;grid-template-columns:1fr;gap:18px}.hero{min-height:190px}
.card{position:relative;background:#ffffff10;border:1px solid #ffffff22;border-radius:24px;padding:22px;backdrop-filter:blur(14px);box-shadow:0 24px 60px #0007;margin-top:18px}
.hero{position:relative;min-height:260px}
label{display:block;margin:14px 0;color:#cbd5e1;font-weight:650}label span{display:block;margin-bottom:6px}
input{width:100%;padding:13px 14px;border-radius:14px;border:1px solid #334155;background:#0b1120;color:#fff;font-size:1.05rem}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.metrics{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin-top:16px}
.metric{background:#0b1120aa;border:1px solid #ffffff1c;border-radius:18px;padding:16px;min-width:0}
.metric span{color:#94a3b8;display:block;overflow-wrap:anywhere}.metric strong{font-size:1.65rem;display:block;margin-top:6px;color:var(--accent)}
.score{font-size:clamp(3rem,9vw,5.2rem);font-weight:900;line-height:1;color:var(--accent)}
.bar{height:14px;border-radius:999px;background:#1e293b;overflow:hidden;margin:14px 0}.bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,var(--accent),#fff);transition:width .45s}
.small{color:#94a3b8}.warn{border-left:4px solid var(--accent);padding-left:12px;color:#e2e8f0}
@media(max-width:760px){.layout{grid-template-columns:1fr}.hero-card{order:0}main{padding:18px 12px 34px}}
.curve{width:100%;height:auto}
</style></head><body><main>
<header><div><div class="slogan" data-i18n="slogan"></div><h1 data-i18n="title"></h1>
<p class="sub" data-i18n="subtitle"></p></div>
<nav class="langs" aria-label="Language">
<button data-lang="en" aria-pressed="true">EN</button><button data-lang="pt" aria-pressed="false">PT</button><button data-lang="es" aria-pressed="false">ES</button>
</nav></header>
<div class="layout">
<section class="card hero-card"><div class="hero" aria-hidden="true"><svg viewBox="0 0 320 190" class="curve"><path d="M10 15 C80 20 110 120 180 155 C230 178 280 182 312 184" fill="none" stroke="var(--accent)" stroke-width="6" stroke-linecap="round"/><line x1="10" y1="95" x2="312" y2="95" stroke="#475569" stroke-dasharray="5 6"/><text x="18" y="88" fill="#cbd5e1" font-size="14">50%</text></svg></div><p class="small">ARA 1661 · 127.0.0.1:16610</p></section>
<section class="card"><h2 data-i18n="inputs"></h2><label><span data-i18n="in0"></span><input id="in0" type="number" step="any" value="100"></label>
<label><span data-i18n="in1"></span><input id="in1" type="number" step="any" value="6"></label>
<label><span data-i18n="in2"></span><input id="in2" type="number" step="any" value="12"></label>
<div class="actions"><button class="primary" id="run" data-i18n="run"></button>
<button id="demoBtn" data-i18n="demo"></button></div></section>
</div>
<section class="card"><h2 data-i18n="result"></h2>
<div class="score" id="score">-</div><div class="small"><span data-i18n="score"></span> · <span data-i18n="verdict"></span>: <strong id="verdict">-</strong></div>
<div class="bar"><i id="barFill"></i></div>
<div class="metrics"><div class="metric"><span data-i18n="m0"></span><strong id="m0">-</strong></div>
<div class="metric"><span data-i18n="m1"></span><strong id="m1">-</strong></div>
<div class="metric"><span data-i18n="m2"></span><strong id="m2">-</strong></div></div>
<p class="warn" data-i18n="disclaimer"></p><p class="small" data-i18n="privacy"></p></section>
</main>
<script>
const I18N={"en": {"run": "Analyze", "demo": "Load demo", "result": "Result", "score": "Score", "low": "Needs attention", "mid": "Reasonable", "high": "Strong", "privacy": "Local and private: runs only on 127.0.0.1, no cloud, no telemetry, zero dependencies.", "inputs": "Your inputs", "verdict": "Reading", "title": "Pharmacology Basics Notebook", "subtitle": "Dose, half-life and clearance explained — not medical advice", "slogan": "Watch a dose halve, then halve again.", "in0": "Initial amount (mg)", "in1": "Half-life (hours)", "in2": "Elapsed time (hours)", "m0": "Remaining (mg)", "m1": "Eliminated (%)", "m2": "Hours until below 10%", "disclaimer": "Educational pharmacology arithmetic only, NOT medical advice: never dose, stop or change medication based on this tool."}, "pt": {"run": "Analisar", "demo": "Carregar demo", "result": "Resultado", "score": "Pontuação", "low": "Precisa de atenção", "mid": "Razoável", "high": "Forte", "privacy": "Local e privado: roda só em 127.0.0.1, sem nuvem, sem telemetria, zero dependências.", "inputs": "Suas entradas", "verdict": "Leitura", "title": "Caderno de Farmacologia Básica", "subtitle": "Dose, meia-vida e eliminação explicadas — não é orientação médica", "slogan": "Veja uma dose cair pela metade, e de novo.", "in0": "Quantidade inicial (mg)", "in1": "Meia-vida (horas)", "in2": "Tempo decorrido (horas)", "m0": "Restante (mg)", "m1": "Eliminado (%)", "m2": "Horas até ficar abaixo de 10%", "disclaimer": "Apenas aritmética farmacológica educativa, NÃO é orientação médica: nunca dose, interrompa ou mude medicação com base nesta ferramenta."}, "es": {"run": "Analizar", "demo": "Cargar demo", "result": "Resultado", "score": "Puntuación", "low": "Necesita atención", "mid": "Razonable", "high": "Fuerte", "privacy": "Local y privado: funciona solo en 127.0.0.1, sin nube, sin telemetría, cero dependencias.", "inputs": "Tus entradas", "verdict": "Lectura", "title": "Cuaderno de Farmacología Básica", "subtitle": "Dosis, vida media y eliminación explicadas — no es consejo médico", "slogan": "Mira una dosis reducirse a la mitad, y otra vez.", "in0": "Cantidad inicial (mg)", "in1": "Vida media (horas)", "in2": "Tiempo transcurrido (horas)", "m0": "Restante (mg)", "m1": "Eliminado (%)", "m2": "Horas hasta bajar del 10%", "disclaimer": "Solo aritmética farmacológica educativa, NO es consejo médico: nunca dosifiques, interrumpas ni cambies medicación con esta herramienta."}};
const KEYS=["dose_mg", "half_life_hours", "elapsed_hours"], DEMO=[100, 6, 12];
let lang=localStorage.getItem("ara1661-lang")||"en";
if(!I18N[lang])lang="en";
let last={"metrics": [25.0, 75.0, 7.9316], "score": 75.0};
function verdictKey(s){return s>=70?"high":(s>=40?"mid":"low")}
function render(r){last=r;document.getElementById("score").textContent=r.score.toFixed(1);
document.getElementById("barFill").style.width=Math.max(0,Math.min(100,r.score))+"%";
r.metrics.forEach((v,i)=>{document.getElementById("m"+i).textContent=v.toFixed(2)});
document.getElementById("verdict").textContent=I18N[lang][verdictKey(r.score)];}
function apply(l){lang=l;document.documentElement.lang=(l==="pt"?"pt-BR":l);
localStorage.setItem("ara1661-lang",l);
document.querySelectorAll("[data-i18n]").forEach(e=>{e.textContent=I18N[l][e.dataset.i18n]||e.dataset.i18n});
document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===l)));
render(last);}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>apply(b.dataset.lang)));
async function analyze(){const payload={};KEYS.forEach((k,i)=>payload[k]=parseFloat(document.getElementById("in"+i).value));
const r=await fetch("/api/analyze",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
render(await r.json());}
document.getElementById("run").addEventListener("click",analyze);
document.getElementById("demoBtn").addEventListener("click",async()=>{
KEYS.forEach((k,i)=>document.getElementById("in"+i).value=DEMO[i]);
const r=await fetch("/api/demo");render(await r.json());});
apply(lang);
</script></body></html>
`;
