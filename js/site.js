/* =========================================================
   Site de Verson : éléments communs à toutes les pages
   (barre du haut, en-tête, menu, info mairie, barre mobile, pied de page)
   + petits modules activés par des attributs data-… dans les pages.
   Chaque page n'écrit que son <main>. Pour une page dans un sous-dossier :
   <html lang="fr" data-racine="../">
   ========================================================= */
(() => {
const R = document.documentElement.dataset.racine || "";

/* Contenus publiés depuis l'administration (admin/).
   Démo sans serveur : ils sont gardés dans ce navigateur (localStorage) et remplacent ceux de donnees.js.
   Version en ligne : admin/api.php réécrit directement js/donnees.js, ce bloc ne trouve alors rien. */
let MEDIAS = {};
try {
  const pub = JSON.parse(localStorage.getItem("verson-contenus") || "null");
  if (pub && pub.donnees) Object.assign(window.VERSON, pub.donnees);
  MEDIAS = JSON.parse(localStorage.getItem("verson-medias") || "{}");
} catch (e) { /* stockage indisponible : on garde donnees.js */ }
window.VERSON.actus = (window.VERSON.actus || []).filter(a => !a.brouillon);
window.VERSON.pages = (window.VERSON.pages || []).filter(p => !p.brouillon);
window.VERSON.pages.forEach(p => {
  const r = window.ARBO.rubriques.find(x => x.titre === p.rubrique);
  if (r && !r.pages.some(x => x.lien === "page.html?id=" + p.id)) r.pages.push({ titre: p.titre, lien: "page.html?id=" + p.id, mots: p.intro || "" });
});

const A = window.ARBO, D = window.VERSON;
document.documentElement.classList.add("js");

/* ---------- Outils ---------- */
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const url = l => /^(https?:|mailto:|tel:|#)/.test(l) ? l : R + l;
const ext = p => p.externe ? ' target="_blank" rel="noopener"' : "";
const sansAccent = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
const IC = {
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  doc: '<path d="M6 3h9l4 4v14H6z M14 3v5h5 M9 12h7M9 16h7"/>',
  ecole: '<path d="M3 9l9-5 9 5-9 5z M7 11v5c3 2 7 2 10 0v-5"/>',
  carte: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  salle: '<path d="M3 21h18M5 21V10h14v11M3 10l9-6 9 6M8 13v5M12 13v5M16 13v5"/>',
  bus: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 21v-3M16 21v-3"/><circle cx="8.5" cy="14.5" r="1"/><circle cx="15.5" cy="14.5" r="1"/>',
  feuille: '<path d="M5 19C5 9 11 5 20 4c-1 9-5 15-15 15z M5 19l8-8"/>',
  sport: '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 5h-5L8 10z"/>',
  livre: '<path d="M4 5c3-1 6-1 8 1 2-2 5-2 8-1v14c-3-1-6-1-8 1-2-2-5-2-8-1z M12 6v14"/>',
  loupe: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 15-5 16 0"/>',
  tel: '<path d="M6 3l3 1 1 4-2 1c1 3 3 5 6 6l1-2 4 1 1 3c-1 2-3 3-5 2C9 17 6 13 5 8 4 6 4 4 6 3z"/>',
  horloge: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  pin: '<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  etoile: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
  fleche: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  retour: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  haut: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  journal: '<path d="M4 5h13v15H6a2 2 0 01-2-2z M17 9h3v9a2 2 0 01-2 2 M7 9h7M7 13h7M7 16h4"/>',
  famille: '<circle cx="8" cy="6" r="2.5"/><circle cx="16" cy="6" r="2.5"/><circle cx="12" cy="12" r="2"/><path d="M4 20v-6a4 4 0 018 0 M12 20v-4 M12 14a4 4 0 018 0v6"/>',
  asso: '<circle cx="8" cy="9" r="3"/><circle cx="16" cy="9" r="3"/><path d="M2 20c1-4 11-4 12 0 M10 20c1-4 11-4 12 0"/>',
  menuc: '<path d="M7 3v8M5 3v4a2 2 0 004 0V3M7 11v10M16 3c-2 0-3 3-3 6s1 4 3 4v8"/>',
  emploi: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5h8v2M3 12h18"/>',
  alerte: '<path d="M12 3l10 18H2z M12 10v5M12 18v.5"/>',
  maison: '<path d="M3 11l9-7 9 7 M5 10v10h14V10 M10 20v-6h4v6"/>',
  sortie: '<path d="M3 7h18v3a2 2 0 000 4v3H3v-3a2 2 0 000-4z M9 7v10"/>',
  mairie: '<path d="M2 21h20 M4 21V10h16v11 M2 10l10-6 10 6 M7 13v5M10.5 13v5M13.5 13v5M17 13v5"/>',
  fb: '<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  wa: '<path d="M4 20l1.5-4A8 8 0 1112 20a8 8 0 01-4-1z M9 9c0 3 3 6 6 6l1-2-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2z"/>',
  insta: '<rect x="4" y="4" width="16" height="16" rx="5"/><circle cx="12" cy="12" r="3.5"/><circle cx="17" cy="7" r=".5"/>',
  yt: '<rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10 9l5 3-5 3z"/>',
  fermer: '<path d="M5 5l14 14M19 5L5 19"/>',
  reduire: '<path d="M6 12h12"/>',
  coche: '<path d="M5 12l5 5 9-10"/>',
  upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
  telecharger: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>',
  velo: '<circle cx="6" cy="16" r="4"/><circle cx="18" cy="16" r="4"/><path d="M6 16l4-8h6l2 8 M10 8l3 8 M14 5h3"/>',
  coeur: '<path d="M12 20s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z"/>',
  photo: '<rect x="3" y="6" width="18" height="14" rx="3"/><circle cx="12" cy="13" r="3.5"/><path d="M8 6l2-3h4l2 3"/>',
  boutique: '<path d="M4 9l1-5h14l1 5 M4 9v11h16V9 M4 9c0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0 0 2 4 2 4 0 M10 20v-5h4v5"/>',
  cle: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9 M17 6l3 3 M15 8l2 2"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  chantier: '<path d="M3 21h18 M6 21l4-14h4l4 14 M8 14h8 M9 10h6"/>'
};
// Image ou document : nom simple = img/photos/…, chemin = depuis la racine, media:… = envoyé depuis l'admin (démo)
const media = p => p.startsWith("media:") ? (MEDIAS[p.slice(6)] || {}).src || "" : /^(data:|https?:)/.test(p) ? p : p.includes("/") ? R + p : R + "img/photos/" + p;
const ico = (k, cls = "") => `<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[k] || ""}</svg>`;

/* Mairie ouverte / fermée, calculé depuis les horaires de donnees.js */
const hTxt = h => { const m = Math.round((h % 1) * 60); return Math.floor(h) + "h" + (m ? String(m).padStart(2, "0") : ""); };
const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
function etatMairie(d = new Date()) {
  const H = D.mairie.horaires, h = d.getHours() + d.getMinutes() / 60, j = d.getDay();
  const auj = H[j] || [];
  const cr = auj.find(([a, b]) => h >= a && h < b);
  if (cr) return { ouvert: true, court: "Mairie ouverte", detail: "Ferme à " + hTxt(cr[1]) };
  const suite = auj.find(([a]) => a > h);
  if (suite) return { ouvert: false, court: "Mairie fermée", detail: "Ouvre à " + hTxt(suite[0]) };
  for (let k = 1; k <= 7; k++) {
    const jj = (j + k) % 7;
    if (H[jj]) return { ouvert: false, court: "Mairie fermée", detail: "Ouvre " + (k === 1 ? "demain" : JOURS[jj]) + " à " + hTxt(H[jj][0][0]) };
  }
  return { ouvert: false, court: "Mairie fermée", detail: "" };
}
const plagesTxt = j => (D.mairie.horaires[j] || []).map(([a, b]) => hTxt(a) + "-" + hTxt(b)).join(" / ") || "Fermé";

/* Dates */
const MOIS = ["janv", "févr", "mars", "avr", "mai", "juin", "juil", "août", "sept", "oct", "nov", "déc"];
const MOIS_L = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const jour = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
const dateLongue = s => { const d = jour(s); return d.getDate() + " " + MOIS_L[d.getMonth()] + " " + d.getFullYear(); };
const couleur = t => D.themes[t] || "var(--bleu)";

const evtHTML = (e, j = 0) => { const d = jour(e.date); return `<li><a class="evt" href="${R}agenda.html#${e.date}" style="--c:${couleur(e.theme)};--j:${j}">
  <span class="date"><b>${String(d.getDate()).padStart(2, "0")}</b><small>${MOIS[d.getMonth()]}</small></span>
  <span class="infos"><h3>${esc(e.titre)}</h3><span class="lieu">${ico("pin")}${esc(e.lieu)}${e.heure ? " · " + esc(e.heure) : ""}</span></span>
  <span class="etiquette">${esc(e.theme)}</span></a></li>`; };
const actuHTML = (a, i = 0) => `<a class="carte-actu" href="${R}actus/article.html?id=${a.id}">
  <div class="photo" style="--p1:var(--bleu-clair);--p2:${["var(--bleu)", "var(--corail)", "var(--lagon)", "var(--rose)", "var(--marine)"][i % 5]}"><span class="soleil"></span>${a.photo ? `<img src="${esc(media(a.photo))}" alt="" loading="lazy">` : ""}</div>
  <div class="corps"><span><span class="etiquette">${esc(a.theme)}</span></span><h3>${esc(a.titre)}</h3><time datetime="${a.date}">${dateLongue(a.date)}</time></div></a>`;

window.V = { esc, ico, url, etatMairie, evtHTML, actuHTML, dateLongue, jour, couleur, sansAccent, R };

/* =========================================================
   1. Gabarit commun
   ========================================================= */
const etat = etatMairie();
const main = document.querySelector("main");
if (main && !main.id) main.id = "contenu";

const haut = `<a class="sr" href="#contenu" onfocus="this.classList.remove('sr')" onblur="this.classList.add('sr')">Aller au contenu</a>
<header class="entete"><div class="conteneur">
  <a class="logo" href="${R}index.html"><img src="${R}img/logo/Logo%20color%C3%A9%20sans%20fond.png" alt="Verson, retour à l'accueil" width="64" height="62"><span>Site officiel de la ville de Verson</span></a>
  <button class="btn-menu" id="ouvrir" aria-controls="menu" aria-expanded="false">
    <svg viewBox="0 0 24 24" aria-hidden="true"><g class="loupe"><circle cx="7.5" cy="8" r="4.5"/><path d="M10.8 11.3l2.7 2.7"/></g><g class="traits"><path d="M15.5 5.5h6M15.5 10.5h6"/></g><g class="base"><path d="M3 19h18"/></g></svg>Menu
  </button>
</div></header>`;

const reseaux = `<a href="https://www.facebook.com/VilleVerson" aria-label="Facebook" target="_blank" rel="noopener">${ico("fb")}</a><a href="https://www.whatsapp.com/channel/" aria-label="Chaîne WhatsApp" target="_blank" rel="noopener">${ico("wa")}</a><a href="https://www.instagram.com/" aria-label="Instagram" target="_blank" rel="noopener">${ico("insta")}</a>`;
const bas = `<footer class="pied"><div class="conteneur">
  <img src="${R}img/logo/Logo%20blanc%20sans%20fond.png" alt="Ville de Verson" width="110" height="107">
  <div><h2>Mairie de Verson</h2><p>${esc(D.mairie.adresse)}<br><a href="tel:${D.mairie.telLien}">${esc(D.mairie.tel)}</a><br>Lun.-ven. ${plagesTxt(1)}</p></div>
  <ul><li><a href="${R}contact.html">Contact</a></li><li><a href="${R}mentions-legales.html">Mentions légales</a></li><li><a href="${R}accessibilite.html">Accessibilité</a></li><li><a href="${R}plan-du-site.html">Plan du site</a></li></ul>
  <div><h2>Suivez-nous</h2><div class="reseaux">${reseaux}</div></div>
</div></footer>

<div class="menu" id="menu" role="dialog" aria-modal="true" aria-label="Menu principal">
  <button class="fermer" id="fermer" aria-label="Fermer le menu"><svg viewBox="0 0 24 24" aria-hidden="true">${IC.fermer}</svg>Menu</button>
  <nav class="panneau" aria-label="Rubriques">
    <img class="logo-icone" src="${R}img/logo/Logo%20color%C3%A9%20fond%20sans%20arc%20cercle.png" alt="">
    <form class="recherche-menu" role="search" id="form-recherche" action="${R}recherche.html">
      <label for="q" class="sr">Rechercher sur le site</label>
      <input id="q" name="q" type="search" placeholder="Que recherchez-vous ?" autocomplete="off">
      <button aria-label="Lancer la recherche">${ico("loupe")}</button>
    </form>
    <ul class="rubs" id="rubs"></ul>
    <div class="reseaux-menu">${reseaux}</div>
  </nav>
  <div class="droite"><h2 id="titre-droite"></h2><a class="plus tout" id="lien-tout" href="#"></a><div class="tuiles" id="tuiles"></div></div>
</div>

<aside class="mairie-box" aria-label="Accueil de la mairie">
  <button class="reduire" aria-label="Réduire">${ico("reduire")}</button>
  <h2><i class="point ${etat.ouvert ? "ouvert" : ""}"></i>${etat.ouvert ? "La mairie est ouverte" : "La mairie est fermée"}</h2>
  <p>${etat.detail} · ${esc(D.mairie.adresse.split(",")[0])}</p>
  <div class="actions"><a class="btn" href="${D.mairie.itineraire}" target="_blank" rel="noopener">Itinéraire</a><a class="plus" href="${R}mairie/horaires-contact.html">Tous les horaires ${ico("fleche")}</a></div>
</aside>
<button class="mairie-pastille" aria-label="${etat.court} : afficher les informations">
  <i class="point ${etat.ouvert ? "ouvert" : ""}"></i>${ico("horloge")}<span class="txt">${etat.court}</span>
</button>

<nav class="barre-bas" aria-label="Accès rapides">
  <button id="ouvrir-bas" aria-controls="menu" aria-expanded="false"><span class="duo">${ico("menu")}${ico("loupe")}</span>Menu</button>
  <a href="${R}agenda.html">${ico("cal")}Agenda</a>
  <button id="btn-mairie" aria-controls="feuille-mairie" aria-expanded="false">${ico("mairie")}<i class="point ${etat.ouvert ? "ouvert" : ""}"></i>Mairie</button>
</nav>
<div class="voile" id="voile"></div>
<section class="feuille-mairie" id="feuille-mairie" aria-label="Infos mairie">
  <h2><i class="point ${etat.ouvert ? "ouvert" : ""}"></i>${etat.court}</h2>
  <p class="auj">${etat.detail} · Aujourd'hui ${plagesTxt(new Date().getDay())}</p>
  <table>${[1, 2, 3, 4, 5, 6].map(j => `<tr class="${j === new Date().getDay() ? "auj" : ""}"><th>${JOURS[j][0].toUpperCase() + JOURS[j].slice(1)}</th><td>${plagesTxt(j)}</td></tr>`).join("")}</table>
  <div class="actions"><a class="btn" href="tel:${D.mairie.telLien}">${ico("tel")}Appeler</a><a class="btn nuit" href="${D.mairie.itineraire}" target="_blank" rel="noopener">${ico("pin")}Itinéraire</a></div>
</section>
<button class="haut" aria-label="Revenir en haut de la page">${ico("haut")}</button>`;

document.body.insertAdjacentHTML("afterbegin", haut);
document.body.insertAdjacentHTML("beforeend", bas);
document.querySelector('link[rel=icon]') || document.head.insertAdjacentHTML("beforeend", `<link rel="icon" type="image/png" href="${R}img/logo/favicon.png">`);

/* En-tête qui se resserre, box mairie qui se replie, bouton haut de page */
const entete = document.querySelector(".entete"), btnHaut = document.querySelector(".haut");
let replieManuel = null;
const auScroll = () => {
  const y = scrollY;
  entete.classList.toggle("colle", y > 40);
  btnHaut.classList.toggle("visible", y > 900);
  if (replieManuel === null) document.body.classList.toggle("replie", y > 160);
  // accueil : carrousel plein écran qui redevient une carte en défilant
  // une fois la carte en place, elle y reste : en remontant, le carrousel ne repasse pas en plein écran
  if (document.body.classList.contains("accueil") && !document.body.classList.contains("carte-fixee")) {
    const p = Math.min(1, y / (innerHeight * 0.35));
    if (p >= 1) document.body.classList.add("carte-fixee");
    document.documentElement.style.setProperty("--p", p.toFixed(3));
    document.body.classList.toggle("passe", p >= 0.6);
  }
};
addEventListener("scroll", auScroll, { passive: true }); auScroll();
document.querySelector(".mairie-box .reduire").onclick = () => { replieManuel = true; document.body.classList.add("replie"); };
document.querySelector(".mairie-pastille").onclick = () => { replieManuel = false; document.body.classList.remove("replie"); };
btnHaut.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

/* Feuille « Mairie » de la barre mobile */
const feuille = document.getElementById("feuille-mairie"), voile = document.getElementById("voile"), bM = document.getElementById("btn-mairie");
const basculerFeuille = o => { feuille.classList.toggle("ouverte", o); voile.classList.toggle("visible", o); bM.setAttribute("aria-expanded", o); };
bM.onclick = () => basculerFeuille(!feuille.classList.contains("ouverte"));
voile.onclick = () => basculerFeuille(false);

/* =========================================================
   2. Menu plein écran (repère : étoile du drapeau du Sénégal)
   ========================================================= */
{
  const menu = document.getElementById("menu"), rubs = document.getElementById("rubs"), tuiles = document.getElementById("tuiles");
  const titre = document.getElementById("titre-droite"), tout = document.getElementById("lien-tout"), q = document.getElementById("q");
  const mobile = matchMedia("(max-width:800px)");
  const fonds = ["var(--bleu)", "var(--corail)", "var(--lagon)", "var(--rose)", "var(--marine)"];
  const ICR = { "doc": ["doc", "ecole", "ecole", "salle", "salle", "coeur", "alerte"], "maison": ["famille", "feuille", "velo", "boutique", "cle"], "sortie": ["cal", "livre", "sport", "asso", "salle"], "mairie": ["horloge", "user", "doc", "chantier"], "journal": ["journal", "livre", "mail", "photo"] };
  // rubrique de la page en cours : celle dont un lien correspond à l'adresse
  const ici = location.pathname.replace(/\\/g, "/");
  let actif = Math.max(0, A.rubriques.findIndex(r => [r.lien, ...r.pages.map(p => p.lien)].some(l => ici.endsWith("/" + l) || ici.endsWith(l))));
  rubs.innerHTML = A.rubriques.map((r, i) => `<li style="--i:${i + 2}">
      <button data-i="${i}" aria-expanded="false" aria-current="${i === actif}"><span class="etoile" aria-hidden="true"></span><span>${esc(r.titre)}</span></button>
      <ul class="sous">${r.pages.map(p => `<li><a href="${url(p.lien)}"${ext(p)}>${esc(p.titre)}</a></li>`).join("")}<li><a href="${url(r.lien)}"><b>Toute la rubrique</b></a></li></ul></li>`).join("");
  const btns = [...rubs.querySelectorAll("button")];
  const tuile = (p, r, i, k) => `<a class="tuile" href="${url(p.lien)}"${ext(p)} style="--j:${i};--fond:${fonds[(i + k) % 5]}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[(ICR[r.icone] || [])[i] || r.icone]}</svg><span>${esc(p.titre)}${p.rub ? `<small>${esc(p.rub)}</small>` : ""}</span></a>`;
  const marquer = i => btns.forEach(b => b.setAttribute("aria-current", b.dataset.i == i));
  let tS, tH, verrou = null, montre = -1;
  const montrer = (i, force) => {
    if (i === montre && !force) return;
    montre = actif = i; const r = A.rubriques[i];
    marquer(i);
    const html = r.pages.map((p, j) => tuile(p, r, j, i)).join("");
    const poser = () => { tuiles.classList.remove("sortie"); tuiles.innerHTML = html; titre.textContent = r.titre; tout.innerHTML = "Voir toute la rubrique " + ico("fleche"); tout.href = url(r.lien);
      titre.classList.remove("anim"); void titre.offsetWidth; titre.classList.add("anim"); };
    clearTimeout(tS);
    if (force || !tuiles.children.length) return poser();
    tuiles.classList.add("sortie"); tS = setTimeout(poser, 160);
  };
  const chercher = () => {
    const t = sansAccent(q.value.trim());
    menu.classList.toggle("recherche-active", !!t);
    if (!t) return montrer(actif, true);
    const res = resultats(t).slice(0, 12);
    titre.textContent = res.length ? `Résultats pour « ${q.value.trim()} »` : `Aucun résultat pour « ${q.value.trim()} »`;
    tout.innerHTML = res.length ? "Tous les résultats " + ico("fleche") : ""; tout.href = R + "recherche.html?q=" + encodeURIComponent(q.value.trim());
    tuiles.innerHTML = res.length ? res.map((p, j) => tuile(p, p.r, j, p.i)).join("") : '<p class="vide">Essayez « école », « salle » ou « agenda ».</p>';
  };
  let dernier = null;
  const ouvrir = () => {
    dernier = document.activeElement; verrou = null;
    btns.forEach(x => x.classList.remove("verrou"));
    montrer(actif, true);
    menu.classList.add("ouvert"); document.body.style.overflow = "hidden";
    // la croix se place exactement à l'endroit du bouton « Menu » (mesuré une fois la page bloquée)
    const b = document.getElementById("ouvrir").getBoundingClientRect(), f = document.getElementById("fermer");
    if (!mobile.matches && b.width && b.bottom > 0) Object.assign(f.style, { top: b.top + "px", left: b.left + "px", width: b.width + "px", height: b.height + "px", right: "auto" });
    else f.removeAttribute("style");
    ["ouvrir", "ouvrir-bas"].forEach(id => document.getElementById(id).setAttribute("aria-expanded", "true"));
    basculerFeuille(false);
    if (!mobile.matches) setTimeout(() => q.focus(), 60);
  };
  const fermer = () => {
    menu.classList.remove("ouvert"); document.body.style.overflow = "";
    ["ouvrir", "ouvrir-bas"].forEach(id => document.getElementById(id).setAttribute("aria-expanded", "false"));
    dernier && dernier.focus && dernier.focus();
  };
  rubs.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    const i = +b.dataset.i;
    if (mobile.matches) { const o = b.getAttribute("aria-expanded") !== "true"; btns.forEach(x => x.setAttribute("aria-expanded", "false")); b.setAttribute("aria-expanded", o); }
    else { verrou = verrou === i ? null : i; btns.forEach(x => x.classList.toggle("verrou", +x.dataset.i === verrou)); }
    clearTimeout(tH); montrer(i);
  });
  rubs.addEventListener("mouseover", e => {
    const b = e.target.closest("button");
    if (b && !mobile.matches && !q.value && verrou === null) { marquer(+b.dataset.i); clearTimeout(tH); tH = setTimeout(() => montrer(+b.dataset.i), 130); }
  });
  rubs.addEventListener("focusin", e => { const b = e.target.closest("button"); if (b && !mobile.matches && !q.value && verrou === null) montrer(+b.dataset.i); });
  q.addEventListener("input", chercher);
  document.getElementById("ouvrir").onclick = ouvrir;
  document.getElementById("ouvrir-bas").onclick = () => menu.classList.contains("ouvert") ? fermer() : ouvrir();
  document.getElementById("fermer").onclick = fermer;
  document.addEventListener("keydown", e => { if (e.key === "Escape") { if (menu.classList.contains("ouvert")) fermer(); basculerFeuille(false); } });
  // piège du focus dans le menu ouvert
  menu.addEventListener("keydown", e => {
    if (e.key !== "Tab") return;
    const f = [...menu.querySelectorAll("a[href],button,input")].filter(x => x.offsetParent);
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); }
    else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); }
  });
}

