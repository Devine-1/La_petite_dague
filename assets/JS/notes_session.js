// ============================================================
// NOTES DE SESSION : champs riches, blocs libres, cartes Quêtes / Personnages / Lieux
// Page : index.html, onglet "Notes de session" (#tab-notes-session)
// État sauvegardé avec la fiche dans etat.notesSession (voir collecterFiche / restaurerFiche).
// ============================================================
var NotesSession = (function () {
  "use strict";

  var STATUTS_QUETE = [
    { id: "attente", nom: "En attente", c: "#e0b84a" },
    { id: "encours", nom: "En cours", c: "#5aa9e6" },
    { id: "terminee", nom: "Terminée", c: "#6fcf97" },
    { id: "echouee", nom: "Échouée", c: "#e06c6c" },
  ];
  var RELATIONS_BASE = [
    { id: "allie", nom: "Allié", c: "#6fcf97" },
    { id: "neutre", nom: "Neutre", c: "#a9a6c8" },
    { id: "mefiant", nom: "Méfiant", c: "#e0b84a" },
    { id: "hostile", nom: "Hostile", c: "#e06c6c" },
    { id: "inconnu", nom: "Inconnu", c: "#8e7cc3" },
  ];
  var POLICES = [
    ["", "Police par défaut"],
    ["Montserrat", "Montserrat"],
    ["League Spartan", "League Spartan"],
    ["Merriweather", "Merriweather"],
    ["Georgia", "Georgia"],
    ["Courier New", "Courier New"],
    ["Brush Script MT", "Manuscrite"],
  ];
  var ICO = {
    gauche:
      '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    droite:
      '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    haut: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 10l5-5 5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bas: '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 6l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    croix:
      '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  };

  var etat = vide();
  var derniereSelection = null;

  function vide() {
    return { blocs: [], quetes: [], persos: [], lieux: [], relations: [] };
  }
  function esc(s) {
    return DH.esc(s);
  }
  // Nettoyage léger du HTML restauré depuis un fichier (scripts, attributs on*)
  function nettoyer(html) {
    var t = document.createElement("template");
    t.innerHTML = typeof html === "string" ? html : "";
    t.content
      .querySelectorAll("script,style,iframe,object,embed,link,meta")
      .forEach(function (n) {
        n.remove();
      });
    t.content.querySelectorAll("*").forEach(function (n) {
      Array.from(n.attributes).forEach(function (a) {
        if (/^on/i.test(a.name) || /javascript:/i.test(a.value))
          n.removeAttribute(a.name);
      });
    });
    return t.innerHTML;
  }

  // Champ texte riche. contenteditable="" (valeur vide) est volontaire : le
  // sélecteur [contenteditable="true"] de collecterFiche() ne le capture pas,
  // ce qui évite de décaler la liste "editables" des anciennes sauvegardes.
  function champ(liste, i, cle, html, ph, ligne, extra) {
    return (
      '<div class="sn-rich' +
      (ligne ? " sn-ligne" : "") +
      '" contenteditable="" spellcheck="false" data-l="' +
      liste +
      '" data-i="' +
      i +
      '" data-k="' +
      cle +
      '"' +
      (extra || "") +
      ' data-ph="' +
      esc(ph) +
      '">' +
      (html || "") +
      "</div>"
    );
  }
  function fleches(liste, i, n, vertical) {
    var a = vertical ? ["haut", "bas"] : ["gauche", "droite"];
    return (
      '<span class="sn-actions">' +
      '<button type="button" class="sn-ico" title="Déplacer avant" ' +
      (i === 0 ? "disabled " : "") +
      'data-clic="NotesSession.deplacer(\'' +
      liste +
      "'," +
      i +
      ',-1)">' +
      ICO[a[0]] +
      "</button>" +
      '<button type="button" class="sn-ico" title="Déplacer après" ' +
      (i === n - 1 ? "disabled " : "") +
      'data-clic="NotesSession.deplacer(\'' +
      liste +
      "'," +
      i +
      ',1)">' +
      ICO[a[1]] +
      "</button>" +
      '<button type="button" class="sn-ico sn-suppr" title="Supprimer" data-clic="NotesSession.supprimer(\'' +
      liste +
      "'," +
      i +
      ')">' +
      ICO.croix +
      "</button></span>"
    );
  }
  function toutesRelations() {
    return RELATIONS_BASE.concat(etat.relations);
  }
  function relationDe(id) {
    var l = toutesRelations();
    for (var k = 0; k < l.length; k++) if (l[k].id === id) return l[k];
    return RELATIONS_BASE[4];
  }
  function statutDe(id) {
    for (var k = 0; k < STATUTS_QUETE.length; k++)
      if (STATUTS_QUETE[k].id === id) return STATUTS_QUETE[k];
    return STATUTS_QUETE[0];
  }
  function options(liste, courant) {
    return liste
      .map(function (o) {
        return (
          '<option value="' +
          esc(o.id) +
          '"' +
          (o.id === courant ? " selected" : "") +
          ">" +
          esc(o.nom) +
          "</option>"
        );
      })
      .join("");
  }

  // ---------- rendus ----------
  function renderBlocs() {
    var el = document.getElementById("sn-blocs");
    if (!el) return;
    el.innerHTML = etat.blocs
      .map(function (b, i) {
        var champs = b.champs
          .map(function (c, j) {
            return (
              '<div class="sn-champ">' +
              '<div class="sn-champ-tete">' +
              champ("blocs", i, "label", c.label, "Titre du champ", true, ' data-j="' + j + '"') +
              '<button type="button" class="sn-ico sn-suppr" title="Supprimer le champ" data-clic="NotesSession.supprimerChamp(' +
              i +
              "," +
              j +
              ')">' +
              ICO.croix +
              "</button></div>" +
              champ("blocs", i, "html", c.html, "Écrire ici...", false, ' data-j="' + j + '"') +
              "</div>"
            );
          })
          .join("");
        return (
          '<div class="sn-bloc"><div class="sn-bloc-tete">' +
          champ("blocs", i, "titre", b.titre, "Titre du bloc", true) +
          fleches("blocs", i, etat.blocs.length, true) +
          "</div>" +
          champs +
          '<button type="button" class="sn-btn sn-btn-petit" data-clic="NotesSession.ajouterChamp(' +
          i +
          ')">+ Ajouter un champ</button></div>'
        );
      })
      .join("");
  }
  function renderQuetes() {
    var el = document.getElementById("sn-quetes");
    if (!el) return;
    el.innerHTML = etat.quetes
      .map(function (q, i) {
        var s = statutDe(q.statut);
        return (
          '<div class="sn-carte" style="--c:' +
          s.c +
          '"><div class="sn-carte-tete"><select class="sn-statut" onchange="NotesSession.changer(\'quetes\',' +
          i +
          ",'statut',this.value)\">" +
          options(STATUTS_QUETE, q.statut) +
          "</select>" +
          fleches("quetes", i, etat.quetes.length) +
          "</div>" +
          champ("quetes", i, "titre", q.titre, "Titre de la quête", true) +
          champ("quetes", i, "html", q.html, "Description, objectifs, récompense...", false) +
          "</div>"
        );
      })
      .join("");
  }
  function renderRelations() {
    var el = document.getElementById("sn-relations");
    if (!el) return;
    el.innerHTML = etat.relations
      .map(function (r, k) {
        return (
          '<span class="sn-puce" style="--c:' +
          esc(r.c) +
          '">' +
          esc(r.nom) +
          '<button type="button" class="sn-ico" title="Supprimer ce type" data-clic="NotesSession.supprimerRelation(' +
          k +
          ')">' +
          ICO.croix +
          "</button></span>"
        );
      })
      .join("");
  }
  function renderPersos() {
    var el = document.getElementById("sn-persos");
    if (!el) return;
    el.innerHTML = etat.persos
      .map(function (p, i) {
        var r = relationDe(p.relation);
        return (
          '<div class="sn-carte" style="--c:' +
          esc(r.c) +
          '"><div class="sn-carte-tete"><select class="sn-statut" onchange="NotesSession.changer(\'persos\',' +
          i +
          ",'relation',this.value)\">" +
          options(toutesRelations(), r.id) +
          "</select>" +
          fleches("persos", i, etat.persos.length) +
          "</div>" +
          champ("persos", i, "titre", p.titre, "Nom du personnage", true) +
          champ("persos", i, "html", p.html, "Description, rôle, secrets...", false) +
          "</div>"
        );
      })
      .join("");
    renderRelations();
  }
  function renderLieux() {
    var el = document.getElementById("sn-lieux");
    if (!el) return;
    el.innerHTML = etat.lieux
      .map(function (l, i) {
        return (
          '<div class="sn-carte' +
          (l.visite ? " sn-visite" : "") +
          '" style="--c:' +
          (l.visite ? "#6fcf97" : "#8e7cc3") +
          '"><div class="sn-carte-tete"><label class="sn-visite-lab"><input type="checkbox"' +
          (l.visite ? " checked" : "") +
          " onchange=\"NotesSession.changer('lieux'," +
          i +
          ",'visite',this.checked)\"> Visité</label>" +
          fleches("lieux", i, etat.lieux.length) +
          "</div>" +
          champ("lieux", i, "titre", l.titre, "Nom du lieu", true) +
          champ("lieux", i, "html", l.html, "Description, habitants, dangers...", false) +
          "</div>"
        );
      })
      .join("");
  }
  function renderTout() {
    renderBlocs();
    renderQuetes();
    renderPersos();
    renderLieux();
  }
  function sauver() {
    if (typeof planifierSauvegardeAuto === "function") planifierSauvegardeAuto();
  }

  // ---------- actions ----------
  function ajouterBloc() {
    etat.blocs.push({ titre: "", champs: [{ label: "", html: "" }] });
    renderBlocs();
    sauver();
  }
  function ajouterChamp(i) {
    etat.blocs[i].champs.push({ label: "", html: "" });
    renderBlocs();
    sauver();
  }
  async function supprimerChamp(i, j) {
    if (!(await DH.confirmer("Supprimer ce champ ?", { titre: "Supprimer", oui: "supprimer", danger: true }))) return;
    etat.blocs[i].champs.splice(j, 1);
    renderBlocs();
    sauver();
  }
  function ajouterQuete() {
    etat.quetes.push({ titre: "", statut: "attente", html: "" });
    renderQuetes();
    sauver();
  }
  function ajouterPerso() {
    etat.persos.push({ titre: "", relation: "inconnu", html: "" });
    renderPersos();
    sauver();
  }
  function ajouterLieu() {
    etat.lieux.push({ titre: "", visite: false, html: "" });
    renderLieux();
    sauver();
  }
  var RENDUS = {
    blocs: renderBlocs,
    quetes: renderQuetes,
    persos: renderPersos,
    lieux: renderLieux,
  };
  function deplacer(liste, i, d) {
    var a = etat[liste],
      j = i + d;
    if (j < 0 || j >= a.length) return;
    var t = a[i];
    a[i] = a[j];
    a[j] = t;
    RENDUS[liste]();
    sauver();
  }
  async function supprimer(liste, i) {
    if (!(await DH.confirmer("Supprimer cet élément ?", { titre: "Supprimer", oui: "supprimer", danger: true }))) return;
    etat[liste].splice(i, 1);
    RENDUS[liste]();
    sauver();
  }
  function changer(liste, i, cle, val) {
    etat[liste][i][cle] = val;
    RENDUS[liste]();
    sauver();
  }
  function ajouterRelation() {
    var nom = document.getElementById("sn-rel-nom");
    var col = document.getElementById("sn-rel-couleur");
    var n = nom.value.trim();
    if (!n) {
      nom.focus();
      return;
    }
    etat.relations.push({
      id: "perso-" + Date.now().toString(36),
      nom: n,
      c: col.value,
    });
    nom.value = "";
    renderPersos();
    sauver();
  }
  async function supprimerRelation(k) {
    var r = etat.relations[k];
    if (!(await DH.confirmer('Supprimer le type "' + r.nom + '" ? Les personnages concernés repasseront en "Inconnu".', { titre: "Supprimer le type", oui: "supprimer", danger: true }))) return;
    if (etat.relations[k] !== r) return; // la liste a changé pendant la confirmation
    etat.persos.forEach(function (p) {
      if (p.relation === r.id) p.relation = "inconnu";
    });
    etat.relations.splice(k, 1);
    renderPersos();
    sauver();
  }

  // ---------- barre de mise en forme ----------
  function enChamp(n) {
    var e = n && (n.nodeType === 1 ? n : n.parentElement);
    return e && e.closest ? e.closest(".sn-rich") : null;
  }
  function memoriserSelection() {
    var s = window.getSelection();
    if (s.rangeCount && enChamp(s.anchorNode))
      derniereSelection = s.getRangeAt(0).cloneRange();
  }
  function restaurerSelection() {
    if (!derniereSelection) return false;
    var f = enChamp(derniereSelection.startContainer);
    if (!f || !document.body.contains(f)) return false;
    f.focus();
    var s = window.getSelection();
    s.removeAllRanges();
    s.addRange(derniereSelection);
    return true;
  }
  function formater(cmd, val) {
    if (!restaurerSelection()) {
      DH.alerte("Cliquez d'abord dans un champ de texte (et sélectionnez le texte à modifier).");
      return;
    }
    document.execCommand("styleWithCSS", false, true);
    if (cmd === "titre") {
      var s = window.getSelection();
      var deja = s.anchorNode && s.anchorNode.parentElement && s.anchorNode.parentElement.closest("h3");
      document.execCommand("formatBlock", false, deja ? "div" : "h3");
    } else {
      document.execCommand(cmd, false, val);
    }
    var f = enChamp(window.getSelection().anchorNode);
    if (f) synchroniser(f);
    memoriserSelection();
  }
  function synchroniser(f) {
    var liste = f.dataset.l,
      i = +f.dataset.i,
      cle = f.dataset.k;
    if (!etat[liste] || !etat[liste][i]) return;
    var html = f.innerHTML;
    if (!f.textContent.trim() && !f.querySelector("img")) html = "";
    if (liste === "blocs" && f.dataset.j !== undefined) {
      etat.blocs[i].champs[+f.dataset.j][cle] = html;
    } else {
      etat[liste][i][cle] = html;
    }
  }

  function init() {
    var panneau = document.getElementById("tab-notes-session");
    if (!panneau || panneau.dataset.pret) return;
    panneau.dataset.pret = "1";
    var sel = document.getElementById("sn-police");
    sel.innerHTML = POLICES.map(function (p) {
      return '<option value="' + esc(p[0]) + '">' + esc(p[1]) + "</option>";
    }).join("");
    panneau.addEventListener("input", function (e) {
      var f = enChamp(e.target);
      if (f) {
        synchroniser(f);
        if (!f.textContent.trim() && f.innerHTML === "<br>") f.innerHTML = "";
      }
    });
    panneau.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && e.target.classList && e.target.classList.contains("sn-ligne"))
        e.preventDefault();
    });
    panneau.addEventListener("paste", function (e) {
      var f = enChamp(e.target);
      if (!f) return;
      e.preventDefault();
      var t = (e.clipboardData || window.clipboardData).getData("text/plain");
      if (f.classList.contains("sn-ligne")) t = t.replace(/\s*\n\s*/g, " ");
      document.execCommand("insertText", false, t);
    });
    document.addEventListener("selectionchange", memoriserSelection);
    // Les boutons de la barre ne doivent pas faire perdre la sélection
    panneau.querySelectorAll(".sn-outils button").forEach(function (b) {
      b.addEventListener("mousedown", function (e) {
        e.preventDefault();
      });
    });
    document.getElementById("sn-police").addEventListener("change", function () {
      formater("fontName", this.value || "Montserrat");
    });
    document.getElementById("sn-couleur").addEventListener("input", function () {
      formater("foreColor", this.value);
    });
    renderTout();
  }

  // ---------- sauvegarde / restauration ----------
  function collecter() {
    return JSON.parse(JSON.stringify(etat));
  }
  function appliquer(d) {
    var e = vide();
    if (d && typeof d === "object") {
      (d.relations || []).forEach(function (r) {
        if (r && r.id && r.nom) e.relations.push({ id: String(r.id), nom: String(r.nom), c: /^#[0-9a-f]{6}$/i.test(r.c) ? r.c : "#a9a6c8" });
      });
      (d.blocs || []).forEach(function (b) {
        e.blocs.push({
          titre: nettoyer(b.titre),
          champs: (b.champs || []).map(function (c) {
            return { label: nettoyer(c.label), html: nettoyer(c.html) };
          }),
        });
      });
      (d.quetes || []).forEach(function (q) {
        e.quetes.push({ titre: nettoyer(q.titre), statut: statutDe(q.statut).id, html: nettoyer(q.html) });
      });
      (d.persos || []).forEach(function (p) {
        e.persos.push({ titre: nettoyer(p.titre), relation: p.relation || "inconnu", html: nettoyer(p.html) });
      });
      (d.lieux || []).forEach(function (l) {
        e.lieux.push({ titre: nettoyer(l.titre), visite: !!l.visite, html: nettoyer(l.html) });
      });
    }
    etat = e;
    if (document.getElementById("sn-blocs")) renderTout();
  }

  return {
    init: init,
    collecter: collecter,
    appliquer: appliquer,
    formater: formater,
    ajouterBloc: ajouterBloc,
    ajouterChamp: ajouterChamp,
    supprimerChamp: supprimerChamp,
    ajouterQuete: ajouterQuete,
    ajouterPerso: ajouterPerso,
    ajouterLieu: ajouterLieu,
    ajouterRelation: ajouterRelation,
    supprimerRelation: supprimerRelation,
    deplacer: deplacer,
    supprimer: supprimer,
    changer: changer,
  };
})();
