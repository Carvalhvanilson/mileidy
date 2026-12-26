const WHATSAPP = "244927310539";

/* ===== PREÇOS DAS PERUCAS =====
   Escreva o preço entre as aspas de "preco". Exemplo: preco: "85.000 Kz"
   Se ficar vazio, o site mostra "Preço sob consulta". */
const PERUCAS = [
  { img:"prata",      nome:"Lisa prateada",        tipo:"Coloridas", preco:"13.000 kzs" }, // preço aqui
  { img:"duas-cores", nome:"Platinado com preto",  tipo:"Coloridas", preco:"12.000 kzs" }, // preço aqui
  { img:"ruiva",      nome:"Lisa Ruivo",           tipo:"Coloridas", preco:"13.000" }, // preço aqui
  { img:"castanha",   nome:"Lisa cor de mel",      tipo:"Coloridas", preco:"12.500 kzs" }, // preço aqui
  { img:"lisa",       nome:"Yaki natural longa",   tipo:"Lisas",     preco:"17.000 kzs" }, // preço aqui
  { img:"bob",        nome:"Chanel",               tipo:"Lisas",     preco:"10.500 kzs" }, // preço aqui
  { img:"ondulada",   nome:"Ondulada longo",       tipo:"Onduladas", preco:"15.000 kzs" }, // preço aqui
  { img:"mechas",     nome:"Ondulada com mechas",  tipo:"Onduladas", preco:"10.000 kzs" }, // preço aqui
  { img:"manequim",   nome:"Ondulada com mechas",  tipo:"Onduladas", preco:"10.000 kzs" },  // preço aqui
  { img: "preta",     nome:"Aplicação de costura", tipoo:"Onduladas",preco:"13.500 kzs" },
  { img: "mel",       nome:"Aplicação com mel",    tipo:"Onduladas", preco:"15.000 kzs" }
];

const $ = s => document.querySelector(s);
const wa = msg => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(a.dataset.wa); a.target = "_blank"; });

function mostrar(filtro) {
  $("#grelha").innerHTML = PERUCAS.filter(p => filtro === "Todas" || p.tipo === filtro).map(p => `
    <article>
      <div class="quadro"><img src="img/${p.img}.jpg" alt="Peruca ${p.nome}" loading="lazy"></div>
      <h3>${p.nome}</h3>
      <p class="preco">${p.preco || "Preço sob consulta"}</p>
      <a class="botao" target="_blank" href="${wa("Olá! Tenho interesse na peruca " + p.nome)}">Encomendar</a>
    </article>`).join("");
  document.querySelectorAll("#filtros button").forEach(b => b.setAttribute("aria-pressed", b.textContent === filtro));
  revelar("#grelha article");
}
["Todas","Lisas","Onduladas","Coloridas"].forEach(f => {
  const b = document.createElement("button");
  b.textContent = f; b.onclick = () => mostrar(f); $("#filtros").append(b);
});
mostrar("Todas");

// Ampliar fotografia
$("#grelha").onclick = e => {
  if (e.target.tagName !== "IMG") return;
  $("#zoom img").src = e.target.src; $("#zoom img").alt = e.target.alt; $("#zoom").showModal();
};
$("#zoom button").onclick = () => $("#zoom").close();

// Menu no telemóvel
$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("aberto"));
$("#nav").onclick = () => { $("#nav").classList.remove("aberto"); $("#menu").setAttribute("aria-expanded", false); };

// Marcação
const form = $("#form");
document.querySelectorAll("#servicos li").forEach(li => form.servico.add(new Option(li.textContent)));
form.data.min = new Date().toLocaleDateString("sv");
form.onsubmit = e => {
  e.preventDefault();
  const d = new FormData(form);
  const data = d.get("data").split("-").reverse().join("/");
  window.open(wa(`Olá! Sou ${d.get("nome")} (${d.get("telefone")}). Quero marcar: ${d.get("servico")}, dia ${data}.`), "_blank");
};

// ===== Animações =====
function revelar(seletor) {
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visivel"); obs.unobserve(e.target); }
  }), { threshold: .1 });
  document.querySelectorAll(seletor).forEach((el, i) => {
    el.classList.add("revelar");
    el.style.transitionDelay = (i % 4) * 90 + "ms";
    obs.observe(el);
    // depois de aparecer, o efeito ao passar o rato fica sem atraso
    el.addEventListener("transitionend", () => el.style.transitionDelay = "0ms", { once: true });
  });
}
revelar("h2, li, #form");

// Faixa de serviços em movimento
const texto = [...document.querySelectorAll("#servicos li")].map(li => li.textContent + " ✦ ").join("");
$(".faixa div").textContent = texto + texto;

// Brilhos a subir no topo
for (let i = 0; i < 18; i++) {
  const s = document.createElement("i");
  s.textContent = "✦";
  s.style.cssText = `left:${Math.random()*100}%;font-size:${10+Math.random()*16}px;animation-duration:${5+Math.random()*6}s;animation-delay:${Math.random()*6}s`;
  $(".brilhos").append(s);
}

// Barra de progresso
addEventListener("scroll", () => {
  $("#barra").style.width = scrollY / (document.documentElement.scrollHeight - innerHeight) * 100 + "%";
}, { passive: true });

// ===== Galeria de vídeos (mude os títulos aqui) =====
const VIDEOS = [
  ["lisa-costas", "Liso comprido"],
  ["trancas", "Tranças com cachos"],
  ["ondulada", "Ondas soltas"],
  ["aplicacao", "Aplicação e acabamento"],
  ["cacheada", "Cachos nas pontas"],
  ["onduladas", "Aplicação"],
  ["lisa", "Aplicação lisa"],
];
const media = f => "videos/" + f;
function galeria() {
  $("#galeria").innerHTML = VIDEOS.map(([v, t]) => `
    <figure><video controls muted playsinline preload="none" aria-label="${t}" poster="${media(v + ".jpg")}" src="${media(v + ".mp4")}"></video><p>${t}</p></figure>`).join("");
  revelar("#galeria figure");
}
document.addEventListener("DOMContentLoaded", galeria);
// só um vídeo toca de cada vez
document.addEventListener("play", e => {
  document.querySelectorAll("video").forEach(v => { if (v !== e.target) v.pause(); });
}, true);

// ===== REDES SOCIAIS: cole aqui o link das páginas do salão =====
const FACEBOOK = "https://www.facebook.com/"; // link do Facebook
const TIKTOK = "https://www.tiktok.com/";     // link do TikTok
$("#facebook").href = "https://www.facebook.com/share/1ctyreNomj/?mibextid=wwXIfr";
$("#tiktok").href = "https://www.tiktok.com/@m9528530?_r=1&_t=ZS-9CV501T1EJQ";