/* Recherche : pages de l'arborescence + agenda + actualités */
function resultats(t) {
  const res = [], mots = t.split(/\s+/);
  const ok = s => mots.every(m => sansAccent(s).includes(m));
  A.rubriques.forEach((r, i) => {
    if (ok(r.titre)) res.push({ titre: r.titre, lien: r.lien, rub: "Rubrique", r, i, score: 3 });
    r.pages.forEach(p => { if (ok(p.titre + " " + (p.mots || "") + " " + r.titre)) res.push({ ...p, rub: r.titre, r, i, score: ok(p.titre) ? 2 : 1 }); });
  });
  D.evenements.forEach(e => { if (ok(e.titre + " " + e.lieu + " " + e.theme)) res.push({ titre: e.titre, lien: "agenda.html#" + e.date, rub: "Agenda · " + dateLongue(e.date), r: A.rubriques[2], i: 2, score: 1 }); });
  D.actus.forEach(a => { if (ok(a.titre + " " + a.theme + " " + a.chapo)) res.push({ titre: a.titre, lien: "actus/article.html?id=" + a.id, rub: "Actualité · " + dateLongue(a.date), r: A.rubriques[4], i: 4, score: 1 }); });
  const vus = new Set();
  return res.sort((a, b) => b.score - a.score).filter(x => !vus.has(x.lien) && vus.add(x.lien));
}

