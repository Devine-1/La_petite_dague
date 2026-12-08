/* ============================================================
   catalogue_perso.js : sous-page « Mes créations » de catalogue.html

   Création / modification / duplication / suppression de classes,
   sous-classes, cartes de domaine, environnements, armes, armures,
   butins et consommables. Export et import en JSON, à l'unité ou en lot.

   À charger après contenu_perso.js et après le script de catalogue.html.
   ============================================================ */
(function () {
  "use strict";
  if (!window.DH || !DH.perso) return;
  var P = DH.perso;
  var TYPES = P.TYPES;
  var ORDRE = P.ORDRE;

  // ---------- listes d'options ----------
  var TRAITS = ["Agilité", "Force", "Finesse", "Instinct", "Présence", "Savoir"];
  var NOMS_ATTR = { agilite: "Agilité", force: "Force", finesse: "Finesse", instinct: "Instinct", presence: "Présence", savoir: "Savoir" };
  function noms(arr) {
    return (arr || []).map(function (x) { return x && x.nom; }).filter(Boolean).filter(function (n, i, a) { return a.indexOf(n) === i; })
      .sort(function (a, b) { return a.localeCompare(b, "fr", { sensitivity: "base" }); });
  }
  function optDomaines() {
    if (typeof DOMAINES_DATA !== "undefined" && DOMAINES_DATA.domaines) return noms(DOMAINES_DATA.domaines);
    return typeof COULEURS_DOMAINE !== "undefined" ? Object.keys(COULEURS_DOMAINE) : [];
  }
  function optDomainesPerso() { return noms(P.liste("domaine")); }
  function optClasses() { return typeof CLASSES_DATA !== "undefined" ? noms(CLASSES_DATA.classes) : []; }
  function optArmesP() { return typeof ARME_PRINCIPALE_DATA !== "undefined" ? noms(ARME_PRINCIPALE_DATA.armes_principales) : []; }
  function optArmesS() { return typeof ARME_SECONDAIRE_DATA !== "undefined" ? noms(ARME_SECONDAIRE_DATA.armes_secondaires) : []; }
  function optArmures() { return typeof ARMURE_DATA !== "undefined" ? noms(ARMURE_DATA.armures) : []; }
  var PALIERS = ["1", "2", "3", "4"];
  var NIVEAUX = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"];
  var RARETES = ["Ordinaire", "Inhabituel", "Rare", "Légendaire"];
  var PORTEES = ["Mêlée", "Très courte", "Courte", "Longue", "Très longue"];

  var NOM_DESC = [
    { k: "nom", l: "Nom", t: "text" },
    { k: "description", l: "Description", t: "area" },
  ];
  var SRC = { k: "source", l: "Source", t: "text", aide: "Nom affiché dans la colonne Source et dans les filtres." };

  var ARME = [
    { k: "nom", l: "Nom", t: "text", req: true },
    { k: "palier", l: "Palier", t: "sel", opts: function () { return PALIERS; } },
    { k: "type", l: "Type de dégâts", t: "sel", opts: function () { return ["Physique", "Magique"]; } },
    { k: "trait", l: "Trait", t: "sel", opts: function () { return TRAITS; } },
    { k: "portee", l: "Portée", t: "combo", opts: function () { return PORTEES; } },
    { k: "degats", l: "Dégâts", t: "text", ph: "ex. d8+2 phy" },
    { k: "encombrement", l: "Encombrement", t: "sel", vide: true, opts: function () { return ["Une main", "Deux mains"]; } },
    { k: "aptitude", l: "Aptitude (facultative)", t: "apt" },
    SRC,
  ];
  var OBJET = [
    { k: "nom", l: "Nom", t: "text", req: true },
    { k: "rarete", l: "Rareté", t: "combo", opts: function () { return RARETES; }, aide: "Vous pouvez saisir une autre rareté (objet de campagne par exemple)." },
    { k: "jet", l: "Jet de butin (laisser vide pour un objet de campagne)", t: "num", opt: true, min: 1, max: 999 },
    { k: "description", l: "Description", t: "area" },
    SRC,
  ];

  var SCHEMAS = {
    classe: [
      { k: "nom", l: "Nom de la classe", t: "text", req: true },
      { k: "description", l: "Description", t: "area" },
      { k: "domaines.0", l: "Premier domaine", t: "sel", req: true, opts: optDomaines },
      { k: "domaines.1", l: "Second domaine", t: "sel", req: true, opts: optDomaines },
      { k: "aptitude_espoir", l: "Aptitude d'espoir", t: "apt" },
      { k: "aptitudes_classe", l: "Aptitudes de classe", t: "lst", sub: NOM_DESC, item: "aptitude" },
      { k: "equipement_depart.esquive", l: "Esquive de départ", t: "num", min: 0, max: 30 },
      { k: "equipement_depart.points_blessure", l: "Points de blessure de départ", t: "num", min: 1, max: 30 },
      { g: "Attributs conseillés" },
      { k: "equipement_depart.attributs.agilite", l: "Agilité", t: "num", min: -5, max: 10 },
      { k: "equipement_depart.attributs.force", l: "Force", t: "num", min: -5, max: 10 },
      { k: "equipement_depart.attributs.finesse", l: "Finesse", t: "num", min: -5, max: 10 },
      { k: "equipement_depart.attributs.instinct", l: "Instinct", t: "num", min: -5, max: 10 },
      { k: "equipement_depart.attributs.presence", l: "Présence", t: "num", min: -5, max: 10 },
      { k: "equipement_depart.attributs.savoir", l: "Savoir", t: "num", min: -5, max: 10 },
      { g: "Équipement conseillé" },
      { k: "equipement_depart.arme_primaire", l: "Arme principale", t: "sel", vide: true, opts: optArmesP },
      { k: "equipement_depart.arme_secondaire", l: "Arme secondaire", t: "sel", vide: true, opts: optArmesS },
      { k: "equipement_depart.armure", l: "Armure", t: "sel", vide: true, opts: optArmures },
      { k: "equipement_depart.objets_classe", l: "Objets de classe (un par ligne)", t: "lines" },
      SRC,
    ],
    sous_classe: [
      { k: "classe", l: "Classe", t: "sel", req: true, opts: optClasses },
      { k: "nom", l: "Nom de la sous-classe", t: "text", req: true },
      { k: "description", l: "Description", t: "area" },
      { k: "trait_incantation", l: "Trait d'incantation", t: "sel", vide: true, opts: function () { return TRAITS; } },
      { g: "Aptitudes par palier" },
      { k: "paliers.base", l: "Fondation", t: "lst", sub: NOM_DESC, item: "aptitude" },
      { k: "paliers.specialisation", l: "Spécialisation", t: "lst", sub: NOM_DESC, item: "aptitude" },
      { k: "paliers.maitrise", l: "Maîtrise", t: "lst", sub: NOM_DESC, item: "aptitude" },
      SRC,
    ],
    domaine: [
      { k: "nom", l: "Nom du domaine", t: "text", req: true, aide: "Un domaine compte exactement 21 cartes (3 de niveau 1, puis 2 par niveau de 2 à 10), à créer ensuite dans l'onglet Cartes de domaine. Les domaines du jeu ne sont pas modifiables." },
      { k: "description", l: "Description", t: "area", grand: true },
      { k: "couleur", l: "Couleur du domaine", t: "color" },
      SRC,
    ],
    carte: [
      { k: "nom", l: "Nom de la carte", t: "text", req: true },
      { k: "domaine", l: "Domaine (créé par vous)", t: "sel", req: true, opts: optDomainesPerso },
      { k: "niveau", l: "Niveau", t: "sel", opts: function () { return NIVEAUX; } },
      { k: "type", l: "Type", t: "sel", opts: function () { return ["Sort", "Capacité", "Grimoire"]; } },
      { k: "cout_rappel", l: "Coût de rappel", t: "num", min: 0, max: 10 },
      { k: "description", l: "Description", t: "area", grand: true },
      SRC,
    ],
    environnement: [
      { k: "nom", l: "Nom de l'environnement", t: "text", req: true },
      { k: "palier", l: "Palier", t: "sel", opts: function () { return PALIERS; } },
      { k: "type", l: "Type", t: "combo", opts: function () { return ["Traversée", "Exploration", "Social", "Événement"]; } },
      { k: "difficulte", l: "Difficulté", t: "num", min: 0, max: 40 },
      { k: "description", l: "Description", t: "area" },
      { k: "impulsions", l: "Impulsions", t: "area" },
      { k: "adversaires", l: "Adversaires potentiels", t: "text" },
      {
        k: "aptitudes", l: "Aptitudes", t: "lst", item: "aptitude",
        sub: [
          { k: "nom", l: "Nom", t: "text" },
          { k: "tag", l: "Type", t: "sel", opts: function () { return ["Passive", "Action", "Réaction"]; } },
          { k: "texte", l: "Texte (une ligne = un paragraphe, « - » en début de ligne = puce)", t: "area", grand: true },
          { k: "questions", l: "Questions pour les joueurs", t: "area" },
        ],
      },
      SRC,
    ],
    arme_principale: ARME,
    arme_secondaire: ARME,
    armure: [
      { k: "nom", l: "Nom", t: "text", req: true },
      { k: "palier", l: "Palier", t: "sel", opts: function () { return PALIERS; } },
      { k: "seuil_dommages_mineurs", l: "Seuil mineur", t: "num", min: 0, max: 99 },
      { k: "seuil_dommages_majeurs", l: "Seuil majeur", t: "num", min: 0, max: 99 },
      { k: "valeur_base", l: "Valeur de base", t: "num", min: 0, max: 20 },
      { k: "aptitude", l: "Aptitude (facultative)", t: "apt" },
      SRC,
    ],
    butin: OBJET,
    consommable: OBJET,
  };

  function defauts(type) {
    var o = { source: P.SOURCE_DEFAUT };
    if (type === "classe") {
      o.domaines = ["", ""];
      o.aptitude_espoir = { nom: "", description: "" };
      o.aptitudes_classe = [{ nom: "", description: "" }];
      o.equipement_depart = { esquive: 10, points_blessure: 6, objets_classe: [], attributs: { agilite: 0, force: 0, finesse: 0, instinct: 0, presence: 0, savoir: 0 }, arme_primaire: "", arme_secondaire: "", armure: "" };
    } else if (type === "sous_classe") {
      o.paliers = { base: [{ nom: "", description: "" }], specialisation: [{ nom: "", description: "" }], maitrise: [{ nom: "", description: "" }] };
    } else if (type === "domaine") {
      o.couleur = "#6a5acd";
    } else if (type === "carte") {
      o.niveau = 1; o.type = "Sort"; o.cout_rappel = 0;
    } else if (type === "environnement") {
      o.palier = 1; o.type = "Exploration"; o.difficulte = 12;
      o.aptitudes = [{ nom: "", tag: "Passive", texte: "", questions: "" }];
    } else if (type === "arme_principale" || type === "arme_secondaire") {
      o.palier = 1; o.type = "Physique"; o.trait = "Agilité"; o.portee = "Mêlée"; o.encombrement = "Une main";
    } else if (type === "armure") {
      o.palier = 1; o.seuil_dommages_mineurs = 5; o.seuil_dommages_majeurs = 11; o.valeur_base = 3;
    } else if (type === "butin" || type === "consommable") {
      o.rarete = "Ordinaire"; o.jet = null;
    }
    return o;
  }

  // ---------- accès par chemin (« a.b.0 ») ----------
  function lireChemin(o, chemin) {
    var p = chemin.split("."), c = o;
    for (var i = 0; i < p.length; i++) {
      if (c === null || c === undefined) return undefined;
      c = c[p[i]];
    }
    return c;
  }
  function ecrireChemin(o, chemin, v) {
    var p = chemin.split("."), c = o;
    for (var i = 0; i < p.length - 1; i++) {
      if (c[p[i]] === null || c[p[i]] === undefined || typeof c[p[i]] !== "object") c[p[i]] = /^\d+$/.test(p[i + 1]) ? [] : {};
      c = c[p[i]];
    }
    c[p[p.length - 1]] = v;
  }

  // ---------- état ----------
  var etat = {
    type: "classe",
    recherche: "",
    selection: {}, // "type:id" -> {type,id}
    edition: null, // {type, id|null, brouillon}
    avecSC: true,
  };
  var racine = null;

  // ---------- style ----------
  function injecterStyle() {
    var s = document.createElement("style");
    s.textContent =
      ".perso-aide{font-size:.82rem;color:var(--muted);line-height:1.5;margin:0 0 12px;}" +
      ".perso-types{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;}" +
      ".perso-types button,.perso-btn{cursor:pointer;font-family:inherit;font-size:.8rem;color:var(--ink);background:var(--paper-2);border:1px solid var(--rule);border-radius:999px;padding:6px 13px;}" +
      ".perso-types button:hover,.perso-btn:hover{border-color:var(--accent);}" +
      ".perso-types button.actif{background:var(--accent);color:var(--charcoal);border-color:var(--accent);font-weight:600;}" +
      ".perso-btn.principal{background:var(--accent);color:var(--charcoal);border-color:var(--accent);font-weight:600;}" +
      ".perso-btn.danger{color:var(--danger);border-color:var(--danger);background:var(--danger-bg);}" +
      ".perso-btn.petit{padding:3px 10px;font-size:.74rem;}" +
      ".perso-btn:disabled{opacity:.45;cursor:default;}" +
      ".perso-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px;}" +
      ".perso-actions input[type=text]{font-family:inherit;font-size:.85rem;color:var(--ink);background:var(--paper);border:1px solid var(--rule);border-radius:8px;padding:6px 10px;}" +
      ".perso-actions label{font-size:.8rem;color:var(--muted);display:flex;gap:6px;align-items:center;}" +
      ".perso-compte{margin-left:auto;font-size:.8rem;color:var(--muted);}" +
      ".perso-liste{display:flex;flex-direction:column;gap:6px;}" +
      ".perso-ligne{display:flex;gap:10px;align-items:center;flex-wrap:wrap;padding:9px 12px;background:var(--paper);border:1px solid var(--rule);border-radius:10px;}" +
      ".perso-ligne.inactif{opacity:.55;}" +
      ".perso-ligne .nom{font-weight:600;}" +
      ".perso-ligne .resume{font-size:.78rem;color:var(--muted);flex:1 1 180px;}" +
      ".perso-ligne .boutons{display:flex;gap:6px;flex-wrap:wrap;margin-left:auto;}" +
      ".perso-vide{padding:18px;text-align:center;color:var(--muted);font-style:italic;font-size:.88rem;border:1px dashed var(--rule);border-radius:10px;}" +
      ".perso-form{background:var(--paper);border:1px solid var(--accent);border-radius:12px;padding:16px;margin-bottom:16px;display:flex;flex-direction:column;gap:12px;}" +
      ".perso-form h2{margin:0;font-family:\"League Spartan\",sans-serif;font-size:1.05rem;letter-spacing:.05em;}" +
      ".perso-champ{display:flex;flex-direction:column;gap:4px;}" +
      ".perso-champ>label{font-size:.78rem;color:var(--muted);}" +
      ".perso-champ .req{color:var(--accent-2);}" +
      ".perso-champ input,.perso-champ select,.perso-champ textarea{font-family:inherit;font-size:.88rem;color:var(--ink);background:var(--charcoal);border:1px solid var(--rule);border-radius:8px;padding:7px 10px;width:100%;}" +
      ".perso-champ input:focus,.perso-champ select:focus,.perso-champ textarea:focus{outline:none;border-color:var(--accent);}" +
      ".perso-champ textarea{resize:vertical;min-height:64px;line-height:1.4;}" +
      ".perso-champ textarea.grand{min-height:130px;}" +
      ".perso-champ .aide{font-size:.72rem;color:var(--muted);}" +
      ".perso-groupe{font-family:\"League Spartan\",sans-serif;letter-spacing:.06em;font-size:.82rem;color:var(--accent);margin-top:6px;border-bottom:1px solid var(--rule);padding-bottom:3px;}" +
      ".perso-grille{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:10px;}" +
      ".perso-grille .large{grid-column:1/-1;}" +
      ".perso-lst{display:flex;flex-direction:column;gap:8px;}" +
      ".perso-lst-item{border:1px solid var(--rule);border-radius:10px;padding:10px;display:flex;flex-direction:column;gap:8px;background:rgba(0,0,0,.12);}" +
      ".perso-lst-tete{display:flex;justify-content:space-between;align-items:center;font-size:.76rem;color:var(--muted);}" +
      ".perso-form-pied{display:flex;gap:8px;flex-wrap:wrap;}" +
      ".perso-btn-creer{margin-left:8px;}" +
      ".perso-places{display:flex;flex-direction:column;gap:8px;margin-bottom:14px;}" +
      ".perso-domaine{background:var(--paper);border:1px solid var(--rule);border-left:6px solid var(--accent);border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;}" +
      ".perso-domaine-tete{display:flex;gap:12px;align-items:baseline;flex-wrap:wrap;}" +
      ".perso-domaine-tete .nom{font-weight:700;}" +
      ".perso-domaine-tete .resume{font-size:.8rem;color:var(--muted);}" +
      ".perso-niveaux{display:flex;flex-wrap:wrap;gap:6px;}" +
      ".perso-niv{cursor:pointer;font-family:inherit;font-size:.74rem;color:var(--ink);background:var(--paper-2);border:1px solid var(--rule);border-radius:8px;padding:5px 9px;}" +
      ".perso-niv:hover{border-color:var(--accent);}" +
      ".perso-niv.plein{background:var(--accent-2);color:var(--charcoal);border-color:var(--accent-2);opacity:.85;}";
    document.head.appendChild(s);
  }

  // ---------- construction des champs ----------
  function creerChamp(f, obj, sur) {
    var w = DH.el("div", "perso-champ" + (f.t === "area" || f.t === "lst" || f.t === "apt" || f.t === "lines" ? " large" : ""));
    var lab = DH.el("label", "", f.l);
    if (f.req) {
      var etoile = DH.el("span", "req", " *");
      lab.appendChild(etoile);
    }
    w.appendChild(lab);
    var val = lireChemin(obj, f.k);
    var ctrl;
    if (f.t === "text" || f.t === "combo") {
      ctrl = document.createElement("input");
      ctrl.type = "text";
      ctrl.value = val === null || val === undefined ? "" : String(val);
      if (f.ph) ctrl.placeholder = f.ph;
      if (f.t === "combo") {
        var id = "dl-" + Math.random().toString(36).slice(2, 8);
        var dl = document.createElement("datalist");
        dl.id = id;
        f.opts().forEach(function (o) { var op = document.createElement("option"); op.value = o; dl.appendChild(op); });
        ctrl.setAttribute("list", id);
        w.appendChild(dl);
      }
      ctrl.addEventListener("input", function () { ecrireChemin(obj, f.k, ctrl.value); if (sur) sur(); });
    } else if (f.t === "area") {
      ctrl = document.createElement("textarea");
      if (f.grand) ctrl.className = "grand";
      ctrl.value = val === null || val === undefined ? "" : String(val);
      ctrl.addEventListener("input", function () { ecrireChemin(obj, f.k, ctrl.value); });
    } else if (f.t === "num") {
      ctrl = document.createElement("input");
      ctrl.type = "number";
      ctrl.step = "1";
      if (f.min !== undefined) ctrl.min = f.min;
      if (f.max !== undefined) ctrl.max = f.max;
      ctrl.value = val === null || val === undefined ? "" : String(val);
      ctrl.addEventListener("input", function () {
        ecrireChemin(obj, f.k, ctrl.value === "" ? (f.opt ? null : 0) : parseInt(ctrl.value, 10));
      });
    } else if (f.t === "sel") {
      ctrl = document.createElement("select");
      var opts = f.opts().slice();
      var cur = val === null || val === undefined ? "" : String(val);
      if (cur && opts.indexOf(cur) < 0) opts.push(cur);
      if (f.vide || f.req || !cur) {
        var o0 = document.createElement("option");
        o0.value = "";
        o0.textContent = f.vide ? "(aucun)" : "- choisir -";
        ctrl.appendChild(o0);
      }
      opts.forEach(function (o) {
        var op = document.createElement("option");
        op.value = o;
        op.textContent = o;
        ctrl.appendChild(op);
      });
      ctrl.value = cur;
      ctrl.addEventListener("change", function () {
        var v = ctrl.value;
        if (/^(palier|niveau)$/.test(f.k)) v = parseInt(v, 10);
        ecrireChemin(obj, f.k, v);
      });
    } else if (f.t === "color") {
      ctrl = document.createElement("input");
      ctrl.type = "color";
      ctrl.value = /^#[0-9a-fA-F]{6}$/.test(val || "") ? val : "#6a5acd";
      ctrl.style.height = "38px";
      ctrl.style.padding = "2px";
      ctrl.addEventListener("input", function () { ecrireChemin(obj, f.k, ctrl.value); });
    } else if (f.t === "lines") {
      ctrl = document.createElement("textarea");
      ctrl.value = Array.isArray(val) ? val.join("\n") : "";
      ctrl.addEventListener("input", function () { ecrireChemin(obj, f.k, ctrl.value.split("\n")); });
    } else if (f.t === "apt") {
      if (!val || typeof val !== "object") { val = { nom: "", description: "" }; ecrireChemin(obj, f.k, val); }
      ctrl = DH.el("div", "perso-lst-item");
      var champs = [
        { k: "nom", l: "Nom", t: "text" },
        { k: "description", l: "Description", t: "area" },
      ];
      champs.forEach(function (sf) { ctrl.appendChild(creerChamp(sf, val)); });
    } else if (f.t === "lst") {
      ctrl = DH.el("div", "perso-lst");
      if (!Array.isArray(val)) { val = []; ecrireChemin(obj, f.k, val); }
      var rendre = function () {
        ctrl.innerHTML = "";
        val.forEach(function (it, i) {
          var box = DH.el("div", "perso-lst-item");
          var tete = DH.el("div", "perso-lst-tete");
          tete.appendChild(DH.el("span", "", (f.item || "élément") + " " + (i + 1)));
          var bs = DH.el("span", "");
          var haut = DH.el("button", "perso-btn petit", "monter");
          haut.type = "button";
          haut.disabled = i === 0;
          haut.addEventListener("click", function () { var t = val[i]; val[i] = val[i - 1]; val[i - 1] = t; rendre(); });
          var ret = DH.el("button", "perso-btn petit danger", "retirer");
          ret.type = "button";
          ret.style.marginLeft = "6px";
          ret.addEventListener("click", function () { val.splice(i, 1); rendre(); });
          bs.appendChild(haut);
          bs.appendChild(ret);
          tete.appendChild(bs);
          box.appendChild(tete);
          f.sub.forEach(function (sf) { box.appendChild(creerChamp(sf, it)); });
          ctrl.appendChild(box);
        });
        var add = DH.el("button", "perso-btn petit", "ajouter : " + (f.item || "élément"));
        add.type = "button";
        add.style.alignSelf = "flex-start";
        add.addEventListener("click", function () {
          var n = {};
          f.sub.forEach(function (sf) { n[sf.k] = sf.t === "sel" ? sf.opts()[0] : ""; });
          val.push(n);
          rendre();
        });
        ctrl.appendChild(add);
      };
      rendre();
    }
    w.appendChild(ctrl);
    if (f.aide) w.appendChild(DH.el("div", "aide", f.aide));
    return w;
  }

  // ---------- formulaire d'édition ----------
  function ouvrirFormulaire(type, id, pre) {
    if (type === "carte" && !P.liste("domaine").length) {
      DH.alerte("Une carte appartient à un domaine que vous avez créé. Créez d'abord un domaine, puis ses 21 cartes.");
      type = "domaine";
      id = null;
      pre = null;
    }
    var brouillon;
    if (id) {
      var o = P.trouver(type, id);
      if (!o) return;
      brouillon = JSON.parse(JSON.stringify(o));
      if (type === "classe") {
        if (!Array.isArray(brouillon.domaines)) brouillon.domaines = [];
        while (brouillon.domaines.length < 2) brouillon.domaines.push("");
      }
    } else {
      brouillon = Object.assign(defauts(type), pre || {});
    }
    etat.type = type;
    etat.edition = { type: type, id: id || null, brouillon: brouillon };
    rendre();
    var f = racine.querySelector(".perso-form");
    if (f) {
      f.scrollIntoView({ behavior: "smooth", block: "start" });
      var premier = f.querySelector("input[type=text]");
      if (premier) premier.focus();
    }
  }

  function enregistrer(nouvelle) {
    var ed = etat.edition;
    if (!ed) return;
    var b = ed.brouillon;
    var sch = SCHEMAS[ed.type];
    for (var i = 0; i < sch.length; i++) {
      var f = sch[i];
      if (!f.req) continue;
      var v = lireChemin(b, f.k);
      if (v === undefined || v === null || String(v).trim() === "") {
        DH.alerte("Le champ « " + f.l + " » est obligatoire.");
        return;
      }
    }
    if (ed.type === "classe" && b.domaines[0] === b.domaines[1]) {
      DH.alerte("Une classe a deux domaines différents.");
      return;
    }
    if (ed.type === "domaine") {
      var nomD = String(b.nom || "").trim();
      if (P.nomsOfficiels()[nomD]) {
        DH.alerte("« " + nomD + " » est un domaine du jeu : choisissez un autre nom.");
        return;
      }
      if (P.liste("domaine").some(function (x) { return x.nom === nomD && x.id !== ed.id; })) {
        DH.alerte("Vous avez déjà un domaine nommé « " + nomD + " ».");
        return;
      }
    }
    if (ed.type === "carte") {
      var autres = P.liste("carte").filter(function (c) { return c.domaine === b.domaine && c.id !== ed.id; });
      if (autres.length >= P.MAX_CARTES) {
        DH.alerte("Le domaine « " + b.domaine + " » a déjà ses " + P.MAX_CARTES + " cartes.");
        return;
      }
      var niv = parseInt(b.niveau, 10) || 1;
      var memeNiv = autres.filter(function (c) { return c.niveau === niv; }).length;
      if (memeNiv >= P.quotaNiveau(niv)) {
        var libres = niveauxLibres(b.domaine, ed.id);
        DH.alerte("Le niveau " + niv + " de « " + b.domaine + " » est complet (" + P.quotaNiveau(niv) + " carte" + (P.quotaNiveau(niv) > 1 ? "s" : "") + ").\n" + (libres.length ? "Niveaux encore libres : " + libres.join(", ") + "." : ""));
        return;
      }
    }
    var res = ed.id ? P.modifier(ed.type, ed.id, b) : P.ajouter(ed.type, b);
    if (!res) {
      DH.alerte("Enregistrement impossible : le nom est obligatoire.");
      return;
    }
    DH.toast((TYPES[ed.type].label) + " « " + res.nom + " » enregistré" + (TYPES[ed.type].f ? "e" : "") + ".", 2500);
    rafraichirCatalogue();
    if (nouvelle) {
      var n = defauts(ed.type);
      n.source = b.source || n.source;
      if (ed.type === "carte") {
        var libres2 = niveauxLibres(b.domaine, null);
        if (!libres2.length) {
          DH.toast("Le domaine « " + b.domaine + " » a ses " + P.MAX_CARTES + " cartes.", 3500);
          etat.edition = null;
          rendre();
          return;
        }
        n.domaine = b.domaine;
        n.niveau = libres2[0];
        n.type = b.type;
      }
      etat.edition = { type: ed.type, id: null, brouillon: n };
    } else {
      etat.edition = null;
    }
    rendre();
    if (nouvelle) {
      var f2 = racine.querySelector(".perso-form");
      if (f2) f2.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  // niveaux de 1 à 10 où il reste de la place dans ce domaine
  function niveauxLibres(domaine, exclureId) {
    var cartes = P.liste("carte").filter(function (c) { return c.domaine === domaine && c.id !== exclureId; });
    var out = [];
    for (var n = 1; n <= 10; n++) {
      if (cartes.filter(function (c) { return c.niveau === n; }).length < P.quotaNiveau(n)) out.push(n);
    }
    return out;
  }

  // Tableau des places : pour chaque domaine créé, les 21 cartes niveau par niveau
  function rendrePlaces(parent) {
    var d = P.lire();
    var bloc = DH.el("div", "perso-places");
    if (!d.domaines.length) {
      bloc.appendChild(DH.el("div", "perso-vide", "Aucun domaine créé pour l'instant. Créez d'abord un domaine (bouton « Domaines » ci-dessus), puis ses 21 cartes ici."));
      parent.appendChild(bloc);
      return;
    }
    d.domaines.forEach(function (dm) {
      var cartes = d.cartes.filter(function (c) { return c.domaine === dm.nom; });
      var box = DH.el("div", "perso-domaine");
      box.style.borderLeftColor = dm.couleur;
      var tete = DH.el("div", "perso-domaine-tete");
      tete.appendChild(DH.el("span", "nom", dm.nom + (dm.actif === false ? " (masqué)" : "")));
      tete.appendChild(DH.el("span", "resume", cartes.length + " / " + P.MAX_CARTES + " cartes" + (cartes.length === P.MAX_CARTES ? " : complet" : "")));
      box.appendChild(tete);
      var ligne = DH.el("div", "perso-niveaux");
      for (var n = 1; n <= 10; n++) {
        (function (n) {
          var a = cartes.filter(function (c) { return c.niveau === n; }).length;
          var q = P.quotaNiveau(n);
          var b = DH.el("button", "perso-niv" + (a >= q ? " plein" : ""), "Niv. " + n + " : " + a + "/" + q);
          b.type = "button";
          b.title = a >= q ? "Niveau complet" : "Créer une carte de niveau " + n;
          b.addEventListener("click", function () {
            if (a >= q) { DH.toast("Le niveau " + n + " de « " + dm.nom + " » est complet.", 2500); return; }
            ouvrirFormulaire("carte", null, { domaine: dm.nom, niveau: n });
          });
          ligne.appendChild(b);
        })(n);
      }
      box.appendChild(ligne);
      bloc.appendChild(box);
    });
    parent.appendChild(bloc);
  }

  // ---------- liste ----------
  function resume(type, o) {
    switch (type) {
      case "classe": return (o.domaines || []).join(" et ") + " (" + ((o.sous_classes_nb) || 0) + ")";
      case "sous_classe": return "Classe : " + o.classe;
      case "domaine": return (o.nb || 0) + " / " + P.MAX_CARTES + " cartes";
      case "carte": return o.domaine + ", niveau " + o.niveau + ", " + o.type;
      case "environnement": return "Palier " + o.palier + ", " + o.type + ", difficulté " + o.difficulte;
      case "arme_principale":
      case "arme_secondaire": return "Palier " + o.palier + ", " + o.type + ", " + o.degats;
      case "armure": return "Palier " + o.palier + ", seuils " + o.seuil_dommages_mineurs + "/" + o.seuil_dommages_majeurs + ", base " + o.valeur_base;
      default: return o.rarete + (o.jet ? ", jet " + o.jet : ", objet de campagne");
    }
  }
  function articleNouveau(t) { return TYPES[t].f ? "Nouvelle" : t === "environnement" ? "Nouvel" : "Nouveau"; }
  function cle(type, id) { return type + ":" + id; }
  function nbSelection() { return Object.keys(etat.selection).length; }

  function rendreListe(cont) {
    var d = P.lire();
    var items = d[TYPES[etat.type].cle].slice();
    if (etat.type === "classe") {
      items.forEach(function (c) {
        c.sous_classes_nb = d.sous_classes.filter(function (s) { return s.classe === c.nom; }).length;
      });
    }
    if (etat.type === "domaine") {
      items.forEach(function (x) { x.nb = d.cartes.filter(function (c) { return c.domaine === x.nom; }).length; });
    }
    var q = etat.recherche.toLowerCase();
    if (q) items = items.filter(function (o) { return (o.nom + " " + (o.description || "")).toLowerCase().indexOf(q) >= 0; });
    items.sort(function (a, b) {
      if (etat.type === "carte") {
        return a.domaine.localeCompare(b.domaine, "fr", { sensitivity: "base" }) || a.niveau - b.niveau || a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" });
      }
      return a.nom.localeCompare(b.nom, "fr", { sensitivity: "base" });
    });

    if (!items.length) {
      cont.appendChild(DH.el("div", "perso-vide", d[TYPES[etat.type].cle].length ? "Aucune création ne correspond à la recherche." : "Aucune création de ce type pour l'instant. Utilisez le bouton de création ou « Importer un fichier »."));
      return;
    }
    items.forEach(function (o) {
      var l = DH.el("div", "perso-ligne" + (o.actif === false ? " inactif" : ""));
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!etat.selection[cle(etat.type, o.id)];
      cb.setAttribute("aria-label", "Sélectionner " + o.nom);
      cb.addEventListener("change", function () {
        if (cb.checked) etat.selection[cle(etat.type, o.id)] = { type: etat.type, id: o.id };
        else delete etat.selection[cle(etat.type, o.id)];
        majCompteurs();
      });
      l.appendChild(cb);
      l.appendChild(DH.el("span", "nom", o.nom));
      l.appendChild(DH.el("span", "resume", resume(etat.type, o) + (o.actif === false ? " (masquée)" : "")));
      var bs = DH.el("div", "boutons");
      function bouton(txt, cls, fn) {
        var b = DH.el("button", "perso-btn petit" + (cls ? " " + cls : ""), txt);
        b.type = "button";
        b.addEventListener("click", fn);
        bs.appendChild(b);
      }
      bouton("modifier", "", function () { ouvrirFormulaire(etat.type, o.id); });
      bouton("dupliquer", "", function () {
        P.dupliquer(etat.type, o.id);
        rafraichirCatalogue();
        rendre();
      });
      bouton(o.actif === false ? "afficher" : "masquer", "", function () {
        P.basculerActif(etat.type, o.id);
        rafraichirCatalogue();
        rendre();
      });
      bouton("exporter", "", function () { P.exporter([{ type: etat.type, id: o.id }], etat.avecSC); });
      bouton("supprimer", "danger", async function () {
        var ok = await DH.confirmer("Supprimer « " + o.nom + " » ?" + (etat.type === "classe" ? "\nSes sous-classes créées seront supprimées aussi." : "") + (etat.type === "domaine" ? "\nSes cartes seront supprimées aussi." : ""), { titre: "Supprimer", oui: "supprimer", danger: true });
        if (!ok) return;
        delete etat.selection[cle(etat.type, o.id)];
        P.supprimer([{ type: etat.type, id: o.id }]);
        rafraichirCatalogue();
        rendre();
      });
      l.appendChild(bs);
      cont.appendChild(l);
    });
  }

  var elCompte = null, btnExpSel = null, btnSupSel = null;
  function majCompteurs() {
    var n = nbSelection();
    if (elCompte) elCompte.textContent = n + " sélectionnée" + (n > 1 ? "s" : "") + " sur " + P.total() + " création" + (P.total() > 1 ? "s" : "");
    if (btnExpSel) { btnExpSel.disabled = !n; btnExpSel.textContent = "Exporter la sélection" + (n ? " (" + n + ")" : ""); }
    if (btnSupSel) { btnSupSel.disabled = !n; btnSupSel.textContent = "Supprimer la sélection" + (n ? " (" + n + ")" : ""); }
  }

  // ---------- rendu général ----------
  function rendre() {
    racine.innerHTML = "";
    racine.appendChild(
      DH.el("p", "perso-aide",
        "Créez ici vos propres classes, sous-classes, cartes de domaine, environnements et équipements. " +
        "Une création apparaît ensuite dans les listes de la fiche (index.html), les environnements dans l'écran MJ, " +
        "et tout est inclus dans la sauvegarde de campagne. Exportez à l'unité ou en lot pour les partager."),
    );

    // choix du type
    var types = DH.el("div", "perso-types");
    var d = P.lire();
    ORDRE.forEach(function (t) {
      var b = DH.el("button", t === etat.type ? "actif" : "", TYPES[t].pluriel + " (" + d[TYPES[t].cle].length + ")");
      b.type = "button";
      b.addEventListener("click", function () {
        etat.type = t;
        if (etat.edition && etat.edition.type !== t) etat.edition = null;
        rendre();
      });
      types.appendChild(b);
    });
    racine.appendChild(types);

    // formulaire
    if (etat.edition) racine.appendChild(construireFormulaire());

    // places des domaines (cartes)
    if (etat.type === "carte") rendrePlaces(racine);

    // barre d'actions
    var barre = DH.el("div", "perso-actions");
    function btn(txt, cls, fn) {
      var b = DH.el("button", "perso-btn" + (cls ? " " + cls : ""), txt);
      b.type = "button";
      b.addEventListener("click", fn);
      barre.appendChild(b);
      return b;
    }
    btn(articleNouveau(etat.type) + " " + TYPES[etat.type].label.toLowerCase(), "principal", function () { ouvrirFormulaire(etat.type, null); });
    var input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.style.display = "none";
    input.addEventListener("change", function () {
      P.importerFichier(input, function () { rafraichirCatalogue(); rendre(); });
    });
    btn("Importer un fichier…", "", function () { input.click(); });
    barre.appendChild(input);
    btnExpSel = btn("Exporter la sélection", "", function () {
      P.exporter(Object.keys(etat.selection).map(function (k) { return etat.selection[k]; }), etat.avecSC);
    });
    btn("Tout exporter", "", function () { P.exporter(P.toutSelectionner(), true); });
    btnSupSel = btn("Supprimer la sélection", "danger", async function () {
      var sel = Object.keys(etat.selection).map(function (k) { return etat.selection[k]; });
      if (!sel.length) return;
      var ok = await DH.confirmer("Supprimer " + sel.length + " création" + (sel.length > 1 ? "s" : "") + " ?\nLes sous-classes d'une classe supprimée, et les cartes d'un domaine supprimé, le sont aussi.", { titre: "Supprimer la sélection", oui: "supprimer", danger: true });
      if (!ok) return;
      P.supprimer(sel);
      etat.selection = {};
      rafraichirCatalogue();
      rendre();
    });
    racine.appendChild(barre);

    var barre2 = DH.el("div", "perso-actions");
    var rech = document.createElement("input");
    rech.type = "text";
    rech.placeholder = "rechercher dans cette liste…";
    rech.value = etat.recherche;
    rech.addEventListener("input", function () {
      etat.recherche = rech.value.trim();
      var l = racine.querySelector(".perso-liste");
      l.innerHTML = "";
      rendreListe(l);
    });
    barre2.appendChild(rech);
    var tous = document.createElement("label");
    var cbTous = document.createElement("input");
    cbTous.type = "checkbox";
    tous.appendChild(cbTous);
    tous.appendChild(document.createTextNode("tout cocher dans cette liste"));
    cbTous.addEventListener("change", function () {
      P.toutSelectionner(etat.type).forEach(function (s) {
        if (cbTous.checked) etat.selection[cle(s.type, s.id)] = s; else delete etat.selection[cle(s.type, s.id)];
      });
      rendre();
    });
    barre2.appendChild(tous);
    var lsc = document.createElement("label");
    var cbSC = document.createElement("input");
    cbSC.type = "checkbox";
    cbSC.checked = etat.avecSC;
    cbSC.addEventListener("change", function () { etat.avecSC = cbSC.checked; });
    lsc.appendChild(cbSC);
    lsc.appendChild(document.createTextNode("joindre les éléments liés (sous-classes d'une classe, cartes d'un domaine)"));
    barre2.appendChild(lsc);
    elCompte = DH.el("span", "perso-compte", "");
    barre2.appendChild(elCompte);
    racine.appendChild(barre2);

    var liste = DH.el("div", "perso-liste");
    rendreListe(liste);
    racine.appendChild(liste);
    majCompteurs();
  }

  function construireFormulaire() {
    var ed = etat.edition;
    var form = DH.el("div", "perso-form");
    form.appendChild(DH.el("h2", "", (ed.id ? "Modifier : " : "Nouvelle création : ") + TYPES[ed.type].label));
    var grille = DH.el("div", "perso-grille");
    SCHEMAS[ed.type].forEach(function (f) {
      if (f.g) {
        var g = DH.el("div", "perso-groupe large", f.g);
        grille.appendChild(g);
        return;
      }
      var c = creerChamp(f, ed.brouillon);
      grille.appendChild(c);
    });
    form.appendChild(grille);
    var pied = DH.el("div", "perso-form-pied");
    function b(txt, cls, fn) {
      var x = DH.el("button", "perso-btn" + (cls ? " " + cls : ""), txt);
      x.type = "button";
      x.addEventListener("click", fn);
      pied.appendChild(x);
    }
    b("Enregistrer", "principal", function () { enregistrer(false); });
    b("Enregistrer et en créer une autre", "", function () { enregistrer(true); });
    b("Annuler", "", function () { etat.edition = null; rendre(); });
    form.appendChild(pied);
    return form;
  }

  // ---------- rafraîchir les autres onglets du catalogue ----------
  function rafraichirCatalogue() {
    if (typeof CATEGORIES === "undefined") return;
    CATEGORIES.forEach(function (cat) {
      var st = etatCategories[cat.id];
      st.filtres = {};
      document.querySelectorAll("#panneau-" + cat.id + " .barre-outils select").forEach(function (s) {
        while (s.options.length > 1) s.remove(1);
        s.value = "";
      });
      peuplerFiltres(cat);
      rendreTable(cat.id);
    });
    reconstruireCartes();
  }

  // Les domaines créés changent les sections et les pastilles de l'onglet cartes : on le reconstruit.
  function reconstruireCartes() {
    if (typeof construireOngletCartes !== "function" || typeof COULEURS_DOMAINE === "undefined") return;
    var actif = document.querySelector(".onglet-btn.active");
    var courant = actif ? actif.dataset.cat : null;
    // couleurs : on retire celles des anciens domaines créés, puis on remet les actuels
    var offs = P.nomsOfficiels();
    Object.keys(COULEURS_DOMAINE).forEach(function (k) { if (!offs[k]) delete COULEURS_DOMAINE[k]; });
    if (typeof DOMAINES_DATA !== "undefined") {
      DOMAINES_DATA.domaines.forEach(function (x) { if (x.perso && x.couleur) COULEURS_DOMAINE[x.nom] = x.couleur; });
    }
    ORDRE_DOMAINES.length = 0;
    Object.keys(COULEURS_DOMAINE).sort(function (a, b) { return a.localeCompare(b); }).forEach(function (k) { ORDRE_DOMAINES.push(k); });
    // reconstruction
    var ancienBtn = document.querySelector('.onglet-btn[data-cat="cartes_domaine"]');
    var ancienPan = document.getElementById("panneau-cartes_domaine");
    if (ancienBtn) ancienBtn.remove();
    if (ancienPan) ancienPan.remove();
    etatCartes.recherche = ""; etatCartes.niveau = ""; etatCartes.type = ""; etatCartes.source = ""; etatCartes.domaine = "";
    construireOngletCartes();
    // « Mes créations » reste le dernier onglet
    var btnMes = document.querySelector('.onglet-btn[data-cat="mes_creations"]');
    var panMes = document.getElementById("panneau-mes_creations");
    if (btnMes) btnMes.parentNode.appendChild(btnMes);
    if (panMes) panMes.parentNode.appendChild(panMes);
    ajouterBoutonsCreer();
    if (courant) activerOnglet(courant);
  }

  // ---------- boutons « Créer » sur les autres onglets ----------
  var CORRESP = { cartes_domaine: "carte" };
  function ajouterBoutonsCreer() {
    document.querySelectorAll(".panneau").forEach(function (p) {
      var id = p.id.replace(/^panneau-/, "");
      var type = CORRESP[id] || id;
      if (!TYPES[type]) return;
      var barre = p.querySelector(".barre-outils");
      if (!barre) return;
      if (barre.querySelector(".perso-btn-creer")) return;
      var compte = barre.querySelector(".compte-resultats");
      var types = id === "cartes_domaine" ? ["domaine", "carte"] : [type];
      types.forEach(function (t) {
        var b = DH.el("button", "perso-btn petit perso-btn-creer", "Créer : " + TYPES[t].label.toLowerCase());
        b.type = "button";
        b.addEventListener("click", function () { ouvrirOnglet(t); });
        barre.insertBefore(b, compte);
      });
    });
  }

  function ouvrirOnglet(type) {
    activerOnglet("mes_creations");
    if (type) {
      etat.type = type;
      ouvrirFormulaire(type, null);
    }
  }

  function init() {
    injecterStyle();
    var onglets = document.getElementById("onglets");
    var panneaux = document.getElementById("panneaux");
    if (!onglets || !panneaux) return;
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "onglet-btn";
    btn.textContent = "Mes créations";
    btn.dataset.cat = "mes_creations";
    btn.onclick = function () { activerOnglet("mes_creations"); };
    onglets.appendChild(btn);
    var panneau = document.createElement("div");
    panneau.className = "panneau";
    panneau.id = "panneau-mes_creations";
    racine = document.createElement("div");
    panneau.appendChild(racine);
    panneaux.appendChild(panneau);
    rendre();
    ajouterBoutonsCreer();
    // lien depuis la fiche : catalogue.html#creer-classe, #creer-sous_classe, #mes-creations ...
    var h = (location.hash || "").replace(/^#/, "");
    if (h === "mes-creations") ouvrirOnglet(null);
    else if (/^creer-/.test(h) && TYPES[h.slice(6)]) ouvrirOnglet(h.slice(6));
  }

  window.CataloguePerso = { init: init, ouvrirOnglet: ouvrirOnglet, rafraichir: rafraichirCatalogue };
  document.addEventListener("DOMContentLoaded", init);
})();
