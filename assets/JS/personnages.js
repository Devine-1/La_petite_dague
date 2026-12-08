/* ============================================================
   personnages.js : plusieurs personnages + annuler / rétablir
   (page index.html, chargé avant fiche.js)

   - Chaque personnage a son emplacement (clé daggerheart-perso-<id>).
   - La liste est dans daggerheart-personnages-v1.
   - L'ancienne sauvegarde unique (daggerheart-fiche-autosave-v1) est
     reprise automatiquement comme premier personnage ; elle n'est pas
     supprimée.
   - Changer de personnage enregistre la fiche courante puis recharge
     la page : tout repart d'un état propre.
   - Annuler / Rétablir : historique des dernières modifications
     (gardé en mémoire tant que la page reste ouverte).

   Dépend de commun.js (objet DH). Utilise, définies dans fiche.js :
   collecterFiche, restaurerFiche, sauvegardeImmediate.
   ============================================================ */
(function () {
  "use strict";

  var CLE_INDEX = "daggerheart-personnages-v1";
  var PREFIXE = "daggerheart-perso-";
  var ANCIENNE_CLE = "daggerheart-fiche-autosave-v1";
  var HISTO_MAX = 30;
  var HISTO_OCTETS_MAX = 24 * 1024 * 1024;

  var index = null;

  // ---------- liste des personnages ----------
  function nouvelId() {
    return "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
  }
  function cle(id) {
    return PREFIXE + id;
  }
  function maintenant() {
    return new Date().toISOString();
  }
  function ecrireIndex() {
    DH.stockage.ecrireJSON(CLE_INDEX, index);
  }
  function entree(id) {
    for (var i = 0; i < index.liste.length; i++) if (index.liste[i].id === id) return index.liste[i];
    return null;
  }
  function nomChamp() {
    var el = document.querySelector('.header-block input[type="text"]');
    return (el && el.value.trim()) || "";
  }

  function init() {
    var lu = DH.stockage.lireJSON(CLE_INDEX, null);
    var valide =
      lu &&
      lu.version === 1 &&
      Array.isArray(lu.liste) &&
      lu.liste.length > 0 &&
      lu.liste.every(function (p) {
        return p && typeof p.id === "string" && p.id;
      });
    if (valide) {
      index = lu;
      if (!entree(index.actif)) index.actif = index.liste[0].id;
    } else {
      // première utilisation : on reprend l'ancienne sauvegarde unique
      var id = nouvelId();
      var ancienne = DH.stockage.lire(ANCIENNE_CLE);
      if (ancienne) DH.stockage.ecrire(cle(id), ancienne);
      index = {
        version: 1,
        actif: id,
        liste: [{ id: id, nom: "Personnage 1", nomManuel: false, modifie: maintenant() }],
      };
      ecrireIndex();
    }
    index.liste.forEach(function (p) {
      if (typeof p.nom !== "string" || !p.nom) p.nom = "Personnage sans nom";
    });
    majBoutons();
  }

  function cleActive() {
    return cle(index.actif);
  }

  // ---------- historique annuler / rétablir ----------
  var histo = [];
  var pos = -1;
  var restaureAttente = false;

  function octetsHisto() {
    return histo.reduce(function (a, s) {
      return a + s.length;
    }, 0);
  }

  // La fiche contient des horodatages « date » (aussi dans le résumé) qui changent
  // à chaque sauvegarde : on les ignore pour ne pas prendre un simple clic pour
  // une modification. (Dans le JSON, un texte saisi par l'utilisateur ne peut pas
  // produire la suite "date":" car ses guillemets sont échappés.)
  function normaliser(texte) {
    return texte.replace(/"date":"[^"]*"/g, '"date":""');
  }

  function enregistrer(texte) {
    texte = normaliser(texte);
    if (restaureAttente) {
      // état obtenu après un annuler/rétablir : on ajuste l'étape courante
      restaureAttente = false;
      if (pos >= 0) histo[pos] = texte;
      majBoutons();
      return false;
    }
    if (pos >= 0 && histo[pos] === texte) return false;
    histo.length = pos + 1; // une nouvelle modification efface les « rétablir »
    histo.push(texte);
    pos = histo.length - 1;
    while (histo.length > 2 && (histo.length > HISTO_MAX || octetsHisto() > HISTO_OCTETS_MAX)) {
      histo.shift();
      pos--;
    }
    majBoutons();
    return true;
  }

  function majBoutons() {
    var a = document.getElementById("btn-annuler");
    var r = document.getElementById("btn-retablir");
    if (a) a.disabled = !(pos > 0);
    if (r) r.disabled = !(pos >= 0 && pos < histo.length - 1);
    var n = document.getElementById("perso-nom-actif");
    if (n && index) {
      var e = entree(index.actif);
      n.textContent = e ? e.nom : "";
    }
  }

  function appliquer(texte) {
    var data;
    try {
      data = JSON.parse(texte);
    } catch (e) {
      return;
    }
    restaureAttente = true;
    restaurerFiche(data);
    majBoutons();
  }

  function annuler() {
    if (pos <= 0) {
      DH.toast("Rien à annuler.");
      return;
    }
    pos--;
    appliquer(histo[pos]);
    DH.toast("Modification annulée.");
  }
  function retablir() {
    if (pos < 0 || pos >= histo.length - 1) {
      DH.toast("Rien à rétablir.");
      return;
    }
    pos++;
    appliquer(histo[pos]);
    DH.toast("Modification rétablie.");
  }

  // Appelé par fiche.js après chaque sauvegarde automatique
  function apresSauvegarde(texte) {
    if (!enregistrer(texte)) return;
    var e = entree(index.actif);
    if (!e) return;
    e.modifie = maintenant();
    var nom = nomChamp();
    if (!e.nomManuel && nom) e.nom = nom;
    ecrireIndex();
    majBoutons();
  }

  // Appelé par fiche.js une fois la fiche restaurée au chargement
  function baseline() {
    try {
      var texte = normaliser(JSON.stringify(collecterFiche()));
      histo = [texte];
      pos = 0;
      var e = entree(index.actif);
      var nom = nomChamp();
      if (e && !e.nomManuel && nom && e.nom !== nom) {
        e.nom = nom;
        ecrireIndex();
      }
    } catch (err) {
      console.warn("[Personnages] historique indisponible :", err);
    }
    majBoutons();
  }

  // ---------- actions sur les personnages ----------
  function enregistrerCourant() {
    if (typeof sauvegardeImmediate === "function") sauvegardeImmediate();
  }

  function ouvrir(id) {
    if (!entree(id) || id === index.actif) return;
    enregistrerCourant();
    index.actif = id;
    ecrireIndex();
    DH.recharger();
  }

  function nouveau() {
    enregistrerCourant();
    var id = nouvelId();
    index.liste.push({ id: id, nom: "Nouveau personnage", nomManuel: false, modifie: maintenant() });
    index.actif = id;
    ecrireIndex();
    DH.recharger();
  }

  function dupliquer(id) {
    var e = entree(id);
    if (!e) return;
    if (id === index.actif) enregistrerCourant();
    var copieId = nouvelId();
    var brut = DH.stockage.lire(cle(id));
    if (brut) DH.stockage.ecrire(cle(copieId), brut);
    var pos0 = index.liste.indexOf(e);
    index.liste.splice(pos0 + 1, 0, {
      id: copieId,
      nom: e.nom + " (copie)",
      nomManuel: true,
      modifie: maintenant(),
    });
    ecrireIndex();
    DH.toast("Copie créée : « " + e.nom + " (copie) ».");
    rendre();
  }

  async function renommer(id) {
    var e = entree(id);
    if (!e) return;
    var saisie = await DH.demander("Nom de cet emplacement :", e.nom, { titre: "Renommer", oui: "renommer" });
    if (saisie === null) return;
    saisie = String(saisie).trim();
    if (saisie) {
      e.nom = saisie.slice(0, 80);
      e.nomManuel = true;
    } else {
      // vide : le nom suit de nouveau le nom du personnage dans la fiche
      e.nomManuel = false;
      if (id === index.actif && nomChamp()) e.nom = nomChamp();
    }
    ecrireIndex();
    majBoutons();
    rendre();
  }

  async function supprimer(id) {
    var e = entree(id);
    if (!e) return;
    var ok = await DH.confirmer(
      "Supprimer définitivement « " + e.nom + " » ? Cette fiche et ses notes de session seront effacées.",
      { titre: "Supprimer le personnage", oui: "supprimer", danger: true },
    );
    if (!ok) return;
    var etaitActif = id === index.actif;
    DH.stockage.supprimer(cle(id));
    index.liste = index.liste.filter(function (p) {
      return p.id !== id;
    });
    if (!index.liste.length) {
      index.liste.push({ id: nouvelId(), nom: "Nouveau personnage", nomManuel: false, modifie: maintenant() });
    }
    if (etaitActif) {
      index.actif = index.liste[0].id;
      ecrireIndex();
      DH.recharger();
      return;
    }
    ecrireIndex();
    rendre();
  }

  function exporter(id) {
    var e = entree(id);
    if (!e) return;
    if (id === index.actif) enregistrerCourant();
    var brut = DH.stockage.lire(cle(id));
    if (!brut) {
      DH.alerte("Cet emplacement est encore vide : rien à exporter.");
      return;
    }
    try {
      DH.telechargerJSON(JSON.parse(brut), "fiche-" + DH.slug(e.nom, "personnage") + ".json");
    } catch (err) {
      DH.alerte("Cette sauvegarde est illisible.");
    }
  }

  function importerNouveau(input) {
    DH.lireJSONFichier(input, function (data) {
      if (!data || data.version !== 1 || !Array.isArray(data.champs)) {
        DH.alerte("Ce fichier n'est pas une sauvegarde de fiche valide.");
        return;
      }
      var id = nouvelId();
      var resume = data.etat && data.etat.resume;
      var nom = resume && typeof resume.nom === "string" && resume.nom.trim() ? resume.nom.trim() : "Fiche importée";
      if (!DH.stockage.ecrireJSON(cle(id), data)) return;
      index.liste.push({ id: id, nom: nom, nomManuel: false, modifie: maintenant() });
      ecrireIndex();
      DH.toast("Fiche importée : « " + nom + " ».");
      rendre();
    });
  }

  // ---------- fenêtre « Personnages » ----------
  var fenetre = null;

  function fermerGestion() {
    document.removeEventListener("keydown", clavierGestion, true);
    if (fenetre && fenetre.parentNode) fenetre.parentNode.removeChild(fenetre);
    fenetre = null;
  }
  function clavierGestion(ev) {
    if (ev.key !== "Escape") return;
    // si un dialogue (confirmation, saisie) est ouvert, c'est lui qui gère Échap
    if (document.querySelector(".dh-dialogue-boite")) return;
    ev.preventDefault();
    ev.stopPropagation();
    fermerGestion();
  }

  function formaterDate(iso) {
    try {
      return new Date(iso).toLocaleString("fr-FR", { dateStyle: "medium", timeStyle: "short" });
    } catch (e) {
      return "";
    }
  }

  function bouton(texte, titre, action, desactive) {
    var b = DH.el("button", "dhacces-btn", texte);
    b.type = "button";
    b.title = titre;
    if (desactive) b.disabled = true;
    else b.addEventListener("click", action);
    return b;
  }

  function rendre() {
    if (!fenetre) return;
    var liste = fenetre.querySelector(".dhperso-liste");
    liste.textContent = "";
    index.liste.forEach(function (p) {
      var actif = p.id === index.actif;
      var ligne = DH.el("div", "dhperso-ligne" + (actif ? " actif" : ""));
      var info = DH.el("div", "dhperso-info");
      var nom = DH.el("span", "dhperso-nom", p.nom);
      info.appendChild(nom);
      if (actif) info.appendChild(DH.el("span", "dhperso-badge", "ouvert"));
      info.appendChild(
        DH.el("span", "dhperso-date", p.modifie ? "modifié le " + formaterDate(p.modifie) : ""),
      );
      ligne.appendChild(info);
      var actions = DH.el("div", "dhperso-actions");
      actions.appendChild(
        bouton("ouvrir", "Ouvrir ce personnage", function () { ouvrir(p.id); }, actif),
      );
      actions.appendChild(bouton("renommer", "Renommer l'emplacement", function () { renommer(p.id); }));
      actions.appendChild(bouton("dupliquer", "Créer une copie", function () { dupliquer(p.id); }));
      actions.appendChild(bouton("exporter", "Télécharger la fiche (JSON)", function () { exporter(p.id); }));
      actions.appendChild(bouton("supprimer", "Supprimer ce personnage", function () { supprimer(p.id); }));
      ligne.appendChild(actions);
      liste.appendChild(ligne);
    });
  }

  function ouvrirGestion() {
    if (fenetre) return;
    DH.assurerStyle();
    enregistrerCourant(); // les emplacements affichés sont à jour
    var fond = DH.el("div", "dhacces-fond");
    var boite = DH.el("div", "dhacces-boite dhperso-boite");
    boite.setAttribute("role", "dialog");
    boite.setAttribute("aria-modal", "true");
    boite.setAttribute("aria-labelledby", "dhperso-titre");
    var titre = DH.el("h2", "dhacces-titre", "Personnages");
    titre.id = "dhperso-titre";
    boite.appendChild(titre);
    boite.appendChild(
      DH.el(
        "p",
        "dhacces-texte",
        "Chaque personnage garde sa fiche et ses notes de session. Changer de personnage enregistre la fiche actuelle puis recharge la page.",
      ),
    );
    boite.appendChild(DH.el("div", "dhperso-liste"));

    var pied = DH.el("div", "dhperso-pied");
    var bNouveau = DH.el("button", "dhacces-btn principal", "+ nouveau personnage");
    bNouveau.type = "button";
    bNouveau.addEventListener("click", nouveau);
    var input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.style.display = "none";
    input.addEventListener("change", function () {
      importerNouveau(input);
    });
    var bImport = DH.el("button", "dhacces-btn", "importer une fiche…");
    bImport.type = "button";
    bImport.title = "Ajouter une fiche JSON comme nouveau personnage";
    bImport.addEventListener("click", function () {
      input.click();
    });
    var bFermer = DH.el("button", "dhacces-btn", "fermer");
    bFermer.type = "button";
    bFermer.addEventListener("click", fermerGestion);
    pied.appendChild(bNouveau);
    pied.appendChild(bImport);
    pied.appendChild(input);
    pied.appendChild(bFermer);
    boite.appendChild(pied);

    fond.appendChild(boite);
    fond.addEventListener("mousedown", function (ev) {
      if (ev.target === fond) fermerGestion();
    });
    document.addEventListener("keydown", clavierGestion, true);
    document.body.appendChild(fond);
    fenetre = fond;
    rendre();
    bNouveau.focus();
  }

  window.Personnages = {
    init: init,
    cleActive: cleActive,
    apresSauvegarde: apresSauvegarde,
    baseline: baseline,
    annuler: annuler,
    retablir: retablir,
    ouvrirGestion: ouvrirGestion,
    nomActif: function () {
      var e = index && entree(index.actif);
      return e ? e.nom : "";
    },
    // pour les tests
    _etat: function () {
      return { index: index, histo: histo.length, pos: pos };
    },
    _histo: function () {
      return histo.slice();
    },
  };
})();