/* =========================================================
   3. Modules de page (activés par data-module="…")
   ========================================================= */
const M = {};

// Carrousel de photos de l'accueil (fondu enchaîné toutes les 6 secondes)
M.carrousel = el => {
  const imgs = [...el.querySelectorAll(".heros-fond")], leg = el.querySelector(".legende-photo");
  if (imgs.length < 2) return;
  const pts = el.querySelector(".carrousel-points");
  pts.innerHTML = imgs.map((im, k) => `<button aria-label="Photo ${k + 1} : ${esc(im.dataset.legende || "")}" aria-current="${k === 0}"></button>`).join("");
  let k = 0, t;
  const aller = n => {
    imgs[k].classList.remove("actif"); k = (n + imgs.length) % imgs.length; imgs[k].classList.add("actif");
    leg && (leg.textContent = "Photo : " + (imgs[k].dataset.legende || ""));
    [...pts.children].forEach((b, j) => b.setAttribute("aria-current", j === k));
    clearInterval(t); t = setInterval(() => aller(k + 1), 6000);
  };
  pts.addEventListener("click", e => { const b = e.target.closest("button"); if (b) aller([...pts.children].indexOf(b)); });
  aller(0);
};

// Titre du héros : chaque mot monte l'un après l'autre
M.mots = el => { el.innerHTML = el.textContent.trim().split(/\s+/).map((m, k) => `<span class="mot" style="--k:${k}">${esc(m)}</span>`).join(" "); };

