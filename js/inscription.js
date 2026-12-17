/* Démarche « Inscription scolaire » : formulaire en 4 étapes.
   - vérifie chaque étape avant de passer à la suivante
   - « Enregistrer le brouillon » garde les réponses dans le navigateur (localStorage)
   - démonstration : rien n'est envoyé à un serveur */
(() => {
  const form = document.getElementById("inscription"); if (!form) return;
  const pas = [...form.querySelectorAll(".pas")], etapes = [...document.querySelectorAll(".etapes li")];
  const prec = form.querySelector("[data-prec]"), suiv = form.querySelector("[data-suiv]"), brouillon = form.querySelector("[data-brouillon]"), note = form.querySelector(".note-brouillon");
  const CLE = "verson-inscription-scolaire";
  let n = 0, pret = false;

  const montrer = (i, retour) => {
    n = i;
    pas.forEach((p, k) => { p.hidden = k !== i; p.classList.toggle("retour", !!retour); });
    etapes.forEach((e, k) => { e.className = k < i ? "fait" : k === i ? "encours" : ""; e.toggleAttribute("aria-current", k === i); if (k === i) e.setAttribute("aria-current", "step"); });
    prec.hidden = i === 0;
    suiv.innerHTML = i === pas.length - 1 ? "Envoyer la demande" : "Continuer " + V.ico("fleche");
    if (i === pas.length - 1) recap();
    if (pret) {
      const t = pas[i].querySelector("legend"); t && t.setAttribute("tabindex", "-1"); t && t.focus({ preventScroll: true });
      document.querySelector(".etapes").scrollIntoView({ behavior: "smooth", block: "start" });
    }
    pret = true;
  };

  const recap = () => {
    const d = new FormData(form), v = k => V.esc(d.get(k) || "—");
    const pj = [...form.querySelectorAll("input[type=file]")].map(i => i.files.length ? "✓ " + V.esc(i.files[0].name) : "à fournir plus tard").join("<br>");
    form.querySelector("[data-recap]").innerHTML = `
      <dt>Enfant</dt><dd>${v("prenom")} ${v("nom")}, né(e) le ${v("naissance")}</dd>
      <dt>École</dt><dd>${v("ecole")} · ${v("niveau")}</dd>
      <dt>Adresse</dt><dd>${v("adresse")}, ${v("cp")} ${v("ville")}</dd>
      <dt>Responsable</dt><dd>${v("r_prenom")} ${v("r_nom")} · ${v("r_tel")} · ${v("r_mail")}</dd>
      <dt>Pièces</dt><dd>${pj}</dd>`;
  };

  suiv.addEventListener("click", () => {
    if (!V.verifier(pas[n])) return;
    if (n < pas.length - 1) return montrer(n + 1);
    localStorage.removeItem(CLE);
    etapes.forEach(e => e.className = "fait");
    form.innerHTML = `<div class="confirmation"><div class="coche">${V.ico("coche")}</div>
      <h2 class="h3">Demande envoyée !</h2><p>Le service enfance vous répond sous 10 jours par e-mail.<br>Numéro de dossier : <b>INS-${Date.now().toString().slice(-6)}</b></p>
      <p style="color:var(--gris);font-size:14px">(Démonstration : aucune donnée n'est réellement envoyée.)</p>
      <a class="btn" href="../index.html">Retour à l'accueil</a></div>`;
  });
  prec.addEventListener("click", () => n > 0 && montrer(n - 1, true));

  // Brouillon
  brouillon.addEventListener("click", () => {
    const d = {}; new FormData(form).forEach((v, k) => { if (typeof v === "string") d[k] = v; });
    d._pas = n; localStorage.setItem(CLE, JSON.stringify(d));
    note.textContent = "Brouillon enregistré sur cet appareil à " + new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    V.toast("Brouillon enregistré");
  });
  try {
    const d = JSON.parse(localStorage.getItem(CLE) || "null");
    if (d) {
      Object.entries(d).forEach(([k, v]) => { const c = form.elements[k]; if (!c) return; if (c instanceof RadioNodeList) c.value = v; else c.value = v; });
      note.textContent = "Votre brouillon a été rechargé.";
      return montrer(Math.min(d._pas || 0, pas.length - 1));
    }
  } catch (e) {}
  montrer(0);
})();
