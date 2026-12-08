/* ============================================================
   contenu_perso.js : créations personnalisées (classes, sous-classes,
   cartes de domaine, environnements, armes, armures, butin, consommables)

   - Les créations sont gardées dans le navigateur (clé CLE ci-dessous),
     et sont incluses dans la sauvegarde de campagne (campagne.js).
   - Au chargement, elles sont ajoutées aux données du jeu (CLASSES_DATA,
     CARTE_DATA, ENVIRONNEMENTS_DATA, ARME_*_DATA, ARMURE_DATA, BUTIN_DATA,
     CONSOMMABLE_DATA) : toutes les pages qui chargent ce fichier les voient
     comme n'importe quelle donnée officielle (marquées perso: true).
   - Export / import en fichier JSON, à l'unité ou en lot.

   À charger APRÈS commun.js et APRÈS les fichiers de données du jeu.
   Expose DH.perso.
   ============================================================ */
(function () {
  "use strict";
  if (!window.DH || !DH.stockage) return;

  var CLE = "daggerheart-contenu-perso-v1";
  var FORMAT = "la-petite-dague-contenu-perso";
  var SOURCE_DEFAUT = "Création personnelle";

  // type -> { cle (dans le stockage), label, pluriel, genre, cible () -> tableau des données du jeu }
  var TYPES = {
    classe: {
      cle: "classes", label: "Classe", pluriel: "Classes", f: true,
      cible: function () { return typeof CLASSES_DATA !== "undefined" ? CLASSES_DATA.classes : null; },
    },
    sous_classe: {
      cle: "sous_classes", label: "Sous-classe", pluriel: "Sous-classes", f: true,
      cible: function () { return null; }, // rangées dans la classe parente
    },
    domaine: {
      cle: "domaines", label: "Domaine", pluriel: "Domaines",
      cible: function () { return typeof DOMAINES_DATA !== "undefined" ? DOMAINES_DATA.domaines : null; },
    },
    carte: {
      cle: "cartes", label: "Carte de domaine", pluriel: "Cartes de domaine", f: true,
      cible: function () { return typeof CARTE_DATA !== "undefined" ? CARTE_DATA.cartes : null; },
    },
    environnement: {
      cle: "environnements", label: "Environnement", pluriel: "Environnements",
      cible: function () { return typeof ENVIRONNEMENTS_DATA !== "undefined" ? ENVIRONNEMENTS_DATA.environnements : null; },
    },
    arme_principale: {
      cle: "armes_principales", label: "Arme principale", pluriel: "Armes principales", f: true,
      cible: function () { return typeof ARME_PRINCIPALE_DATA !== "undefined" ? ARME_PRINCIPALE_DATA.armes_principales : null; },
    },
    arme_secondaire: {
      cle: "armes_secondaires", label: "Arme secondaire", pluriel: "Armes secondaires", f: true,
      cible: function () { return typeof ARME_SECONDAIRE_DATA !== "undefined" ? ARME_SECONDAIRE_DATA.armes_secondaires : null; },
    },
    armure: {
      cle: "armures", label: "Armure", pluriel: "Armures", f: true,
      cible: function () { return typeof ARMURE_DATA !== "undefined" ? ARMURE_DATA.armures : null; },
    },
    butin: {
      cle: "butins", label: "Butin", pluriel: "Butins",
      cible: function () { return typeof BUTIN_DATA !== "undefined" ? BUTIN_DATA.butins : null; },
    },
    consommable: {
      cle: "consommables", label: "Consommable", pluriel: "Consommables",
      cible: function () { return typeof CONSOMMABLE_DATA !== "undefined" ? CONSOMMABLE_DATA.consommables : null; },
    },
  };
  var ORDRE = ["classe", "sous_classe", "domaine", "carte", "environnement", "arme_principale", "arme_secondaire", "armure", "butin", "consommable"];
  // Un domaine compte exactement 21 cartes : 3 de niveau 1, puis 2 pour chaque niveau de 2 à 10.
  var MAX_CARTES = 21;
  function quotaNiveau(n) { return n === 1 ? 3 : 2; }
  var ATTRIBUTS = ["agilite", "force", "finesse", "instinct", "presence", "savoir"];

  // ---------- nettoyage (les fichiers importés ne sont pas fiables) ----------
  function txt(v, max) {
    if (v === null || v === undefined) return "";
    // pas de balises HTML : certaines pages affichent ces textes en HTML
    var s = String(v).replace(/<[^>]*>/g, "").replace(/</g, "\u2039").replace(/>/g, "\u203A");
    s = s.replace(/\r\n?/g, "\n");
    return s.trim().slice(0, max || 6000);
  }
  function nb(v, defaut, min, max) {
    var n = typeof v === "number" ? v : parseFloat(String(v === null || v === undefined ? "" : v).replace(",", "."));
    if (!isFinite(n)) return defaut;
    if (min !== undefined && n < min) n = min;
    if (max !== undefined && n > max) n = max;
    return n;
  }
  function entier(v, defaut, min, max) {
    var n = nb(v, defaut, min, max);
    return n === null || n === undefined ? n : Math.round(n);
  }
  function apt(o) {
    if (!o || typeof o !== "object") return null;
    var nom = txt(o.nom, 200), d = txt(o.description, 3000);
    if (!nom && !d) return null;
    return { nom: nom, description: d };
  }
  function listeNomDesc(l) {
    if (!Array.isArray(l)) return [];
    return l.map(apt).filter(Boolean).slice(0, 40);
  }
  function listeTxt(l) {
    if (typeof l === "string") l = l.split("\n");
    if (!Array.isArray(l)) return [];
    return l.map(function (x) { return txt(x, 300); }).filter(Boolean).slice(0, 40);
  }
  function genId() {
    return "perso-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 7);
  }

  // Retourne un objet propre pour le type donné (ou null s'il n'a pas de nom)
  function nettoyer(type, o) {
    if (!o || typeof o !== "object") return null;
    var nom = txt(o.nom, 200);
    if (!nom) return null;
    var base = {
      id: /^[\w.\-]{3,80}$/.test(String(o.id || "")) ? String(o.id) : genId(),
      actif: o.actif === false ? false : true,
      source: txt(o.source, 200) || SOURCE_DEFAUT,
      nom: nom,
    };
    var r = base;
    switch (type) {
      case "classe": {
        var eq = o.equipement_depart || {};
        var at = eq.attributs || {};
        var attr = {};
        ATTRIBUTS.forEach(function (k) { attr[k] = entier(at[k], 0, -5, 10); });
        var doms = Array.isArray(o.domaines) ? o.domaines.map(function (d) { return txt(d, 60); }).filter(Boolean).slice(0, 2) : [];
        r.description = txt(o.description);
        r.domaines = doms;
        r.aptitude_espoir = apt(o.aptitude_espoir) || { nom: "", description: "" };
        r.aptitudes_classe = listeNomDesc(o.aptitudes_classe);
        r.equipement_depart = {
          esquive: entier(eq.esquive, 10, 0, 30),
          points_blessure: entier(eq.points_blessure, 6, 1, 30),
          objets_classe: listeTxt(eq.objets_classe),
          attributs: attr,
          arme_primaire: txt(eq.arme_primaire, 200),
          arme_secondaire: txt(eq.arme_secondaire, 200),
          armure: txt(eq.armure, 200),
        };
        r.sous_classes = [];
        if (o.trait_incantation) r.trait_incantation = txt(o.trait_incantation, 60);
        break;
      }
      case "sous_classe": {
        var p = o.paliers || {};
        r.classe = txt(o.classe, 200);
        r.description = txt(o.description);
        r.trait_incantation = txt(o.trait_incantation, 60);
        r.paliers = {
          base: listeNomDesc(p.base),
          specialisation: listeNomDesc(p.specialisation),
          maitrise: listeNomDesc(p.maitrise),
        };
        break;
      }
      case "domaine": {
        var coul = String(o.couleur || "").trim();
        r.description = txt(o.description);
        r.couleur = /^#[0-9a-fA-F]{6}$/.test(coul) ? coul.toLowerCase() : "#6a5acd";
        break;
      }
      case "carte":
        r.domaine = txt(o.domaine, 60);
        r.niveau = entier(o.niveau, 1, 1, 10);
        r.type = txt(o.type, 40) || "Sort";
        r.description = txt(o.description);
        r.cout_rappel = entier(o.cout_rappel, 0, 0, 10);
        break;
      case "environnement":
        r.palier = entier(o.palier, 1, 1, 4);
        r.type = txt(o.type, 60) || "Exploration";
        r.description = txt(o.description);
        r.impulsions = txt(o.impulsions);
        r.difficulte = entier(o.difficulte, 12, 0, 40);
        r.adversaires = txt(o.adversaires, 1000);
        r.aptitudes = (Array.isArray(o.aptitudes) ? o.aptitudes : []).map(function (a) {
          if (!a || !txt(a.nom)) return null;
          return { nom: txt(a.nom, 200), tag: txt(a.tag, 40) || "Passive", texte: txt(a.texte), questions: txt(a.questions) };
        }).filter(Boolean).slice(0, 12);
        break;
      case "arme_principale":
      case "arme_secondaire":
        r.palier = entier(o.palier, 1, 1, 4);
        r.type = txt(o.type, 40) || "Physique";
        r.trait = txt(o.trait, 60);
        r.portee = txt(o.portee, 60);
        r.degats = txt(o.degats, 100);
        r.encombrement = txt(o.encombrement, 60) || null;
        r.aptitude = apt(o.aptitude);
        break;
      case "armure":
        r.palier = entier(o.palier, 1, 1, 4);
        r.seuil_dommages_mineurs = entier(o.seuil_dommages_mineurs, 5, 0, 99);
        r.seuil_dommages_majeurs = entier(o.seuil_dommages_majeurs, 11, 0, 99);
        r.valeur_base = entier(o.valeur_base, 3, 0, 20);
        r.aptitude = apt(o.aptitude);
        break;
      case "butin":
      case "consommable":
        r.jet = o.jet === null || o.jet === undefined || o.jet === "" ? null : entier(o.jet, null, 1, 999);
        r.rarete = txt(o.rarete, 60) || "Ordinaire";
        r.description = txt(o.description);
        break;
      default:
        return null;
    }
    return r;
  }

  // ---------- stockage ----------
  function vide() {
    var d = {};
    ORDRE.forEach(function (t) { d[TYPES[t].cle] = []; });
    return d;
  }
  // Noms des domaines du jeu de base (on n'y touche pas)
  function nomsOfficiels() {
    var n = {};
    if (typeof DOMAINES_DATA !== "undefined") DOMAINES_DATA.domaines.forEach(function (x) { if (!x.perso) n[x.nom] = true; });
    if (typeof CARTE_DATA !== "undefined") CARTE_DATA.cartes.forEach(function (x) { if (!x.perso) n[x.domaine] = true; });
    return n;
  }
  // Règles : pas de domaine au nom d'un domaine officiel ni en double ; une carte appartient à un
  // domaine créé ; 21 cartes maximum par domaine, avec les places de chaque niveau.
  // Retire ce qui ne respecte pas les règles et renvoie le nombre d'éléments retirés.
  function appliquerRegles(d) {
    var retires = 0;
    var off = nomsOfficiels();
    var vus = {};
    d.domaines = d.domaines.filter(function (x) {
      if (off[x.nom] || vus[x.nom]) { retires++; return false; }
      vus[x.nom] = true;
      return true;
    });
    var places = {}; // domaine -> {total, niveaux:{}}
    d.cartes = d.cartes.filter(function (c) {
      if (!vus[c.domaine]) { retires++; return false; }
      var pl = places[c.domaine] || (places[c.domaine] = { total: 0, niv: {} });
      var n = pl.niv[c.niveau] || 0;
      if (pl.total >= MAX_CARTES || n >= quotaNiveau(c.niveau)) { retires++; return false; }
      pl.total++;
      pl.niv[c.niveau] = n + 1;
      return true;
    });
    return retires;
  }
  function lire() {
    var brut = DH.stockage.lireJSON(CLE, null);
    var d = vide();
    if (brut && typeof brut === "object") {
      ORDRE.forEach(function (t) {
        var l = brut[TYPES[t].cle];
        if (!Array.isArray(l)) return;
        d[TYPES[t].cle] = l.map(function (o) { return nettoyer(t, o); }).filter(Boolean);
      });
    }
    appliquerRegles(d);
    return d;
  }
  function ecrire(d) {
    var ok = DH.stockage.ecrireJSON(CLE, d);
    fusionner(d);
    return ok;
  }
  function liste(type) {
    return lire()[TYPES[type].cle];
  }
  function total(d) {
    d = d || lire();
    return ORDRE.reduce(function (n, t) { return n + d[TYPES[t].cle].length; }, 0);
  }

  // ---------- fusion dans les données du jeu ----------
  function copieJeu(o) {
    var c = JSON.parse(JSON.stringify(o));
    delete c.actif;
    c.perso = true;
    return c;
  }
  function fusionner(d) {
    d = d || lire();
    // 1. on retire les anciennes créations
    ORDRE.forEach(function (t) {
      var cible = TYPES[t].cible();
      if (!cible) return;
      for (var i = cible.length - 1; i >= 0; i--) if (cible[i] && cible[i].perso) cible.splice(i, 1);
    });
    var classes = TYPES.classe.cible();
    if (classes) {
      classes.forEach(function (c) {
        if (!Array.isArray(c.sous_classes)) return;
        for (var i = c.sous_classes.length - 1; i >= 0; i--) if (c.sous_classes[i] && c.sous_classes[i].perso) c.sous_classes.splice(i, 1);
      });
    }
    // 2. on ajoute les créations actives (domaines avant cartes, classes avant sous-classes)
    var domainesActifs = {};
    d.domaines.forEach(function (x) { if (x.actif !== false) domainesActifs[x.nom] = true; });
    ORDRE.forEach(function (t) {
      if (t === "sous_classe") return;
      var cible = TYPES[t].cible();
      if (!cible) return;
      d[TYPES[t].cle].forEach(function (o) {
        if (o.actif === false) return;
        if (t === "carte" && !domainesActifs[o.domaine]) return;
        cible.push(copieJeu(o));
      });
    });
    if (classes) {
      d.sous_classes.forEach(function (o) {
        if (o.actif === false) return;
        var parent = classes.filter(function (c) { return c.nom === o.classe; })[0];
        if (!parent) return;
        if (!Array.isArray(parent.sous_classes)) parent.sous_classes = [];
        var c = copieJeu(o);
        delete c.classe;
        parent.sous_classes.push(c);
      });
    }
  }

  // ---------- modifications ----------
  function ajouter(type, o) {
    var d = lire();
    var propre = nettoyer(type, Object.assign({}, o, { id: genId() }));
    if (!propre) return null;
    d[TYPES[type].cle].push(propre);
    ecrire(d);
    return propre;
  }
  function modifier(type, id, o) {
    var d = lire();
    var l = d[TYPES[type].cle];
    for (var i = 0; i < l.length; i++) {
      if (l[i].id === id) {
        var propre = nettoyer(type, Object.assign({}, o, { id: id }));
        if (!propre) return null;
        // renommer une classe : ses sous-classes suivent
        if (type === "classe" && l[i].nom !== propre.nom) {
          d.sous_classes.forEach(function (s) { if (s.classe === l[i].nom) s.classe = propre.nom; });
        }
        if (type === "domaine" && l[i].nom !== propre.nom) {
          d.cartes.forEach(function (c) { if (c.domaine === l[i].nom) c.domaine = propre.nom; });
        }
        l[i] = propre;
        ecrire(d);
        return propre;
      }
    }
    return null;
  }
  function trouver(type, id) {
    var l = liste(type);
    for (var i = 0; i < l.length; i++) if (l[i].id === id) return l[i];
    return null;
  }
  function dupliquer(type, id) {
    var o = trouver(type, id);
    if (!o) return null;
    var copie = JSON.parse(JSON.stringify(o));
    copie.nom = o.nom + " (copie)";
    return ajouter(type, copie);
  }
  // sel : [{type, id}]
  function supprimer(sel) {
    var d = lire();
    var noms = {};
    var nomsDom = {};
    sel.forEach(function (s) {
      var l = d[TYPES[s.type].cle];
      for (var i = l.length - 1; i >= 0; i--) {
        if (l[i].id === s.id) {
          if (s.type === "classe") noms[l[i].nom] = true;
          if (s.type === "domaine") nomsDom[l[i].nom] = true;
          l.splice(i, 1);
        }
      }
    });
    // une classe supprimée emporte ses sous-classes créées pour elle
    d.sous_classes = d.sous_classes.filter(function (s) { return !noms[s.classe]; });
    // un domaine supprimé emporte ses cartes
    d.cartes = d.cartes.filter(function (c) { return !nomsDom[c.domaine]; });
    ecrire(d);
  }
  function basculerActif(type, id) {
    var d = lire();
    d[TYPES[type].cle].forEach(function (o) { if (o.id === id) o.actif = o.actif === false; });
    ecrire(d);
  }

  // ---------- export ----------
  function slug(s) {
    return (DH.slug ? DH.slug(s) : String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-")).slice(0, 40) || "sans-nom";
  }
  // sel : [{type, id}] ; avecLies : ajoute les sous-classes des classes choisies et les cartes des
  // domaines choisis (le domaine d'une carte exportée est toujours ajouté, sinon l'import serait vide)
  function construireFichier(sel, avecLies) {
    var avecSousClasses = avecLies;
    var d = lire();
    var out = vide();
    var vus = {};
    function prendre(type, o) {
      var k = type + ":" + o.id;
      if (vus[k]) return;
      vus[k] = true;
      out[TYPES[type].cle].push(o);
    }
    sel.forEach(function (s) {
      var o = d[TYPES[s.type].cle].filter(function (x) { return x.id === s.id; })[0];
      if (!o) return;
      prendre(s.type, o);
      if (s.type === "classe" && avecSousClasses) {
        d.sous_classes.forEach(function (sc) { if (sc.classe === o.nom) prendre("sous_classe", sc); });
      }
      if (s.type === "domaine" && avecLies) {
        d.cartes.forEach(function (c) { if (c.domaine === o.nom) prendre("carte", c); });
      }
      if (s.type === "carte") {
        d.domaines.forEach(function (dm) { if (dm.nom === o.domaine) prendre("domaine", dm); });
      }
    });
    if (!total(out)) return null;
    return { format: FORMAT, version: 1, date: new Date().toISOString(), contenu: out };
  }
  function exporter(sel, avecLies) {
    var f = construireFichier(sel, avecLies);
    if (!f) {
      DH.alerte("Rien à exporter : sélectionnez au moins une création.");
      return false;
    }
    var nom;
    if (sel.length === 1) {
      nom = "perso-" + sel[0].type.replace(/_/g, "-") + "-" + slug((trouver(sel[0].type, sel[0].id) || {}).nom) + "-" + DH.dateDuJour() + ".json";
    } else {
      nom = "contenu-perso-" + DH.dateDuJour() + ".json";
    }
    DH.telechargerJSON(f, nom);
    DH.toast(total(f.contenu) + " création" + (total(f.contenu) > 1 ? "s" : "") + " exportée" + (total(f.contenu) > 1 ? "s" : "") + ".", 3000);
    return true;
  }
  function toutSelectionner(type) {
    var d = lire();
    var sel = [];
    ORDRE.forEach(function (t) {
      if (type && t !== type) return;
      d[TYPES[t].cle].forEach(function (o) { sel.push({ type: t, id: o.id }); });
    });
    return sel;
  }

  // ---------- import ----------
  // Accepte : un fichier d'export de ce module, ou un fichier au format des données du jeu
  // ({classes:[...]}, {cartes:[...]}, {environnements:[...]}, {armures:[...]}, etc.)
  function importerDonnees(data) {
    var contenu = data && data.format === FORMAT && data.contenu ? data.contenu : data;
    if (!contenu || typeof contenu !== "object") return null;
    var d = lire();
    var res = { ajoutes: 0, remplaces: 0, ignores: 0, parType: {} };
    var trouve = false;
    // classes avant sous-classes
    ORDRE.forEach(function (t) {
      var brut = contenu[TYPES[t].cle];
      if (!Array.isArray(brut)) return;
      trouve = true;
      brut.forEach(function (o) {
        // les classes d'un fichier "données du jeu" portent leurs sous-classes
        var extraSC = [];
        if (t === "classe" && o && Array.isArray(o.sous_classes)) {
          extraSC = o.sous_classes.map(function (sc) { return Object.assign({}, sc, { classe: o.nom, id: undefined }); });
        }
        var propre = nettoyer(t, o);
        if (!propre) { res.ignores++; return; }
        var l = d[TYPES[t].cle];
        var idx = -1;
        for (var i = 0; i < l.length; i++) if (l[i].id === propre.id) idx = i;
        if (idx >= 0) { l[idx] = propre; res.remplaces++; } else { l.push(propre); res.ajoutes++; }
        res.parType[t] = (res.parType[t] || 0) + 1;
        extraSC.forEach(function (sc) {
          var p2 = nettoyer("sous_classe", sc);
          if (!p2) return;
          d.sous_classes.push(p2);
          res.ajoutes++;
          res.parType.sous_classe = (res.parType.sous_classe || 0) + 1;
        });
      });
    });
    if (!trouve) return null;
    var retires = appliquerRegles(d);
    if (retires) {
      res.ignores += retires;
      res.ajoutes = Math.max(0, res.ajoutes - retires);
    }
    ecrire(d);
    return res;
  }
  function importerFichier(source, apres) {
    DH.lireJSONFichier(
      source,
      function (data) {
        var res = importerDonnees(data);
        if (!res || (!res.ajoutes && !res.remplaces)) {
          DH.alerte("Ce fichier ne contient aucune création utilisable.");
          return;
        }
        DH.toast(
          res.ajoutes + " ajoutée" + (res.ajoutes > 1 ? "s" : "") +
            (res.remplaces ? ", " + res.remplaces + " mise" + (res.remplaces > 1 ? "s" : "") + " à jour" : "") +
            (res.ignores ? ", " + res.ignores + " ignorée" + (res.ignores > 1 ? "s" : "") + " (sans nom, domaine officiel ou domaine complet)" : "") + ".",
          4000,
        );
        if (apres) apres(res);
      },
      function () {
        DH.alerte("Fichier illisible : ce n'est pas un fichier JSON valide.");
      },
    );
  }

  DH.perso = {
    CLE: CLE,
    FORMAT: FORMAT,
    SOURCE_DEFAUT: SOURCE_DEFAUT,
    TYPES: TYPES,
    ORDRE: ORDRE,
    ATTRIBUTS: ATTRIBUTS,
    MAX_CARTES: MAX_CARTES,
    quotaNiveau: quotaNiveau,
    nomsOfficiels: nomsOfficiels,
    lire: lire,
    liste: liste,
    total: total,
    trouver: trouver,
    nettoyer: nettoyer,
    ajouter: ajouter,
    modifier: modifier,
    dupliquer: dupliquer,
    supprimer: supprimer,
    basculerActif: basculerActif,
    exporter: exporter,
    toutSelectionner: toutSelectionner,
    importerFichier: importerFichier,
    fusionner: fusionner,
  };

  // Fusion au chargement de la page
  fusionner();
})();