// Listes générées depuis donnees.js
M["prochains-evts"] = el => { const n = +el.dataset.nombre || 3, auj = new Date(); auj.setHours(0, 0, 0, 0);
  el.innerHTML = D.evenements.filter(e => jour(e.fin || e.date) >= auj).slice(0, n).map(evtHTML).join(""); };
M["dernieres-actus"] = el => { const n = +el.dataset.nombre || 3, th = el.dataset.theme;
  el.innerHTML = D.actus.filter(a => !th || th.split(",").includes(a.theme)).slice(0, n).map(actuHTML).join(""); };

// Calendrier + liste d'événements filtrables (accueil, agenda, rubrique)
M.agenda = el => {
  const liste = el.querySelector(".evts"), cal = el.querySelector(".calendrier"), puces = el.querySelector(".puces");
  const auj = new Date(); auj.setHours(0, 0, 0, 0);
  const futurs = D.evenements.filter(e => jour(e.fin || e.date) >= auj);
  let theme = "Tout", jourChoisi = location.hash.slice(1) || null, vue = jourChoisi ? jour(jourChoisi) : new Date(auj);
  vue.setDate(1);
  const n = +el.dataset.nombre || 99;
  const dans = (e, s) => { const d = jour(s); return d >= jour(e.date) && d <= jour(e.fin || e.date); };
  const peindre = () => {
    let l = futurs.filter(e => theme === "Tout" || (theme === "Ce week-end" ? weekend(e) : e.theme === theme));
    if (jourChoisi) l = D.evenements.filter(e => dans(e, jourChoisi));
    liste.innerHTML = l.length ? l.slice(0, n).map(evtHTML).join("") : `<li class="rien">Pas d'événement ${jourChoisi ? "ce jour-là" : "dans cette catégorie pour l'instant"}.</li>`;
    if (cal) dessinerCal();
  };
  const weekend = e => { const s = new Date(auj); s.setDate(auj.getDate() + ((6 - auj.getDay() + 7) % 7)); const d2 = new Date(s); d2.setDate(s.getDate() + 1);
    return [s, d2].some(x => dans(e, x.getFullYear() + "-" + String(x.getMonth() + 1).padStart(2, "0") + "-" + String(x.getDate()).padStart(2, "0"))); };
  const iso = (y, m, d) => y + "-" + String(m + 1).padStart(2, "0") + "-" + String(d).padStart(2, "0");
  function dessinerCal() {
    const y = vue.getFullYear(), m = vue.getMonth(), nb = new Date(y, m + 1, 0).getDate(), dec = (new Date(y, m, 1).getDay() + 6) % 7;
    let cases = Array(dec).fill("<td></td>");
    for (let d = 1; d <= nb; d++) {
      const s = iso(y, m, d), a = D.evenements.some(e => dans(e, s)), today = s === iso(auj.getFullYear(), auj.getMonth(), auj.getDate());
      cases.push(`<td>${a ? `<button class="a-evt ${today ? "aujourdhui" : ""}" data-j="${s}" aria-pressed="${jourChoisi === s}" aria-label="${d} ${MOIS_L[m]} : voir les événements">${d}</button>` : `<span class="${today ? "aujourdhui" : ""}">${d}</span>`}</td>`);
    }
    while (cases.length % 7) cases.push("<td></td>");
    let rows = ""; for (let i = 0; i < cases.length; i += 7) rows += "<tr>" + cases.slice(i, i + 7).join("") + "</tr>";
    cal.innerHTML = `<div class="mois"><button data-m="-1" aria-label="Mois précédent">${ico("retour")}</button><strong aria-live="polite">${MOIS_L[m]} ${y}</strong><button data-m="1" aria-label="Mois suivant">${ico("fleche")}</button></div>
      <table><thead><tr>${["L", "M", "M", "J", "V", "S", "D"].map(x => `<th>${x}</th>`).join("")}</tr></thead><tbody>${rows}</tbody></table>
      <p class="aide">${jourChoisi ? `<button data-tout style="color:var(--bleu);font-weight:600;text-decoration:underline">Voir tous les événements</button>` : "Les jours en couleur ont un événement : cliquez pour le voir."}</p>`;
  }
  cal && cal.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.dataset.m) { vue.setMonth(vue.getMonth() + +b.dataset.m); dessinerCal(); }
    else if (b.dataset.j) { jourChoisi = jourChoisi === b.dataset.j ? null : b.dataset.j; peindre(); }
    else if ("tout" in b.dataset) { jourChoisi = null; peindre(); }
  });
  puces && puces.addEventListener("click", e => {
    const b = e.target.closest(".puce"); if (!b) return;
    theme = b.textContent.trim(); jourChoisi = null;
    puces.querySelectorAll(".puce").forEach(x => x.setAttribute("aria-pressed", x === b)); peindre();
  });
  peindre();
};

// Associations : recherche + filtre
M.assos = el => {
  const zone = el.querySelector(".fiches"), champ = el.querySelector("input"), n = +el.dataset.nombre || 99;
  const cols = { "Sport": "var(--rose)", "Culture et loisirs": "var(--corail)", "Nature": "var(--lagon)", "Solidarité": "var(--marine)", "Autres": "var(--lagon)" };
  zone.innerHTML = D.associations.map((a, i) => `<article class="fiche" style="--c:${cols[a.cat] || "var(--bleu)"}" ${i >= n ? "hidden data-cache" : ""}>
    <span class="rond">${ico("asso")}</span><h3>${esc(a.nom)}</h3><div class="bas"><span class="etiquette">${esc(a.cat)}</span><span>${esc(a.lieu)}</span></div></article>`).join("") + '<p class="rien" hidden>Aucune association ne correspond.</p>';
  champ.addEventListener("input", () => {
    const t = sansAccent(champ.value.trim()); let vus = 0;
    zone.querySelectorAll(".fiche").forEach((f, i) => { const ok = t ? sansAccent(f.textContent).includes(t) : i < n; f.hidden = !ok; if (ok) vus++; });
    zone.querySelector(".rien").hidden = !!vus;
  });
};

// Plan des équipements : la liste et les repères se répondent
M.plan = el => {
  const carte = el.querySelector(".plan-carte"), leg = el.querySelector(".plan-legende");
  const c = ["var(--bleu)", "var(--corail)", "var(--lagon)", "var(--rose)", "var(--marine)", "var(--bleu)"];
  carte.insertAdjacentHTML("beforeend", D.equipements.map((e, i) => `<button class="repere" data-i="${i}" style="--x:${e.x}%;--y:${e.y}%;--c:${c[i % 6]}" aria-label="${esc(e.nom)}">${ico("pin")}<span class="bulle-info">${esc(e.nom)}</span></button>`).join(""));
  leg.innerHTML = D.equipements.map((e, i) => `<li><button data-i="${i}" style="--c:${c[i % 6]}"><i></i><span>${esc(e.nom)}<small>${esc(e.lieu)}</small></span></button></li>`).join("");
  const allumer = i => el.querySelectorAll("[data-i]").forEach(b => b.classList.toggle("actif", b.dataset.i == i));
  el.addEventListener("mouseover", e => { const b = e.target.closest("[data-i]"); b && allumer(b.dataset.i); });
  el.addEventListener("click", e => { const b = e.target.closest("[data-i]"); b && allumer(b.dataset.i); });
  el.addEventListener("mouseleave", () => allumer(-1));
};

// Horaires détaillés (page contact)
M.horaires = el => { const j = new Date().getDay();
  el.innerHTML = "<tbody>" + [1, 2, 3, 4, 5, 6, 0].map(k => `<tr class="${k === j ? "auj" : ""}"><th scope="row">${JOURS[k][0].toUpperCase() + JOURS[k].slice(1)}</th><td>${plagesTxt(k)}</td></tr>`).join("") + "</tbody>"; };
M["etat-mairie"] = el => { el.innerHTML = `<i class="point ${etat.ouvert ? "ouvert" : ""}"></i> ${etat.court} · ${etat.detail}`; el.classList.toggle("ouvert", etat.ouvert); };

// Page de recherche
M.recherche = el => {
  const qq = new URLSearchParams(location.search).get("q") || "", champ = el.querySelector("input"), out = el.querySelector(".resultats"), titre = el.querySelector(".nb");
  const go = () => {
    const t = sansAccent(champ.value.trim());
    if (!t) { out.innerHTML = ""; titre.textContent = ""; return; }
    const r = resultats(t);
    titre.textContent = r.length ? r.length + " résultat" + (r.length > 1 ? "s" : "") : "Aucun résultat : essayez un autre mot (école, salle, agenda…)";
    const mk = s => esc(s).replace(new RegExp("(" + champ.value.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")", "ig"), "<mark>$1</mark>");
    out.innerHTML = r.map(x => `<li><a href="${url(x.lien)}"${ext(x)}><small>${esc(x.rub)}</small><br><b>${mk(x.titre)}</b></a></li>`).join("");
  };
  champ.value = qq; champ.addEventListener("input", go); go();
};

// Article d'actualité (?id=…)
M.article = el => {
  const a = D.actus.find(x => x.id === new URLSearchParams(location.search).get("id")) || D.actus[0];
  document.title = a.titre + " · Verson";
  el.querySelector("[data-titre]").textContent = a.titre;
  el.querySelector("[data-chapo]").textContent = a.chapo;
  el.querySelector("[data-meta]").innerHTML = `<span class="etiquette">${esc(a.theme)}</span> · Publié le ${dateLongue(a.date)}`;
  el.querySelector("[data-texte]").innerHTML = a.texte.map(p => `<p>${esc(p)}</p>`).join("");
  const ph = el.querySelector(".prose .photo");
  if (ph && a.photo) { ph.insertAdjacentHTML("beforeend", `<img src="${esc(media(a.photo))}" alt="${esc(a.legende || "")}">`); const lg = ph.querySelector(".legende"); lg && (lg.textContent = a.legende ? "Photo : " + a.legende : ""); }
  else if (ph) ph.hidden = true;
  const autres = el.querySelector("[data-autres]");
  autres && (autres.innerHTML = D.actus.filter(x => x !== a).slice(0, 3).map(actuHTML).join(""));
};

// Page créée depuis l'administration (page.html?id=…) : blocs titre, texte, image, bouton, document
M.page = el => {
  const id = new URLSearchParams(location.search).get("id"), p = D.pages.find(x => x.id === id);
  if (!p) { el.querySelector("[data-titre]").textContent = "Page introuvable"; el.querySelector("[data-contenu]").innerHTML = `<p>Cette page n'existe pas ou n'est pas encore publiée.</p><p><a class="btn" href="${R}index.html">Retour à l'accueil</a></p>`; return; }
  const rub = A.rubriques.find(r => r.titre === p.rubrique);
  document.title = p.titre + " · Ville de Verson";
  el.querySelector("[data-titre]").textContent = p.titre;
  el.querySelector("[data-intro]").textContent = p.intro || "";
  el.querySelector("[data-fil]").innerHTML = `<li><a href="${R}index.html">Accueil</a></li>${rub ? `<li><a href="${url(rub.lien)}">${esc(rub.titre)}</a></li>` : ""}<li aria-current="page">${esc(p.titre)}</li>`;
  const par = t => String(t || "").split(/\n\s*\n/).map(x => `<p>${esc(x.trim()).replace(/\n/g, "<br>")}</p>`).join("");
  el.querySelector("[data-contenu]").innerHTML = (p.blocs || []).map(b =>
    b.type === "titre" ? `<h2>${esc(b.texte)}</h2>` :
    b.type === "texte" ? par(b.texte) :
    b.type === "image" && b.src ? `<figure class="page-image"><img src="${esc(media(b.src))}" alt="${esc(b.alt || "")}" loading="lazy">${b.legende ? `<figcaption>${esc(b.legende)}</figcaption>` : ""}</figure>` :
    b.type === "bouton" && b.lien ? `<p><a class="btn" href="${esc(url(b.lien))}"${/^https?:/.test(b.lien) ? ' target="_blank" rel="noopener"' : ""}>${esc(b.texte || "En savoir plus")} ${ico("fleche")}</a></p>` :
    b.type === "document" && b.src ? `<p><a class="btn contour" href="${esc(media(b.src))}" download="${esc(b.nom || "document.pdf")}">${ico("telecharger")} ${esc(b.texte || b.nom || "Télécharger le document")}</a></p>` : ""
  ).join("");
  const cote = el.querySelector("[data-cote]");
  if (cote && rub) cote.innerHTML = `<nav class="autres" aria-label="Dans cette rubrique"><h2>${esc(rub.titre)}</h2><ul>${rub.pages.map(x => `<li><a href="${url(x.lien)}"${x.lien === "page.html?id=" + p.id ? ' aria-current="page"' : ""}>${esc(x.titre)} ${ico("fleche")}</a></li>`).join("")}</ul></nav>`;
};

// Formulaires de démonstration (pas d'envoi réel) : vérifie les champs requis puis confirme
M.demo = form => form.addEventListener("submit", e => {
  e.preventDefault();
  if (!verifier(form)) return;
  form.innerHTML = `<div class="confirmation"><div class="coche">${ico("coche")}</div><h2 class="h3">${esc(form.dataset.merci || "Merci, votre demande est envoyée.")}</h2><p>Vous recevrez une réponse par e-mail. (Démonstration : aucune donnée n'est envoyée.)</p></div>`;
});
function verifier(zone) {
  let ok = true, premier = null;
  zone.querySelectorAll("[required]").forEach(c => {
    const bloc = c.closest(".champ"); const bon = c.type === "checkbox" ? c.checked : c.type === "radio" ? !!zone.querySelector(`[name="${c.name}"]:checked`) : c.value.trim() && c.checkValidity();
    bloc && bloc.classList.toggle("erreur", !bon);
    c.setAttribute("aria-invalid", !bon);
    if (!bon) { ok = false; premier = premier || c; }
  });
  premier && premier.focus();
  return ok;
}
window.V.verifier = verifier;
window.V.toast = t => { const d = document.createElement("div"); d.className = "toast"; d.setAttribute("role", "status"); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 2600); };

// Dépôt de fichier : affiche le nom choisi
M.depot = el => { const i = el.querySelector("input"), n = el.querySelector(".nom");
  i.addEventListener("change", () => n.textContent = i.files.length ? "✓ " + [...i.files].map(f => f.name).join(", ") : "");
  ["dragenter", "dragover"].forEach(t => el.addEventListener(t, () => el.classList.add("survol")));
  ["dragleave", "drop"].forEach(t => el.addEventListener(t, () => el.classList.remove("survol"))); };

document.querySelectorAll("[data-module]").forEach(el => el.dataset.module.split(" ").forEach(m => M[m] && M[m](el)));

/* Apparition des sections au défilement */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vu"); io.unobserve(e.target); } }), { threshold: .12 });
document.querySelectorAll(".apparait,.clic").forEach(el => io.observe(el));
})();
