/* fiche.js : logique de la fiche de personnage (index.html)
   Dépend de commun.js (objet DH) et des fichiers de données assets/JS/*.js */
      function toggleEmoji(el, emoji) {
        el.textContent = el.textContent.trim() === emoji ? "○" : emoji;
      }
      function renderEspoir(el) {
        const burned = el.dataset.burned === "true";
        const filled = el.dataset.filled === "true";
        if (burned) {
          el.textContent = "⊗";
          el.style.color = "var(--muted)";
        } else if (filled) {
          el.textContent = "◆";
          el.style.color = "var(--accent)";
        } else {
          el.textContent = "◇";
          el.style.color = "var(--ink)";
        }
      }
      function toggleEspoirFilled(el) {
        el.dataset.filled = el.dataset.filled === "true" ? "false" : "true";
        renderEspoir(el);
      }
      function toggleEspoirBurned(el) {
        el.dataset.burned = el.dataset.burned === "true" ? "false" : "true";
        renderEspoir(el);
      }

      // Fait gagner n points d'Espoir : remplit les cases vides (ni pleines, ni
      // perdues définitivement), dans la limite du nombre de cases existantes.
      function gagnerEspoir(n) {
        const cibles = Array.from(
          document.querySelectorAll(".espoir-toggle"),
        ).filter(
          (el) => el.dataset.filled !== "true" && el.dataset.burned !== "true",
        );
        cibles.slice(0, n).forEach((el) => {
          el.dataset.filled = "true";
          renderEspoir(el);
        });
      }

      // ============================================================
      // LANCER LES DÉS (jet de Dualité Espoir/Peur, dégâts, jets libres)
      // ============================================================
      let desEspoirFaces = 12;
      let desPeurFaces = 12;
      let desTypeJet = "action";
      let desAvDisNet = 0;
      let desHistorique = [];

      function ouvrirLancerDes() {
        document.getElementById("modal-des-overlay").classList.add("active");
        refreshAttrShortcuts();
      }
      function fermerLancerDes() {
        document.getElementById("modal-des-overlay").classList.remove("active");
      }

      // Recopie dans la modale de dés la valeur actuelle des modificateurs
      // d'attributs de la fiche, pour ne pas avoir à sortir de la modale.
      function refreshAttrShortcuts() {
        document.querySelectorAll(".attr-shortcut-val").forEach((span) => {
          const src = document.getElementById(span.dataset.source);
          const v = src ? parseInt(src.value, 10) || 0 : 0;
          span.textContent = (v > 0 ? "+" : "") + v;
        });
      }

      // Copie le modificateur d'un attribut (ou laisse la main libre pour
      // "perso.") dans le champ modificateur du jet de Dualité.
      function appliquerModificateurAttribut(sourceId) {
        const champ = document.getElementById("dualite-mod");
        if (sourceId) {
          const src = document.getElementById(sourceId);
          champ.value = src ? parseInt(src.value, 10) || 0 : 0;
        }
        champ.focus();
      }

      function toggleDiceOptions() {
        const wrap = document.getElementById("dice-options-wrap");
        wrap.style.display = wrap.style.display === "none" ? "" : "none";
      }

      function selectTypeJet(valeur) {
        desTypeJet = valeur;
        document
          .querySelectorAll("#dualite-type-row .dualite-type-btn")
          .forEach((el) => {
            el.classList.toggle("selected", el.dataset.valeur === valeur);
          });
      }

      function selectDeDualite(quel, faces, el) {
        if (quel === "espoir") desEspoirFaces = faces;
        else desPeurFaces = faces;
        const conteneur = el.closest(".die-select-row");
        conteneur.querySelectorAll(".die-select-option").forEach((opt) => {
          opt.classList.toggle("selected", opt === el);
        });
        const badge = document.getElementById(quel + "-die-compact");
        if (badge) badge.textContent = quel + " D" + faces;
      }

      function ajusterAvDis(delta) {
        desAvDisNet = Math.max(-5, Math.min(5, desAvDisNet + delta));
        document.getElementById("avdis-valeur").textContent =
          (desAvDisNet > 0 ? "+" : "") + desAvDisNet;
      }

      function lancerDe(faces) {
        return 1 + Math.floor(Math.random() * faces);
      }

      function escapeHtmlDes(s) {
        return String(s == null ? "" : s).replace(
          /[&<>"']/g,
          (c) =>
            ({
              "&": "&amp;",
              "<": "&lt;",
              ">": "&gt;",
              '"': "&quot;",
              "'": "&#39;",
            })[c],
        );
      }

      function afficherResultatDes(html) {
        document.getElementById("dice-resultat-zone").innerHTML = html;
      }

      function ajouterHistoriqueDes(entree) {
        desHistorique.push(entree);
        renderHistoriqueDes();
        return entree;
      }

      function viderHistoriqueDes() {
        desHistorique = [];
        renderHistoriqueDes();
      }

      function renderHistoriqueDes() {
        const conteneur = document.getElementById("dice-history");
        if (desHistorique.length === 0) {
          conteneur.innerHTML =
            '<div class="dice-vide">Aucun jet pour l\'instant.</div>';
          return;
        }
        conteneur.innerHTML = desHistorique
          .map(function (e) {
            if (e.type === "dualite") {
              return (
                '<div class="dice-entry"><div class="dice-entry-titre"><span>' +
                escapeHtmlDes(e.label) +
                "</span><span>" +
                e.total +
                "</span></div>" +
                '<div class="dice-entry-detail">' +
                escapeHtmlDes(e.detail) +
                " &rarr; " +
                escapeHtmlDes(e.resultat) +
                (e.detailGain ? " - " + escapeHtmlDes(e.detailGain) : "") +
                "</div></div>"
              );
            }
            const classeType = e.dmgType ? " " + e.dmgType : "";
            return (
              '<div class="dice-entry"><div class="dice-entry-titre"><span>' +
              escapeHtmlDes(e.label) +
              '</span><span class="dice-entry-total' +
              classeType +
              '">' +
              e.total +
              "</span></div>" +
              '<div class="dice-entry-detail">' +
              escapeHtmlDes(e.expr) +
              " &rarr; [" +
              e.rolls.join(", ") +
              "]" +
              (e.mod ? (e.mod > 0 ? " +" + e.mod : " " + e.mod) : "") +
              "</div></div>"
            );
          })
          .join("");
      }

      // Jet de Dualité en attente de résolution (cas "Avec Espoir" : le
      // gain d'Espoir dépend de la réussite, connue seulement une fois que
      // le MJ annonce sa Difficulté ; voir resoudreDualite()).
      let desResultatEnAttente = null;

      // Jet de Dualité : 2 dés (Espoir/Peur, faces choisies), modificateur,
      // avantage/désavantage (d6 en plus, on garde toujours le d6 le plus
      // haut : ajouté pour un avantage, soustrait pour un désavantage).
      // Comme le joueur connaît rarement la Difficulté à l'avance, le total
      // est simplement affiché en grand pour être comparé à l'annonce du MJ.
      function lancerDualite() {
        const mod =
          parseInt(document.getElementById("dualite-mod").value, 10) || 0;

        const rE = lancerDe(desEspoirFaces);
        const rP = lancerDe(desPeurFaces);

        let extra = 0;
        let extraTexte = "";
        if (desAvDisNet !== 0) {
          const n = Math.abs(desAvDisNet);
          const rolls = [];
          for (let i = 0; i < n; i++) rolls.push(lancerDe(6));
          const meilleur = Math.max(...rolls);
          if (desAvDisNet > 0) {
            extra = meilleur;
            extraTexte =
              " + avantage d6 [" + rolls.join(",") + "] (+" + extra + ")";
          } else {
            extra = -meilleur;
            extraTexte =
              " + désavantage d6 [" + rolls.join(",") + "] (" + extra + ")";
          }
        }

        const total = rE + rP + mod + extra;
        const critique = rE === rP;
        const avecEspoir = rE > rP;

        let resultat = "";
        let detailGain = "";
        let enAttente = false;
        if (critique) {
          resultat = "Critique !";
          if (desTypeJet === "action") {
            gagnerEspoir(1);
            detailGain = "Vous gagnez 1 Espoir.";
          }
        } else if (avecEspoir) {
          resultat = "Avec Espoir";
          enAttente = desTypeJet === "action";
        } else {
          resultat = "Avec Peur";
          if (desTypeJet === "action") {
            detailGain = "Le MJ gagne 1 Peur.";
          }
        }

        const detail =
          "Espoir d" +
          desEspoirFaces +
          " (" +
          rE +
          ") + Peur d" +
          desPeurFaces +
          " (" +
          rP +
          ")" +
          (mod ? (mod > 0 ? " +" + mod : " " + mod) : "") +
          extraTexte;

        const entree = ajouterHistoriqueDes({
          type: "dualite",
          label: desTypeJet === "action" ? "Jet d'action" : "Jet de réaction",
          detail: detail,
          resultat: resultat,
          detailGain: detailGain,
          total: total,
        });

        desResultatEnAttente = enAttente ? entree : null;

        afficherResultatDes(
          '<div class="dice-resultat">' +
            '<div class="dice-resultat-titre"><span>' +
            escapeHtmlDes(resultat) +
            '</span><span class="dice-total-grand">' +
            total +
            "</span></div>" +
            '<div class="dice-resultat-detail">' +
            escapeHtmlDes(detail) +
            "</div>" +
            (detailGain
              ? '<div class="dice-resultat-gain">' +
                escapeHtmlDes(detailGain) +
                "</div>"
              : "") +
            (enAttente
              ? '<div class="dice-resultat-detail">Une fois la Difficulté annoncée par le MJ :</div>' +
                '<div class="dice-resultat-actions">' +
                '<button type="button" class="reussite" data-clic="resoudreDualite(true)">réussite (+1 Espoir)</button>' +
                '<button type="button" class="echec" data-clic="resoudreDualite(false)">échec</button>' +
                "</div>"
              : "") +
            "</div>",
        );
      }

      // Complète un jet "Avec Espoir" une fois que le joueur sait, grâce à la
      // Difficulté annoncée par le MJ, s'il s'agit d'une réussite ou d'un échec.
      function resoudreDualite(succes) {
        if (!desResultatEnAttente) return;
        const entree = desResultatEnAttente;
        let detailGain = "";
        if (succes) {
          gagnerEspoir(1);
          entree.resultat = "Succès avec Espoir";
          detailGain = "Vous gagnez 1 Espoir.";
        } else {
          entree.resultat = "Échec avec Espoir";
          detailGain = "Aucun gain.";
        }
        entree.detailGain = detailGain;
        renderHistoriqueDes();
        afficherResultatDes(
          '<div class="dice-resultat">' +
            '<div class="dice-resultat-titre ' +
            (succes ? "succes" : "echec") +
            '"><span>' +
            escapeHtmlDes(entree.resultat) +
            '</span><span class="dice-total-grand">' +
            entree.total +
            "</span></div>" +
            '<div class="dice-resultat-detail">' +
            escapeHtmlDes(entree.detail) +
            "</div>" +
            '<div class="dice-resultat-gain">' +
            escapeHtmlDes(detailGain) +
            "</div>" +
            "</div>",
        );
        desResultatEnAttente = null;
      }

      // Analyse une expression de dégâts telle que stockée dans les champs
      // d'armes de la fiche (ex : "2d8+1 phy", "1d6 mag", "1d10").
      function parserExpressionDegatsDes(texte) {
        if (!texte) return null;
        const m = String(texte).match(
          /(\d*)d(\d+)\s*([+-]\s*\d+)?\s*(phy|mag|physique|magique)?/i,
        );
        if (!m) return null;
        const nombre = parseInt(m[1] || "1", 10) || 1;
        const faces = parseInt(m[2], 10);
        const mod = m[3] ? parseInt(m[3].replace(/\s+/g, ""), 10) : 0;
        let type = (m[4] || "").toLowerCase();
        type = type.startsWith("mag")
          ? "mag"
          : type.startsWith("phy")
            ? "phy"
            : "";
        return { nombre, faces, mod, type, expr: m[0].trim() };
      }

      function lancerExpressionDegatsDes(expr, type, label) {
        const p = parserExpressionDegatsDes(expr);
        if (!p) {
          afficherResultatDes(
            '<div class="dice-resultat"><div class="dice-resultat-detail">Aucun dé de dégâts valide trouvé (' +
              escapeHtmlDes(label) +
              ").</div></div>",
          );
          return;
        }
        const rolls = [];
        for (let i = 0; i < p.nombre; i++) rolls.push(lancerDe(p.faces));
        const total = rolls.reduce((a, b) => a + b, 0) + p.mod;
        afficherResultatDes(
          '<div class="dice-resultat"><div class="dice-resultat-titre"><span>' +
            escapeHtmlDes(label) +
            '</span><span class="dice-entry-total ' +
            (type || p.type) +
            '">' +
            total +
            "</span></div>" +
            '<div class="dice-resultat-detail">' +
            escapeHtmlDes(p.expr) +
            " &rarr; [" +
            rolls.join(", ") +
            "]" +
            (p.mod ? (p.mod > 0 ? " +" + p.mod : " " + p.mod) : "") +
            "</div></div>",
        );
        ajouterHistoriqueDes({
          type: "degats",
          label: label,
          expr: p.expr,
          rolls: rolls,
          mod: p.mod,
          dmgType: type || p.type,
          total: total,
        });
      }

      function lancerDegatsArme(slot) {
        const champ = document.getElementById("arme-" + slot + "-degats");
        const nomArme =
          (document.getElementById("arme-" + slot + "-select") || {}).value ||
          slot;
        lancerExpressionDegatsDes(
          champ ? champ.value : "",
          "",
          "Dégâts - " + nomArme,
        );
      }

      function lancerDegatsCompagnon() {
        const champ = document.getElementById("compagnon-degats-total");
        lancerExpressionDegatsDes(
          champ ? champ.textContent : "",
          "",
          "Dégâts - compagnon",
        );
      }

      // Jet(s) personnalisé(s) depuis le champ libre (ex : "1d8", "d6+1",
      // ou plusieurs séparés par ; ou ,).
      function lancerDesPersonnalises() {
        const input = document.getElementById("dice-custom-input");
        const brut = (input.value || "").trim();
        if (!brut) return;
        const expressions = brut
          .split(/[;,]/)
          .map((e) => e.trim())
          .filter(Boolean);
        let auMoinsUn = false;
        expressions.forEach(function (expr) {
          const propre = expr.replace(/\s+/g, "");
          if (!parserExpressionDegatsDes(propre)) return;
          auMoinsUn = true;
          lancerExpressionDegatsDes(propre, "", propre);
        });
        if (auMoinsUn) input.value = "";
      }

      // --- Ascendances / Communautés / Classes : listes déroulantes + info-bulles ---
      // Les données sont chargées via <script src="assets/JS/....js"> (voir <head>),
      // qui définissent les variables globales ASCENDANCES_DATA, COMMUNAUTES_DATA, CLASSES_DATA, DOMAINES_DATA.
      // Cette méthode fonctionne en local (double-clic, file://) comme en ligne (GitHub Pages),
      // contrairement à fetch() qui est bloqué par les navigateurs en file://.

      function afficherErreurChargement(details) {
        console.error("Erreur de chargement des données", details);
        const banner = document.createElement("div");
        banner.id = "data-load-error";
        banner.style.cssText =
          "position:sticky;top:0;z-index:1000;background:#5a1f1f;color:#f5e9d8;padding:10px 16px;font-size:.8rem;line-height:1.5;text-align:center;border-bottom:2px solid #c0392b;";
        banner.innerHTML =
          "<b>Impossible de charger les données</b> (ascendances / communautés / classes / domaines / armures / armes / cartes / formes bestiales).<br>" +
          "Vérifiez que le dossier <b>assets/JS/</b> avec les fichiers <code>ascendances.js</code>, <code>communautes.js</code>, " +
          "<code>classes.js</code>, <code>domaines.js</code>, <code>armure.js</code>, <code>arme_principale.js</code>, " +
          "<code>arme_secondaire.js</code>, <code>carte.js</code> et <code>forme_bestiale.js</code> se trouve bien au même endroit que ce fichier HTML, " +
          "et que ces fichiers ne contiennent pas d'erreur de syntaxe.";
        document.body.insertBefore(banner, document.body.firstChild);
      }

      let ASCENDANCES = [];
      let COMMUNAUTES = [];
      let CLASSES = [];
      let DOMAINES = [];
      let ARMURES = [];
      let ARMES_PRINCIPALES = [];
      let ARMES_SECONDAIRES = [];
      let ARMES_TOUTES = [];
      let CARTES = [];
      // Charte graphique des domaines : couleur associée à chaque domaine,
      // utilisée pour teinter les icônes, cartes et pastilles correspondantes.
      const COULEURS_DOMAINE = {
        Arcane: "#7a4bb0",
        Codex: "#3a6ea5",
        Grâce: "#b05a8a",
        Lame: "#8a3324",
        Minuit: "#4b4a72",
        Os: "#c2b8a3",
        Effroi: "#6b2fa0",
        Sagesse: "#4a5a45",
        Splendeur: "#b8860b",
        Vaillance: "#a13a2a",
      };
      // Domaines créés par l'utilisateur (assets/JS/contenu_perso.js)
      if (typeof DOMAINES_DATA !== "undefined") {
        DOMAINES_DATA.domaines.forEach((d) => {
          if (d.perso && d.couleur) COULEURS_DOMAINE[d.nom] = d.couleur;
        });
      }
      function couleurDomaine(nom) {
        return COULEURS_DOMAINE[nom] || null;
      }
      let FORMES_BESTIALES = [];
      let FORMES_EVOLUEES = [];
      let armureActive = null;
      let armesActivesParSlot = {};
      let cartesConnues = [];
      let cartesActives = [];
      // Cartes spéciales créées par le joueur (objets magiques, effets de règle…).
      // Leur identifiant est CARTE_PERSO_BASE + position, pour ne jamais
      // entrer en collision avec les index de CARTES (cartes officielles).
      const CARTE_PERSO_BASE = 100000;
      let cartesPerso = []; // entrées possibles : objet carte ou null (carte supprimée)
      function estCartePerso(idx) {
        return idx >= CARTE_PERSO_BASE;
      }
      function echapperHTML(t) {
        return String(t == null ? "" : t)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }
      // Renvoie la carte (officielle ou spéciale) pour un identifiant donné.
      // Les textes des cartes spéciales sont échappés, car l'affichage injecte du HTML.
      function getCarte(idx) {
        if (!estCartePerso(idx)) return CARTES[idx];
        const c = cartesPerso[idx - CARTE_PERSO_BASE];
        if (!c) return null;
        return {
          nom: echapperHTML(c.nom),
          domaine: echapperHTML(c.domaine),
          type: echapperHTML(c.type),
          niveau: c.niveau,
          cout_rappel: c.cout_rappel,
          source: echapperHTML(c.source),
          description: echapperHTML(c.description).replace(/\n/g, "<br>"),
        };
      }
      function boutonModifierCarteHTML(idx) {
        return estCartePerso(idx)
          ? '<button type="button" class="carte-btn" data-clic="ouvrirCartePerso(' +
              idx +
              ')">modifier</button>'
          : "";
      }
      let modeRepos = false;
      let niveauMaitrise = 1; // min 1, max 6 : détermine le nombre de dés de dégâts des armes actives
      // Suivi des bonus de Compétence déjà appliqués automatiquement, pour ne les
      // ajouter/retirer qu'une seule fois lors du franchissement d'un seuil
      // (paliers d'achèvement niveau 2/5/8, et les paires de cases "Augmentez
      // votre Compétence de +1" des Paliers 3 et 4).
      let competenceBonusEtats = {
        niveau2: false,
        niveau5: false,
        niveau8: false,
        "p3-competence": false,
        "p4-competence": false,
      };
      // --- Multiclassage ---
      let multiclasseActif = false; // true dès que les 2 cases Multiclasse (palier 3 OU 4) sont cochées
      let secondeClasseIdx = ""; // index dans CLASSES de la seconde classe choisie
      let multiclasseDomaine = null; // nom du domaine choisi parmi les deux de la seconde classe

      function chargerDonnees() {
        try {
          if (
            typeof ASCENDANCES_DATA === "undefined" ||
            typeof COMMUNAUTES_DATA === "undefined" ||
            typeof CLASSES_DATA === "undefined" ||
            typeof DOMAINES_DATA === "undefined" ||
            typeof ARMURE_DATA === "undefined" ||
            typeof ARME_PRINCIPALE_DATA === "undefined" ||
            typeof ARME_SECONDAIRE_DATA === "undefined" ||
            typeof CARTE_DATA === "undefined" ||
            typeof FORME_BESTIALE_DATA === "undefined"
          ) {
            throw new Error(
              "Un ou plusieurs fichiers assets/JS/*.js ne se sont pas chargés.",
            );
          }
          ASCENDANCES = ASCENDANCES_DATA.ascendances || [];
          COMMUNAUTES = COMMUNAUTES_DATA.communautes || [];
          CLASSES = CLASSES_DATA.classes || [];
          DOMAINES = DOMAINES_DATA.domaines || [];
          ARMURES = ARMURE_DATA.armures || [];
          ARMES_PRINCIPALES = ARME_PRINCIPALE_DATA.armes_principales || [];
          ARMES_SECONDAIRES = ARME_SECONDAIRE_DATA.armes_secondaires || [];
          ARMES_TOUTES = ARMES_PRINCIPALES.map((a) =>
            Object.assign({ categorie: "principale" }, a),
          ).concat(
            ARMES_SECONDAIRES.map((a) =>
              Object.assign({ categorie: "secondaire" }, a),
            ),
          );
          CARTES = CARTE_DATA.cartes || [];
          FORMES_BESTIALES = FORME_BESTIALE_DATA.formes_bestiales || [];
          FORMES_EVOLUEES = FORME_BESTIALE_DATA.options_evoluees || [];
          initialiserFiche();
        } catch (err) {
          afficherErreurChargement(err);
        }
      }

      function remplirSelect(selectId, items) {
        const sel = document.getElementById(selectId);
        sel.innerHTML = "";
        const optVide = document.createElement("option");
        optVide.value = "";
        optVide.textContent = "- choisir -";
        sel.appendChild(optVide);
        // Affichage trié par ordre alphabétique (accents ignorés), mais la valeur
        // de chaque option reste l'index d'origine dans les données : les
        // sauvegardes existantes et tout le reste du code restent compatibles.
        items
          .map((item, i) => ({ item: item, i: i }))
          .sort((a, b) =>
            String(a.item.nom).localeCompare(String(b.item.nom), "fr", {
              sensitivity: "base",
            }),
          )
          .forEach((e) => {
            const opt = document.createElement("option");
            opt.value = e.i;
            opt.textContent = e.item.nom;
            sel.appendChild(opt);
          });
      }

      function contenuAscendanceCommunaute(item, type) {
        let html =
          '<div class="tt-meta">Source : ' +
          (item.source || "non précisée") +
          "</div>";
        html += '<div class="tt-desc">' + item.description + "</div>";
        const aptitudes =
          type === "ascendance" ? item.aptitudes : [item.aptitude];
        aptitudes.forEach((apt) => {
          html +=
            '<div class="tt-apt"><b>' +
            apt.nom +
            ".</b> " +
            apt.description +
            "</div>";
        });
        return html;
      }

      const NOMS_ATTRIBUTS = {
        agilite: "Agilité",
        force: "Force",
        finesse: "Finesse",
        instinct: "Instinct",
        presence: "Présence",
        savoir: "Savoir",
      };

      // Le trait d'incantation se définit au niveau de la SOUS-classe
      // (ex. Assassin : Guilde des empoisonneurs = Savoir, Guilde des
      // exécuteurs = Agilité). Repli sur la classe si la sous-classe n'en a pas.
      function traitIncantationSousClasse(classeObj, scObj) {
        if (
          scObj &&
          Object.prototype.hasOwnProperty.call(scObj, "trait_incantation")
        )
          return scObj.trait_incantation;
        return classeObj ? classeObj.trait_incantation : null;
      }

      function resumeIncantationClasse(classeObj) {
        const scs = classeObj.sous_classes || [];
        const valeurs = scs.map((sc) =>
          traitIncantationSousClasse(classeObj, sc),
        );
        if (!valeurs.length) return classeObj.trait_incantation || "aucun";
        const uniques = valeurs.filter((v, i) => valeurs.indexOf(v) === i);
        if (uniques.length === 1) return uniques[0] || "aucun";
        return (
          "selon la sous-classe (" +
          scs
            .map((sc, i) => sc.nom + " : " + (valeurs[i] || "aucun"))
            .join(" · ") +
          ")"
        );
      }

      function formaterModAttribut(v) {
        if (v === null || v === undefined || v === "") return null;
        const n = parseInt(String(v).replace("+", ""), 10);
        if (isNaN(n)) return null;
        return n > 0 ? "+" + n : String(n);
      }

      // Bloc "Conseillé pour débuter" : attributs, armes et armure de départ
      function blocConseilDepart(classeObj) {
        const eq = classeObj.equipement_depart || {};
        let html = "";
        const attrs = [];
        Object.keys(NOMS_ATTRIBUTS).forEach((k) => {
          const m = formaterModAttribut((eq.attributs || {})[k]);
          if (m !== null) attrs.push(NOMS_ATTRIBUTS[k] + " " + m);
        });
        if (attrs.length)
          html +=
            '<div class="tt-apt"><b>Attributs.</b> ' +
            attrs.join(" · ") +
            "</div>";
        const armes = [];
        if (eq.arme_primaire) armes.push(eq.arme_primaire + " (principale)");
        if (eq.arme_secondaire)
          armes.push(eq.arme_secondaire + " (secondaire)");
        if (armes.length)
          html +=
            '<div class="tt-apt"><b>Armes.</b> ' + armes.join(" · ") + "</div>";
        if (eq.armure)
          html += '<div class="tt-apt"><b>Armure.</b> ' + eq.armure + "</div>";
        if (!html) return "";
        return '<div class="tt-tier">Conseillé pour débuter</div>' + html;
      }

      function contenuClasse(classeObj, inclureEspoir, avecObjets) {
        if (inclureEspoir === undefined) inclureEspoir = true;
        let html =
          '<div class="tt-meta">Source : ' +
          (classeObj.source || "non précisée") +
          "</div>";
        html += '<div class="tt-desc">' + classeObj.description + "</div>";
        html +=
          '<div class="tt-meta">Domaines : ' +
          classeObj.domaines.join(", ") +
          " · Trait d'incantation : " +
          resumeIncantationClasse(classeObj) +
          "</div>";
        html += blocConseilDepart(classeObj);
        if (avecObjets) html += blocObjetsClasse(classeObj);
        if (inclureEspoir) {
          html += '<div class="tt-tier">Aptitude d\'espoir</div>';
          html +=
            '<div class="tt-apt"><b>' +
            classeObj.aptitude_espoir.nom +
            ".</b> " +
            classeObj.aptitude_espoir.description +
            "</div>";
        }
        html += '<div class="tt-tier">Aptitudes de classe</div>';
        classeObj.aptitudes_classe.forEach((a) => {
          html +=
            '<div class="tt-apt"><b>' +
            a.nom +
            ".</b> " +
            a.description +
            "</div>";
        });
        return html;
      }

      function contenuSousClasse(scObj, source, classeObj) {
        let html =
          '<div class="tt-meta">Source : ' +
          (source || scObj.source || "non précisée") +
          "</div>";
        if (scObj.description)
          html += '<div class="tt-desc">' + scObj.description + "</div>";
        html +=
          '<div class="tt-meta">Trait d\'incantation : ' +
          (traitIncantationSousClasse(classeObj, scObj) || "aucun") +
          "</div>";
        const tiers = [
          ["base", "Base"],
          ["specialisation", "Spécialisation"],
          ["maitrise", "Maîtrise"],
        ];
        tiers.forEach(([key, label]) => {
          const feats = (scObj.paliers && scObj.paliers[key]) || [];
          if (feats.length) {
            html += '<div class="tt-tier">' + label + "</div>";
            feats.forEach((f) => {
              html +=
                '<div class="tt-apt"><b>' +
                f.nom +
                ".</b> " +
                f.description +
                "</div>";
            });
          }
        });
        return html;
      }

      function updateTooltip(type) {
        const sel = document.getElementById(type + "-select");
        const tooltip = document.getElementById(type + "-tooltip");
        if (!sel || !tooltip) return;
        const idx = sel.value;
        if (idx === "") {
          tooltip.innerHTML =
            '<div class="tt-desc">Choisissez une option dans la liste pour voir sa description et ses capacités.</div>';
          return;
        }
        if (type === "ascendance" || type === "communaute") {
          const data =
            type === "ascendance" ? getToutesAscendances() : COMMUNAUTES;
          tooltip.innerHTML = contenuAscendanceCommunaute(data[idx], type);
          if (type === "ascendance" && Number(idx) >= ASCENDANCES.length) {
            const mMixte = ASCENDANCES_MIXTES[Number(idx) - ASCENDANCES.length];
            if (mMixte) {
              const validee =
                mMixte.validation && mMixte.validation.statut === "validee";
              const badge = validee
                ? '<div class="tt-validation-ok">✔ Validée le ' +
                  esc(mMixte.validation.date) +
                  " par " +
                  esc(mMixte.validation.par) +
                  "</div>"
                : '<div class="tt-validation-attente">⏳ En attente de validation MJ</div>';
              tooltip.innerHTML +=
                '<div class="tt-meta">Ascendance mixte : ' +
                mMixte.base.map(esc).join(" + ") +
                "</div>" +
                badge;
            }
          }
        } else if (type === "classe") {
          tooltip.innerHTML = contenuClasse(CLASSES[idx], true, true);
        } else if (type === "seconde-classe") {
          tooltip.innerHTML = contenuClasse(CLASSES[idx], false);
        } else if (type === "sousclasse") {
          const classeIdx = document.getElementById("classe-select").value;
          if (classeIdx === "") {
            tooltip.innerHTML = "";
            return;
          }
          const sc = CLASSES[classeIdx].sous_classes[idx];
          tooltip.innerHTML = contenuSousClasse(
            sc,
            CLASSES[classeIdx].source,
            CLASSES[classeIdx],
          );
        } else if (type === "seconde-sousclasse") {
          if (secondeClasseIdx === "") {
            tooltip.innerHTML = "";
            return;
          }
          const sc = CLASSES[secondeClasseIdx].sous_classes[idx];
          tooltip.innerHTML = contenuSousClasse(
            sc,
            CLASSES[secondeClasseIdx].source,
            CLASSES[secondeClasseIdx],
          );
        }
      }

      function toggleTooltip(id) {
        const tooltip = document.getElementById(id);
        const wasOpen = tooltip.classList.contains("open");
        document
          .querySelectorAll(".tooltip-box.open")
          .forEach((t) => t.classList.remove("open"));
        if (!wasOpen) tooltip.classList.add("open");
      }

      document.addEventListener("click", function (e) {
        if (
          !e.target.closest(".select-with-info") &&
          !e.target.closest(".domain-icon-slot")
        ) {
          document
            .querySelectorAll(".tooltip-box.open")
            .forEach((t) => t.classList.remove("open"));
        }
      });

      function setDomainIcon(num, domainName) {
        const slot = document.getElementById("domain-icon-" + num);
        const visual = document.getElementById(
          "domain-icon-" + num + "-visual",
        );
        const tooltip = document.getElementById("domain-tooltip-" + num);
        visual.innerHTML = "";
        if (!domainName) {
          slot.classList.add("empty");
          visual.style.removeProperty("--domain-color");
          tooltip.innerHTML =
            '<div class="tt-desc">Choisissez une classe pour voir le domaine.</div>';
          return;
        }
        const source = document.querySelector(
          '.icon-sources [data-domain="' + domainName + '"]',
        );
        if (source) {
          visual.innerHTML = source.innerHTML;
          slot.classList.remove("empty");
        } else {
          slot.classList.add("empty");
        }
        const couleur = couleurDomaine(domainName);
        if (couleur) visual.style.setProperty("--domain-color", couleur);
        else visual.style.removeProperty("--domain-color");
        const domaineObj = DOMAINES.find((d) => d.nom === domainName);
        const styleNom = couleur ? ' style="color:' + couleur + '"' : "";
        if (domaineObj) {
          tooltip.innerHTML =
            '<div class="tt-meta">Source : ' +
            (domaineObj.source || "non précisée") +
            "</div>" +
            '<div class="tt-apt"><b' +
            styleNom +
            ">" +
            domaineObj.nom +
            ".</b> " +
            domaineObj.description +
            "</div>";
        } else {
          tooltip.innerHTML =
            '<div class="tt-apt"><b' +
            styleNom +
            ">" +
            domainName +
            "</b></div>";
        }
      }

      function genererCasesBlessure(nombre) {
        const TOTAL = 12;
        const container = document.getElementById("blessure-boxes");
        container.innerHTML = "";
        const n =
          typeof nombre === "number" && nombre > 0
            ? Math.min(nombre, TOTAL)
            : 6;
        for (let i = 0; i < TOTAL; i++) {
          const box = document.createElement("span");
          box.className = "box" + (i >= n ? " dotted" : "");
          box.onclick = function () {
            this.classList.toggle("filled");
          };
          box.oncontextmenu = function (e) {
            e.preventDefault();
            this.classList.toggle("dotted");
          };
          container.appendChild(box);
        }
      }

      // Affiche l'onglet "Forme sauvage" si la classe sélectionnée EST Druide,
      // ou si la seconde classe (multiclassage) est Druide.
      function updateFormeSauvageVisibility() {
        const classeIdx = document.getElementById("classe-select").value;
        const classe =
          classeIdx !== "" && CLASSES[classeIdx] ? CLASSES[classeIdx] : null;
        const seconde =
          multiclasseActif &&
          secondeClasseIdx !== "" &&
          CLASSES[secondeClasseIdx]
            ? CLASSES[secondeClasseIdx]
            : null;
        const estNomDruide = (c) =>
          !!(c && c.nom && c.nom.trim().toLowerCase() === "druide");
        const estDruide = estNomDruide(classe) || estNomDruide(seconde);
        const btn = document.getElementById("tab-btn-forme-sauvage");
        const panel = document.getElementById("tab-forme-sauvage");
        if (btn) btn.style.display = estDruide ? "" : "none";
        if (!estDruide && panel && panel.classList.contains("active")) {
          switchMainTab("aptitude");
        }
      }

      // Affiche le sous-onglet "Compagnon du rôdeur" si la classe sélectionnée EST
      // Rôdeur, ou si la seconde classe (multiclassage) est Rôdeur.
      function updateCompagnonRodeurVisibility() {
        const classeIdx = document.getElementById("classe-select").value;
        const classe =
          classeIdx !== "" && CLASSES[classeIdx] ? CLASSES[classeIdx] : null;
        const seconde =
          multiclasseActif &&
          secondeClasseIdx !== "" &&
          CLASSES[secondeClasseIdx]
            ? CLASSES[secondeClasseIdx]
            : null;
        const estNomRodeur = (c) =>
          !!(c && c.nom && c.nom.trim().toLowerCase() === "rôdeur");
        const estRodeur = estNomRodeur(classe) || estNomRodeur(seconde);
        const btn = document.getElementById("subtab-btn-rodeur");
        const panel = document.getElementById("subtab-rodeur");
        if (btn) btn.style.display = estRodeur ? "" : "none";
        if (!estRodeur && panel && panel.classList.contains("active")) {
          switchCompagnonTab("animaux");
        }
        const btnDegatsCompagnon = document.getElementById(
          "dice-btn-degats-compagnon",
        );
        if (btnDegatsCompagnon)
          btnDegatsCompagnon.style.display = estRodeur ? "" : "none";
      }

      // ============================================================
      // ARTISTE MARTIAL (sous-classe du Pugiliste) : postures + Focus
      // Données : assets/JS/artiste_martiale.js (ARTISTE_MARTIALE_DATA).
      // Les cases "posture connue" et le compteur Focus sont de simples
      // éléments (pas d'input/select) : leur état est sauvegardé dans
      // collecterFiche().etat.artisteMartiale, sans décaler les anciennes
      // sauvegardes (qui lisent les champs par position dans la page).
      // ============================================================
      let artisteMartialeEtat = { focus: 0, postures: [] };

      function focusLimites() {
        const f =
          typeof ARTISTE_MARTIALE_DATA !== "undefined" &&
          ARTISTE_MARTIALE_DATA.focus
            ? ARTISTE_MARTIALE_DATA.focus
            : {};
        return {
          min: Number.isInteger(f.min) ? f.min : 0,
          max: Number.isInteger(f.max) ? f.max : 6,
        };
      }

      function normaliserNom(t) {
        return String(t || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase()
          .trim();
      }

      function estSousClasseArtisteMartial(selectId) {
        const sel = document.getElementById(selectId);
        if (!sel || sel.value === "" || !sel.selectedOptions[0]) return false;
        return /artiste\s+martial/.test(
          normaliserNom(sel.selectedOptions[0].textContent),
        );
      }

      // Affiche l'onglet seulement si "Artiste martial" est la sous-classe
      // choisie (ou la seconde sous-classe en cas de multiclassage).
      function updateArtisteMartialeVisibility() {
        const actif =
          estSousClasseArtisteMartial("sousclasse-select") ||
          (multiclasseActif &&
            estSousClasseArtisteMartial("seconde-sousclasse-select"));
        const btn = document.getElementById("tab-btn-artiste-martiale");
        const panel = document.getElementById("tab-artiste-martiale");
        if (btn) btn.style.display = actif ? "" : "none";
        if (!actif && panel && panel.classList.contains("active")) {
          switchMainTab("aptitude");
        }
      }

      function ajouterParagraphes(conteneur, texte) {
        String(texte || "")
          .split(/\n\s*\n/)
          .forEach(function (bloc) {
            const p = document.createElement("p");
            p.textContent = bloc;
            conteneur.appendChild(p);
          });
      }

      function rendreArtisteMartiale() {
        const zonePaliers = document.getElementById("am-paliers");
        if (!zonePaliers) return;
        const zoneRegles = document.getElementById("am-regles");
        zonePaliers.innerHTML = "";
        zoneRegles.innerHTML = "";

        if (typeof ARTISTE_MARTIALE_DATA === "undefined") {
          zonePaliers.textContent =
            "Le fichier assets/JS/artiste_martiale.js n'a pas pu être chargé.";
          return;
        }
        const D = ARTISTE_MARTIALE_DATA;

        // Texte d'explication du Focus
        const focusTexte = document.getElementById("am-focus-texte");
        focusTexte.textContent = (D.regles && D.regles.focus.texte) || "";

        // Règles repliables
        const r = D.regles || {};
        [r.posture, r.changement, r.sortie].forEach(function (bloc) {
          if (!bloc) return;
          const det = document.createElement("details");
          det.className = "am-regle-details";
          const sum = document.createElement("summary");
          sum.textContent = bloc.titre;
          det.appendChild(sum);
          ajouterParagraphes(det, bloc.texte);
          if (bloc.note) {
            const n = document.createElement("p");
            n.style.fontStyle = "italic";
            n.textContent = "Note : " + bloc.note;
            det.appendChild(n);
          }
          zoneRegles.appendChild(det);
        });

        // Postures par palier, avec case "connue"
        const niveaux = {
          1: "niveau 1",
          2: "niveaux 2-4",
          3: "niveaux 5-7",
          4: "niveaux 8-10",
        };
        D.paliers.forEach(function (pal) {
          const titre = document.createElement("div");
          titre.className = "am-palier-titre";
          titre.textContent =
            "Palier " +
            pal.palier +
            (niveaux[pal.palier] ? " (" + niveaux[pal.palier] + ")" : "");
          zonePaliers.appendChild(titre);

          pal.postures.forEach(function (po) {
            const ligne = document.createElement("div");
            ligne.className = "am-posture";
            ligne.dataset.id = po.id;
            ligne.tabIndex = 0;
            ligne.setAttribute("role", "checkbox");

            const coche = document.createElement("span");
            coche.className = "am-check";
            ligne.appendChild(coche);

            const corps = document.createElement("div");
            const nom = document.createElement("div");
            nom.className = "am-posture-nom";
            nom.textContent = po.nom;
            const desc = document.createElement("div");
            desc.className = "am-posture-desc";
            desc.textContent = po.description;
            corps.appendChild(nom);
            corps.appendChild(desc);
            ligne.appendChild(corps);

            ligne.addEventListener("click", function () {
              basculerPostureConnue(po.id);
            });
            ligne.addEventListener("keydown", function (e) {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                basculerPostureConnue(po.id);
              }
            });
            zonePaliers.appendChild(ligne);
          });
        });

        rafraichirArtisteMartiale();
      }

      function basculerPostureConnue(id) {
        const i = artisteMartialeEtat.postures.indexOf(id);
        if (i >= 0) artisteMartialeEtat.postures.splice(i, 1);
        else artisteMartialeEtat.postures.push(id);
        rafraichirArtisteMartiale();
      }

      function changerFocus(delta) {
        definirFocus(artisteMartialeEtat.focus + delta);
      }

      function definirFocus(n) {
        const lim = focusLimites();
        artisteMartialeEtat.focus = Math.min(lim.max, Math.max(lim.min, n));
        rafraichirArtisteMartiale();
      }

      // Met à jour l'affichage (pastilles Focus, cases cochées, compteur)
      function rafraichirArtisteMartiale() {
        const lim = focusLimites();
        const pips = document.getElementById("am-focus-pips");
        if (pips) {
          if (pips.children.length !== lim.max) {
            pips.innerHTML = "";
            for (let i = 1; i <= lim.max; i++) {
              const b = document.createElement("button");
              b.type = "button";
              b.className = "am-focus-pip";
              b.setAttribute("aria-label", "Focus " + i);
              b.onclick = function () {
                // re-cliquer sur la dernière pastille remplie retire 1 Focus
                definirFocus(artisteMartialeEtat.focus === i ? i - 1 : i);
              };
              pips.appendChild(b);
            }
          }
          Array.from(pips.children).forEach(function (b, i) {
            b.classList.toggle("filled", i < artisteMartialeEtat.focus);
          });
        }
        const val = document.getElementById("am-focus-valeur");
        if (val) val.textContent = artisteMartialeEtat.focus + " / " + lim.max;

        document.querySelectorAll(".am-posture").forEach(function (l) {
          const connue =
            artisteMartialeEtat.postures.indexOf(l.dataset.id) >= 0;
          l.classList.toggle("connue", connue);
          l.setAttribute("aria-checked", connue ? "true" : "false");
          l.querySelector(".am-check").textContent = connue ? "✓" : "";
        });
        const cpt = document.getElementById("am-compteur-connues");
        if (cpt) {
          const n = artisteMartialeEtat.postures.length;
          cpt.textContent =
            n + (n > 1 ? " postures connues" : " posture connue");
        }
      }

      function appliquerEtatArtisteMartiale(obj) {
        const lim = focusLimites();
        const f = obj && Number.isInteger(obj.focus) ? obj.focus : 0;
        artisteMartialeEtat = {
          focus: Math.min(lim.max, Math.max(lim.min, f)),
          postures:
            obj && Array.isArray(obj.postures)
              ? obj.postures.filter(function (x) {
                  return typeof x === "string";
                })
              : [],
        };
        rendreArtisteMartiale();
      }

      // --- Objets de classe : choix proposé dans l'infobulle de la classe ---
      // Simples boutons (aucun nouveau champ de formulaire : la sauvegarde
      // existante repose sur la position des champs). Le choix s'écrit dans une
      // ligne d'inventaire ordinaire, donc sauvegardé avec elle.
      function champsInventaire() {
        return Array.from(
          document.querySelectorAll(
            '.inv-list > .field > input[type="text"], #inv-extra-lines input[type="text"]',
          ),
        );
      }

      function objetsClasseCourants() {
        const idx = document.getElementById("classe-select").value;
        const c = idx !== "" ? CLASSES[idx] : null;
        return c && c.equipement_depart && c.equipement_depart.objets_classe
          ? c.equipement_depart.objets_classe
          : [];
      }

      function blocObjetsClasse(classeObj) {
        const objets =
          classeObj.equipement_depart &&
          classeObj.equipement_depart.objets_classe
            ? classeObj.equipement_depart.objets_classe
            : [];
        if (!objets.length) return "";
        const valeurs = champsInventaire().map((c) => c.value.trim());
        let html = '<div class="tt-tier">Objet de classe (un au choix)</div>';
        objets.forEach((txt, i) => {
          html +=
            '<button type="button" class="inv-objet-chip' +
            (valeurs.indexOf(txt) >= 0 ? " choisi" : "") +
            '" data-clic="choisirObjetClasse(' +
            i +
            ')">' +
            esc(txt) +
            "</button>";
        });
        return html;
      }

      // Rafraîchit l'infobulle de classe (état « choisi » des boutons)
      function majObjetsClasse() {
        if (document.getElementById("classe-select").value !== "")
          updateTooltip("classe");
      }

      function choisirObjetClasse(i) {
        const objets = objetsClasseCourants();
        const texte = objets[i];
        if (!texte) return;
        let champs = champsInventaire();
        const present = champs.find((c) => c.value.trim() === texte);
        if (present) {
          present.value = ""; // re-cliquer retire l'objet
        } else {
          // un seul objet de classe : on remplace l'autre s'il est déjà là
          let cible =
            champs.find((c) => objets.indexOf(c.value.trim()) >= 0) ||
            champs.find((c) => c.value.trim() === "");
          if (!cible) {
            ajouterLigneInventaire();
            champs = champsInventaire();
            cible = champs[champs.length - 1];
          }
          cible.value = texte;
        }
        document.dispatchEvent(new Event("input"));
        majObjetsClasse();
      }

      document.addEventListener("input", function (e) {
        if (e.target && e.target.closest && e.target.closest(".inv-list"))
          majObjetsClasse();
      });

      // ============================================================
      // TRANSFORMATIONS : une transformation au choix (clic sur la carte,
      // re-clic pour la retirer). Données : assets/JS/transformation.js.
      // Cartes cliquables (pas d'input/select) : l'état est sauvegardé dans
      // collecterFiche().etat.transformation sans décaler les anciennes fiches.
      // ============================================================
      let transformationChoisie = ""; // id de la transformation, "" = aucune

      function listeTransformations() {
        return typeof TRANSFORMATIONS_DATA !== "undefined" &&
          TRANSFORMATIONS_DATA.transformations
          ? TRANSFORMATIONS_DATA.transformations
          : [];
      }

      function rendreTransformations() {
        const zone = document.getElementById("tf-liste");
        if (!zone) return;
        zone.innerHTML = "";
        const liste = listeTransformations();
        if (!liste.length) {
          zone.textContent =
            "Le fichier assets/JS/transformation.js n'a pas pu être chargé.";
          return;
        }
        liste.forEach(function (t) {
          const carte = document.createElement("div");
          carte.className = "tf-carte";
          carte.dataset.id = t.id;
          carte.tabIndex = 0;
          carte.setAttribute("role", "radio");

          const titre = document.createElement("div");
          titre.className = "tf-carte-titre";
          const radio = document.createElement("span");
          radio.className = "tf-radio";
          const nom = document.createElement("span");
          nom.textContent = t.nom;
          titre.appendChild(radio);
          titre.appendChild(nom);
          carte.appendChild(titre);

          if (t.description) {
            const d = document.createElement("div");
            d.className = "tf-desc";
            d.textContent = t.description;
            carte.appendChild(d);
          }
          (t.aptitudes || []).forEach(function (a) {
            const ap = document.createElement("div");
            ap.className = "tf-apt";
            const b = document.createElement("b");
            b.textContent = a.nom + ".";
            ap.appendChild(b);
            ap.appendChild(document.createTextNode(" " + a.description));
            carte.appendChild(ap);
          });
          if (t.source) {
            const so = document.createElement("div");
            so.className = "tf-source";
            so.textContent = "Source : " + t.source;
            carte.appendChild(so);
          }

          carte.addEventListener("click", function () {
            choisirTransformation(t.id);
          });
          carte.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              choisirTransformation(t.id);
            }
          });
          zone.appendChild(carte);
        });
        rafraichirTransformations();
      }

      function choisirTransformation(id) {
        transformationChoisie = transformationChoisie === id ? "" : id;
        rafraichirTransformations();
      }

      function rafraichirTransformations() {
        document.querySelectorAll(".tf-carte").forEach(function (c) {
          const choisie = c.dataset.id === transformationChoisie;
          c.classList.toggle("choisie", choisie);
          c.setAttribute("aria-checked", choisie ? "true" : "false");
        });
        const statut = document.getElementById("tf-statut");
        if (statut) {
          const t = listeTransformations().find(function (x) {
            return x.id === transformationChoisie;
          });
          statut.textContent = t
            ? "Transformation actuelle : " + t.nom
            : "Aucune transformation choisie. Cliquez sur une carte pour la sélectionner.";
        }
      }

      function appliquerEtatTransformation(id) {
        transformationChoisie = listeTransformations().some(function (x) {
          return x.id === id;
        })
          ? id
          : "";
        rendreTransformations();
      }

      function onClasseChange() {
        const classeIdx = document.getElementById("classe-select").value;
        const sousSel = document.getElementById("sousclasse-select");
        sousSel.innerHTML = "";
        const optVide = document.createElement("option");
        optVide.value = "";
        optVide.textContent = "- choisir -";
        sousSel.appendChild(optVide);

        const hopeInput = document.getElementById("hope-ability-input");
        const hopeDesc = document.getElementById("hope-ability-desc");
        const textarea = document.getElementById("class-abilities-textarea");

        if (classeIdx === "") {
          updateTooltip("classe");
          updateTooltip("sousclasse");
          setDomainIcon(1, null);
          setDomainIcon(2, null);
          hopeInput.value = "";
          hopeDesc.value = "";
          refreshCapacitesClasse();
          genererCasesBlessure(6);
          majObjetsClasse();
          updateFormeSauvageVisibility();
          updateArtisteMartialeVisibility();
          updateCompagnonRodeurVisibility();
          return;
        }

        const classe = CLASSES[classeIdx];

        classe.sous_classes.forEach((sc, i) => {
          const opt = document.createElement("option");
          opt.value = i;
          opt.textContent = sc.nom;
          sousSel.appendChild(opt);
        });

        updateTooltip("classe");
        updateTooltip("sousclasse");

        setDomainIcon(1, classe.domaines[0]);
        setDomainIcon(2, classe.domaines[1]);

        // Esquive : pré-remplie à partir de la classe, reste modifiable ensuite
        const esquiveInput = document.getElementById("esquive-input");
        if (
          classe.equipement_depart &&
          classe.equipement_depart.esquive != null
        ) {
          esquiveInput.value = classe.equipement_depart.esquive;
        }

        // Blessure : nombre de cases = points_blessure de la classe
        genererCasesBlessure(
          classe.equipement_depart
            ? classe.equipement_depart.points_blessure
            : null,
        );

        // Capacité d'espoir
        hopeInput.value = classe.aptitude_espoir.nom || "";
        hopeDesc.value = classe.aptitude_espoir.description || "";

        // Capacités de classe (+ celles de la seconde classe si multiclassage actif)
        refreshCapacitesClasse();

        updateFormeSauvageVisibility();

        updateArtisteMartialeVisibility();
        updateCompagnonRodeurVisibility();
        majObjetsClasse();
      }

      function formatMod(el) {
        const v = el.value.trim().replace(",", ".");
        if (v === "" || v === "-" || v === "+") {
          el.value = "";
          return;
        }
        const n = parseInt(v, 10);
        if (isNaN(n)) {
          el.value = "";
          return;
        }
        el.value = (n >= 0 ? "+" : "") + n;
      }

      // Valeur de l'option « Autre » (arme / armure personnalisée) dans les menus
      const VALEUR_PERSO = "perso";
      const LIBELLE_ARME_PERSO = "✎ Autre (arme personnalisée)…";
      const LIBELLE_ARMURE_PERSO = "✎ Autre (armure personnalisée)…";

      function remplirArmureSelect() {
        const sel = document.getElementById("armure-select");
        sel.innerHTML = "";
        const optVide = document.createElement("option");
        optVide.value = "";
        optVide.textContent = "- choisir -";
        optVide.dataset.name = "- choisir -";
        optVide.dataset.full = "- choisir -";
        sel.appendChild(optVide);
        // Option « Autre » : armure absente de la liste (ex. créée par le MJ)
        const optPerso = document.createElement("option");
        optPerso.value = VALEUR_PERSO;
        optPerso.dataset.name = LIBELLE_ARMURE_PERSO;
        optPerso.dataset.full = LIBELLE_ARMURE_PERSO;
        optPerso.textContent = LIBELLE_ARMURE_PERSO;
        sel.appendChild(optPerso);
        ARMURES.forEach((a, i) => {
          const opt = document.createElement("option");
          opt.value = i;
          const atoutTxt = a.aptitude
            ? a.aptitude.nom + " : " + a.aptitude.description
            : "aucun atout";
          const full =
            "Palier " +
            a.palier +
            " - " +
            a.nom +
            " - " +
            a.seuil_dommages_mineurs +
            "/" +
            a.seuil_dommages_majeurs +
            " - " +
            a.valeur_base +
            " - " +
            atoutTxt;
          opt.dataset.name = a.nom;
          opt.dataset.full = full;
          opt.dataset.palier = a.palier;
          opt.dataset.nom = a.nom;
          opt.dataset.source = a.source || "";
          opt.dataset.cle = [
            a.nom,
            "palier " + a.palier,
            (a.source || "").replace(/\d+/g, ""),
          ].join(" ");
          opt.dataset.meta =
            "Palier " +
            a.palier +
            " · seuils " +
            a.seuil_dommages_mineurs +
            "/" +
            a.seuil_dommages_majeurs +
            " · score " +
            a.valeur_base;
          opt.dataset.apt = a.aptitude
            ? a.aptitude.nom + " : " + a.aptitude.description
            : "";
          opt.textContent = a.nom;
          sel.appendChild(opt);
        });
      }

      // Affiche le détail complet (palier, seuils, score, atout) le temps que le menu est ouvert
      function expandArmureOptions() {
        const sel = document.getElementById("armure-select");
        Array.from(sel.options).forEach((o) => {
          o.textContent = o.dataset.full;
        });
      }

      // Une fois le menu refermé, ne montre plus que le nom de l'armure choisie
      function collapseArmureOptions() {
        const sel = document.getElementById("armure-select");
        Array.from(sel.options).forEach((o) => {
          o.textContent = o.dataset.name;
        });
      }

      function onArmureChange() {
        const sel = document.getElementById("armure-select");
        const idx = sel.value;
        const seuilsInput = document.getElementById("armure-seuils");
        const scoreInput = document.getElementById("armure-score");
        const atoutBox = document.getElementById("armure-atout");
        const scoreEsquiveInput = document.getElementById(
          "armure-score-esquive",
        );

        // Ligne « nom » visible uniquement pour une armure personnalisée
        const nomPersoRow = document.getElementById("armure-nom-perso-row");
        const nomPersoInput = document.getElementById("armure-nom-perso");
        if (nomPersoRow)
          nomPersoRow.classList.toggle("visible", idx === VALEUR_PERSO);
        if (idx !== VALEUR_PERSO && nomPersoInput) nomPersoInput.value = "";
        majLibelleArmurePerso();

        if (idx === VALEUR_PERSO) {
          // Armure hors liste : le joueur renseigne lui-même seuils, score et atout
          armureActive = null;
          seuilsInput.value = "";
          scoreInput.value = "";
          atoutBox.innerHTML = "";
          scoreEsquiveInput.value = "";
          collapseArmureOptions();
          if (nomPersoInput) nomPersoInput.focus();
          return;
        }

        if (idx === "") {
          armureActive = null;
          seuilsInput.value = "";
          scoreInput.value = "";
          atoutBox.innerHTML = "";
          scoreEsquiveInput.value = "";
          updateSeuilsDommages();
          collapseArmureOptions();
          return;
        }

        armureActive = ARMURES[idx];
        seuilsInput.value =
          armureActive.seuil_dommages_mineurs +
          "/" +
          armureActive.seuil_dommages_majeurs;
        scoreInput.value = armureActive.valeur_base;
        atoutBox.innerHTML = armureActive.aptitude
          ? "<b>" +
            armureActive.aptitude.nom +
            "</b>. " +
            armureActive.aptitude.description
          : "";
        // Pré-rempli mais reste modifiable par le joueur (bonus de tiers, etc.)
        scoreEsquiveInput.value = armureActive.valeur_base;
        updateSeuilsDommages();
        collapseArmureOptions();
      }

      // --- Armure personnalisée : seuils (« mineurs/majeurs ») et score saisis à la main ---
      function construireArmurePerso() {
        const seuils = document.getElementById("armure-seuils").value;
        const m = seuils.match(/(\d+)\s*[\/\-–]\s*(\d+)/);
        if (!m) return null;
        return {
          custom: true,
          nom: "",
          seuil_dommages_mineurs: parseInt(m[1], 10),
          seuil_dommages_majeurs: parseInt(m[2], 10),
          valeur_base:
            parseInt(document.getElementById("armure-score").value, 10) || 0,
          aptitude: null,
        };
      }

      // Appelée à chaque frappe dans « seuils de base » / « score de base » :
      // ne fait rien tant que l'armure choisie n'est pas « Autre ».
      function majArmurePerso() {
        if (document.getElementById("armure-select").value !== VALEUR_PERSO)
          return;
        armureActive = construireArmurePerso();
        const sc = parseInt(document.getElementById("armure-score").value, 10);
        if (!isNaN(sc))
          document.getElementById("armure-score-esquive").value = sc;
        updateSeuilsDommages();
      }

      // Le menu affiche le nom saisi à la place de « Autre » une fois renseigné
      function majLibelleArmurePerso() {
        majLibellePerso(
          "armure-select",
          "armure-nom-perso",
          LIBELLE_ARMURE_PERSO,
        );
      }

      function majLibellePerso(selectId, inputId, defaut) {
        const sel = document.getElementById(selectId);
        const inp = document.getElementById(inputId);
        if (!sel || !inp) return;
        const opt = Array.from(sel.options).find(function (o) {
          return o.value === VALEUR_PERSO;
        });
        if (!opt) return;
        const nom = inp.value.trim();
        const txt = nom ? "✎ " + nom : defaut;
        opt.dataset.name = txt;
        opt.dataset.full = txt;
        opt.textContent = txt;
        rafraichirCombobox(selectId);
      }

      // Seuils de Dommages et santé = seuils de base de l'armure + niveau du personnage (+1 par palier)
      function updateSeuilsDommages() {
        const mineursInput = document.getElementById("seuil-mineurs");
        const majeursInput = document.getElementById("seuil-majeurs");
        if (!armureActive) return;
        const niveauInput = document.getElementById("niveau-input");
        const niveau = parseInt(niveauInput.value, 10) || 0;
        mineursInput.value = armureActive.seuil_dommages_mineurs + niveau;
        majeursInput.value = armureActive.seuil_dommages_majeurs + niveau;
      }

      function ajouterLigneInventaire() {
        const container = document.getElementById("inv-extra-lines");
        const div = document.createElement("div");
        div.className = "field inv-extra-line";
        div.innerHTML =
          '<input type="text"><button type="button" class="remove-line-btn" title="retirer cette ligne" data-clic="this.closest(\'.inv-extra-line\').remove()">×</button>';
        container.appendChild(div);
        div.querySelector("input").focus();
      }

      // --- Armes principale / secondaire / inventaire : liste déroulante + remplissage auto ---
      // slot vaut 'principale', 'secondaire', ou un slot d'inventaire ('inv1', 'inv2'...)
      // qui pioche dans les deux listes combinées (une arme en inventaire peut être équipée
      // comme principale ou secondaire plus tard).
      function getArmesData(slot) {
        if (slot === "principale") return ARMES_PRINCIPALES;
        if (slot === "secondaire") return ARMES_SECONDAIRES;
        return ARMES_TOUTES;
      }

      function remplirArmeSelect(slot) {
        const sel = document.getElementById("arme-" + slot + "-select");
        const armes = getArmesData(slot);
        sel.innerHTML = "";
        const optVide = document.createElement("option");
        optVide.value = "";
        optVide.textContent = "- choisir -";
        optVide.dataset.name = "- choisir -";
        optVide.dataset.full = "- choisir -";
        sel.appendChild(optVide);

        // Option « Autre » : arme absente de la liste (ex. créée par le MJ)
        const optPerso = document.createElement("option");
        optPerso.value = VALEUR_PERSO;
        optPerso.dataset.name = LIBELLE_ARME_PERSO;
        optPerso.dataset.full = LIBELLE_ARME_PERSO;
        optPerso.textContent = LIBELLE_ARME_PERSO;
        sel.appendChild(optPerso);

        function creerOption(a, i) {
          const opt = document.createElement("option");
          opt.value = i;
          const atoutTxt = a.aptitude
            ? a.aptitude.nom + " : " + a.aptitude.description
            : "aucune aptitude";
          const full =
            "Palier " +
            a.palier +
            " - " +
            a.nom +
            " - " +
            a.trait +
            " - " +
            a.portee +
            " - " +
            a.degats +
            " - " +
            (a.encombrement || "?") +
            " - " +
            atoutTxt;
          opt.dataset.name =
            a.nom + (a.encombrement ? " (" + a.encombrement + ")" : "");
          opt.dataset.full = full;
          opt.dataset.palier = a.palier;
          opt.dataset.nom = a.nom;
          opt.dataset.source = a.source || "";
          opt.dataset.cle = [
            a.nom,
            "palier " + a.palier,
            a.trait,
            a.portee,
            (a.source || "").replace(/\d+/g, ""),
          ].join(" ");
          opt.dataset.meta = ["Palier " + a.palier, a.trait, a.portee, a.degats]
            .filter(Boolean)
            .join(" · ");
          opt.dataset.apt = a.aptitude
            ? a.aptitude.nom + " : " + a.aptitude.description
            : "";
          opt.textContent = opt.dataset.name;
          return opt;
        }

        // Les menus d'inventaire piochent dans les deux listes combinées : on les
        // sépare visuellement en deux groupes plutôt que de tout mélanger.
        const estCombine = slot !== "principale" && slot !== "secondaire";
        if (estCombine) {
          const groupePrincipale = document.createElement("optgroup");
          groupePrincipale.label = "Armes principales";
          const groupeSecondaire = document.createElement("optgroup");
          groupeSecondaire.label = "Armes secondaires";
          armes.forEach((a, i) => {
            const groupe =
              a.categorie === "secondaire"
                ? groupeSecondaire
                : groupePrincipale;
            groupe.appendChild(creerOption(a, i));
          });
          sel.appendChild(groupePrincipale);
          sel.appendChild(groupeSecondaire);
        } else {
          armes.forEach((a, i) => sel.appendChild(creerOption(a, i)));
        }
      }

      function afficherNomPerso(slot, visible) {
        const row = document.getElementById("arme-" + slot + "-nom-perso-row");
        if (row) row.classList.toggle("visible", !!visible);
      }

      function majLibelleArmePerso(slot) {
        majLibellePerso(
          "arme-" + slot + "-select",
          "arme-" + slot + "-nom-perso",
          LIBELLE_ARME_PERSO,
        );
      }

      // ============================================================
      // MENUS AVEC RECHERCHE (armes + armure)
      // Le <select> d'origine est conservé (masqué) : c'est lui qui porte la
      // valeur, la sauvegarde et les onchange existants. Le champ texte ci-dessous
      // filtre la liste au fil de la frappe (accents et majuscules ignorés).
      // ============================================================
      const COMBOBOX_IDS = [
        "arme-principale-select",
        "arme-secondaire-select",
        "arme-inv1-select",
        "arme-inv2-select",
        "armure-select",
      ];
      let comboFermerCourant = null;

      function normaliserRecherche(t) {
        return String(t || "")
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .toLowerCase();
      }

      function libelleSelection(sel) {
        const o = sel.selectedOptions[0];
        if (!o || o.value === "") return "";
        return (
          o.dataset.name +
          (o.dataset.palier ? " · palier " + o.dataset.palier : "")
        );
      }

      function rafraichirCombobox(selectId) {
        const sel = document.getElementById(selectId);
        const inp = document.getElementById(selectId + "-cb");
        if (!sel || !inp || document.activeElement === inp) return;
        inp.value = libelleSelection(sel);
      }

      function rafraichirTousCombobox() {
        COMBOBOX_IDS.forEach(rafraichirCombobox);
      }

      function creerCombobox(selectId) {
        const sel = document.getElementById(selectId);
        if (!sel || document.getElementById(selectId + "-cb")) return;

        const wrap = document.createElement("div");
        wrap.className = "cb-wrap";
        const inp = document.createElement("input");
        inp.type = "text";
        inp.id = selectId + "-cb";
        inp.className = "cb-input";
        inp.autocomplete = "off";
        inp.spellcheck = false;
        inp.placeholder = "- choisir - (tapez pour chercher)";
        inp.setAttribute("role", "combobox");
        inp.setAttribute("aria-autocomplete", "list");
        wrap.appendChild(inp);
        sel.parentNode.insertBefore(wrap, sel);
        sel.style.display = "none";

        // La liste est rattachée au <body> en position fixe : elle ne peut donc
        // pas être coupée par les cadres (panels) de la fiche.
        const liste = document.createElement("div");
        liste.className = "cb-liste";
        liste.id = selectId + "-cb-liste";
        liste.setAttribute("role", "listbox");
        document.body.appendChild(liste);
        // garde le focus dans le champ quand on clique dans la liste (barre de défilement incluse)
        liste.addEventListener("mousedown", function (e) {
          e.preventDefault();
        });

        let entrees = [];
        let actif = -1;
        let recherche = "";
        let ouvert = false;

        function lireItems() {
          return Array.from(sel.options).map(function (o) {
            const groupe =
              o.parentElement && o.parentElement.tagName === "OPTGROUP"
                ? o.parentElement.label
                : "";
            return {
              value: o.value,
              palier: parseInt(o.dataset.palier, 10) || 99,
              nomTri: String(o.dataset.nom || o.dataset.name || o.textContent)
                .replace(/\s+/g, " ")
                .trim(),
              nom: o.dataset.name || o.textContent,
              meta: o.dataset.meta || "",
              apt: o.dataset.apt || "",
              groupe: groupe,
              // recherche sur nom, palier, trait, portée, livre : pas sur les dégâts ni le texte d'aptitude
              cle: normaliserRecherche(
                [o.dataset.cle || o.dataset.name, groupe].join(" "),
              ),
            };
          });
        }

        function construireEntrees() {
          const tous = lireItems();
          const vide = tous.filter(function (i) {
            return i.value === "";
          })[0];
          const perso = tous.filter(function (i) {
            return i.value === VALEUR_PERSO;
          })[0];
          let reguliers = tous.filter(function (i) {
            return i.value !== "" && i.value !== VALEUR_PERSO;
          });
          // Ordre d'affichage : palier croissant, puis ordre alphabétique du nom
          // (les valeurs des options restent les index d'origine : sauvegardes intactes).
          function parPalierNom(a, b) {
            if (a.palier !== b.palier) return a.palier - b.palier;
            return a.nomTri.localeCompare(b.nomTri, "fr", {
              sensitivity: "base",
              numeric: true,
            });
          }
          reguliers.sort(parPalierNom);
          const q = recherche.trim();
          if (!q) {
            // liste complète : un intitulé « Palier N » avant chaque groupe
            const res0 = [vide, perso].filter(Boolean);
            let dernier = null;
            reguliers.forEach(function (i) {
              if (i.palier !== dernier) {
                dernier = i.palier;
                res0.push({ entete: "Palier " + i.palier });
              }
              res0.push(i);
            });
            return res0;
          }
          const mots = normaliserRecherche(q).split(/\s+/).filter(Boolean);
          const qn = mots.join(" ");
          reguliers = reguliers.filter(function (i) {
            return mots.every(function (m) {
              return i.cle.indexOf(m) >= 0;
            });
          });
          function rang(i) {
            const n = normaliserRecherche(i.nom);
            return n.indexOf(qn) === 0 ? 0 : n.indexOf(qn) > 0 ? 1 : 2;
          }
          // tri stable : d'abord la pertinence, puis palier + nom (déjà triés ci-dessus)
          reguliers.sort(function (a, b) {
            return rang(a) - rang(b);
          });
          const res = reguliers.slice();
          if (!res.length)
            res.push({ message: "Aucune correspondance dans la liste" });
          if (perso) {
            res.push({
              value: VALEUR_PERSO,
              nom: "✎ Autre : « " + q + " » (nom personnalisé)",
              meta: "",
              apt: "",
              groupe: "",
              saisie: true,
            });
          }
          return res;
        }

        function estSelectionnable(e) {
          return e && e.value !== undefined && !e.message && !e.entete;
        }

        function rendre() {
          entrees = construireEntrees();
          liste.innerHTML = "";
          const courante = sel.value;
          entrees.forEach(function (e, idx) {
            if (e.message || e.entete) {
              const m = document.createElement("div");
              m.className = e.entete ? "cb-entete" : "cb-vide";
              m.textContent = e.entete || e.message;
              liste.appendChild(m);
              return;
            }
            const d = document.createElement("div");
            d.className =
              "cb-item" +
              (e.value === courante ? " courant" : "") +
              (idx === actif ? " actif" : "");
            d.setAttribute("role", "option");
            d.dataset.idx = idx;
            const n = document.createElement("div");
            n.className = "cb-nom";
            n.textContent = e.value === "" ? "- choisir -" : e.nom;
            d.appendChild(n);
            const metaTxt = [e.meta, e.groupe].filter(Boolean).join(" · ");
            if (metaTxt) {
              const mt = document.createElement("div");
              mt.className = "cb-meta";
              mt.textContent = metaTxt;
              d.appendChild(mt);
            }
            if (e.apt) {
              const ap = document.createElement("div");
              ap.className = "cb-apt";
              ap.textContent = e.apt;
              d.appendChild(ap);
            }
            d.addEventListener("mousedown", function (ev) {
              ev.preventDefault();
              choisir(e);
            });
            d.addEventListener("mouseenter", function () {
              actif = idx;
              marquerActif(false);
            });
            liste.appendChild(d);
          });
        }

        function marquerActif(defiler) {
          Array.from(liste.querySelectorAll(".cb-item")).forEach(function (el) {
            const est = parseInt(el.dataset.idx, 10) === actif;
            el.classList.toggle("actif", est);
            if (est && defiler) el.scrollIntoView({ block: "nearest" });
          });
        }

        function positionner() {
          const r = inp.getBoundingClientRect();
          const dessous = window.innerHeight - r.bottom - 8;
          const dessus = r.top - 8;
          const largeur = Math.min(
            Math.max(r.width, 380),
            window.innerWidth - 16,
          );
          liste.style.width = largeur + "px";
          liste.style.left =
            Math.max(8, Math.min(r.left, window.innerWidth - largeur - 8)) +
            "px";
          if (dessous >= 240 || dessous >= dessus) {
            liste.style.maxHeight = Math.min(380, dessous) + "px";
            liste.style.top = r.bottom + 2 + "px";
          } else {
            const h = Math.min(380, dessus);
            liste.style.maxHeight = h + "px";
            liste.style.top = Math.max(8, r.top - h - 2) + "px";
          }
        }

        function ouvrir() {
          if (ouvert) return;
          if (comboFermerCourant) comboFermerCourant();
          ouvert = true;
          recherche = "";
          actif = -1;
          rendre();
          liste.classList.add("ouvert");
          positionner();
          comboFermerCourant = fermer;
          const cour = liste.querySelector(".cb-item.courant");
          if (cour) cour.scrollIntoView({ block: "nearest" });
        }

        function fermer() {
          if (!ouvert) return;
          ouvert = false;
          liste.classList.remove("ouvert");
          if (comboFermerCourant === fermer) comboFermerCourant = null;
          inp.value = libelleSelection(sel);
        }

        function choisir(e) {
          if (!estSelectionnable(e)) return;
          const saisie = recherche.trim();
          sel.value = e.value;
          sel.dispatchEvent(new Event("change", { bubbles: true }));
          if (e.value === VALEUR_PERSO && saisie) {
            // le texte tapé devient directement le nom de l'arme / armure personnalisée
            const ni = document.getElementById(
              selectId.replace("-select", "-nom-perso"),
            );
            if (ni) {
              ni.value = saisie;
              ni.dispatchEvent(new Event("input", { bubbles: true }));
            }
          }
          ouvert = true; // pour que fermer() s'exécute
          fermer();
          inp.value = libelleSelection(sel);
        }

        inp.addEventListener("focus", function () {
          ouvrir();
          inp.select();
        });
        inp.addEventListener("click", function () {
          if (!ouvert) ouvrir();
        });
        inp.addEventListener("input", function () {
          if (!ouvert) ouvrir();
          recherche = inp.value;
          entrees = construireEntrees();
          actif = recherche.trim() ? entrees.findIndex(estSelectionnable) : -1;
          rendre();
          liste.scrollTop = 0;
        });
        inp.addEventListener("keydown", function (ev) {
          if (ev.key === "ArrowDown" || ev.key === "ArrowUp") {
            ev.preventDefault();
            if (!ouvert) ouvrir();
            const dir = ev.key === "ArrowDown" ? 1 : -1;
            let i = actif;
            do {
              i += dir;
            } while (
              i >= 0 &&
              i < entrees.length &&
              !estSelectionnable(entrees[i])
            );
            if (i >= 0 && i < entrees.length) actif = i;
            marquerActif(true);
          } else if (ev.key === "Enter") {
            if (ouvert && estSelectionnable(entrees[actif])) {
              ev.preventDefault();
              choisir(entrees[actif]);
            }
          } else if (ev.key === "Escape") {
            if (ouvert) {
              ev.preventDefault();
              fermer();
              inp.blur();
            }
          } else if (ev.key === "Tab") {
            fermer();
          }
        });
        inp.addEventListener("blur", fermer);
        window.addEventListener("resize", function () {
          if (ouvert) positionner();
        });
        window.addEventListener(
          "scroll",
          function () {
            if (ouvert) positionner();
          },
          true,
        );
        inp.value = libelleSelection(sel);
      }

      // Affiche le détail complet le temps que le menu est ouvert
      function expandArmeOptions(slot) {
        const sel = document.getElementById("arme-" + slot + "-select");
        Array.from(sel.options).forEach((o) => {
          o.textContent = o.dataset.full;
        });
      }

      // Une fois le menu refermé, ne montre plus que le nom (+ une/deux mains)
      function collapseArmeOptions(slot) {
        const sel = document.getElementById("arme-" + slot + "-select");
        Array.from(sel.options).forEach((o) => {
          o.textContent = o.dataset.name;
        });
      }

      // --- Maîtrise des armes actives (1 à 6) ---
      // Le niveau de maîtrise correspond au nombre de dés de dégâts des armes
      // actives (principale et secondaire). Ex : maîtrise 1 -> 1d8+1 phy,
      // maîtrise 2 -> 2d8+1 phy, etc. Le minimum est 1 (case 1 toujours cochée).

      function setMaitrise(n) {
        if (n === niveauMaitrise && n > 1) {
          // Cliquer sur la case la plus haute déjà cochée fait redescendre d'un cran
          niveauMaitrise = n - 1;
        } else {
          niveauMaitrise = n;
        }
        if (niveauMaitrise < 1) niveauMaitrise = 1;
        if (niveauMaitrise > 6) niveauMaitrise = 6;
        renderMaitrise();
      }

      function renderMaitrise() {
        const checks = document.querySelectorAll("#maitrise-row .round-check");
        checks.forEach((el, i) => {
          el.classList.toggle("filled", i + 1 <= niveauMaitrise);
        });
        updateDegatsAffichage("principale");
        updateDegatsAffichage("secondaire");
      }

      // Reconstruit une chaîne de dégâts (ex: "d8+1 phy") avec le nombre de dés
      // correspondant au niveau de maîtrise donné (ex niveau 2 -> "2d8+1 phy").
      function formatDegatsAvecMaitrise(baseDegats, niveau) {
        if (!baseDegats) return baseDegats;
        const m = baseDegats.match(
          /^\s*(?:\d+\s*)?[dD]\s*(\d+)\s*([+-]\s*\d+)?\s*(.*)$/,
        );
        if (!m) return baseDegats;
        const faces = m[1];
        const modificateur = m[2] ? m[2].replace(/\s+/g, "") : "";
        const type = m[3] ? m[3].trim() : "";
        return niveau + "d" + faces + modificateur + (type ? " " + type : "");
      }

      // Met à jour le champ de dégâts affiché pour un slot d'arme active
      // (principale/secondaire) en tenant compte du niveau de maîtrise actuel.
      function updateDegatsAffichage(slot) {
        const degatsInput = document.getElementById("arme-" + slot + "-degats");
        if (!degatsInput) return;
        const arme = armesActivesParSlot[slot];
        if (!arme) {
          degatsInput.value = "";
          return;
        }
        // Arme personnalisée : dégâts saisis librement, jamais recalculés
        if (arme.custom) return;
        const base =
          arme.degats_base !== undefined ? arme.degats_base : arme.degats;
        degatsInput.value = formatDegatsAvecMaitrise(base, niveauMaitrise);
      }

      function onArmeChange(slot) {
        const sel = document.getElementById("arme-" + slot + "-select");
        const idx = sel.value;
        const traitInput = document.getElementById("arme-" + slot + "-trait");
        const porteeInput = document.getElementById("arme-" + slot + "-portee");
        const degatsInput = document.getElementById("arme-" + slot + "-degats");
        const aptitudeBox = document.getElementById(
          "arme-" + slot + "-aptitude",
        );

        // Ligne « nom » visible uniquement pour une arme personnalisée
        const nomPersoInput = document.getElementById(
          "arme-" + slot + "-nom-perso",
        );
        afficherNomPerso(slot, idx === VALEUR_PERSO);
        if (idx !== VALEUR_PERSO && nomPersoInput) nomPersoInput.value = "";
        majLibelleArmePerso(slot);

        if (idx === VALEUR_PERSO) {
          // Arme hors liste : le joueur renseigne lui-même tous les champs
          armesActivesParSlot[slot] = { custom: true };
          traitInput.value = "";
          porteeInput.value = "";
          degatsInput.value = "";
          aptitudeBox.innerHTML = "";
          collapseArmeOptions(slot);
          if (nomPersoInput) nomPersoInput.focus();
          return;
        }

        if (idx === "") {
          armesActivesParSlot[slot] = null;
          traitInput.value = "";
          porteeInput.value = "";
          degatsInput.value = "";
          aptitudeBox.innerHTML = "";
          collapseArmeOptions(slot);
          return;
        }

        const arme = getArmesData(slot)[idx];
        armesActivesParSlot[slot] = arme;
        traitInput.value = arme.trait || "";
        porteeInput.value = arme.portee || "";
        if (slot === "principale" || slot === "secondaire") {
          arme.degats_base = arme.degats;
          updateDegatsAffichage(slot);
        } else {
          degatsInput.value = arme.degats || "";
        }
        aptitudeBox.innerHTML = arme.aptitude
          ? "<b>" + arme.aptitude.nom + "</b>. " + arme.aptitude.description
          : "";
        collapseArmeOptions(slot);
      }

      // --- Cartes de domaine : caveau (cartes connues) + main du jour (5 max) ---
      // cartesConnues = toutes les cartes apprises (caveau + main du jour confondus)
      // cartesActives = sous-ensemble de cartesConnues, la main du jour (5 max)

      // Cartes dépliées par le joueur : elles le restent après un nouvel affichage
      const cartesOuvertes = new Set();

      function rendreCartes() {
        const compteEl = document.getElementById("cartes-actives-compte");
        const grilleActives = document.getElementById("cartes-actives-grid");
        const grilleCaveau = document.getElementById("cartes-caveau-grid");
        if (!grilleActives || !grilleCaveau) return;

        compteEl.textContent = cartesActives.length;

        grilleActives.innerHTML = "";
        for (let i = 0; i < 5; i++) {
          const idx = cartesActives[i];
          const slot = document.createElement("div");
          if (idx === undefined) {
            slot.className = "carte-slot carte-slot-vide";
            slot.textContent = "vide";
          } else {
            const c = getCarte(idx);
            const couleur = couleurDomaine(CARTES[idx] ? c.domaine : null);
            slot.className = "carte-slot carte-cliquable";
            if (cartesOuvertes.has(idx)) slot.classList.add("carte-ouverte");
            if (couleur) slot.style.setProperty("--domain-color", couleur);
            slot.onclick = (e) => toggleCarteDescription(e, slot, idx);
            slot.innerHTML =
              '<div class="carte-icon" title="' +
              c.domaine +
              '"' +
              (couleur ? ' style="color:' + couleur + '"' : "") +
              ">" +
              domainIconHTML(c.domaine) +
              "</div>" +
              '<div class="carte-nom">' +
              c.nom +
              "</div>" +
              '<div class="carte-type">' +
              c.type +
              " · niv " +
              c.niveau +
              "</div>" +
              '<div class="carte-source">' +
              (c.source || "source inconnue") +
              "</div>" +
              '<div class="carte-description">' +
              c.description +
              "</div>" +
              '<button type="button" class="carte-btn" data-clic="renvoyerAuCaveau(' +
              idx +
              ')">renvoyer au caveau</button>' +
              boutonModifierCarteHTML(idx);
          }
          grilleActives.appendChild(slot);
        }

        const caveau = cartesConnues.filter(
          (idx) => !cartesActives.includes(idx) && getCarte(idx),
        );
        grilleCaveau.innerHTML = "";
        if (caveau.length === 0) {
          grilleCaveau.innerHTML =
            '<div class="hint">Aucune carte dans le caveau pour l\'instant.</div>';
        }
        caveau.forEach((idx) => {
          const c = getCarte(idx);
          const cout = c.cout_rappel != null ? c.cout_rappel : 0;
          const boutonLabel = modeRepos
            ? "ajouter à la main"
            : "rappeler (" + cout + " stress)";
          const couleur = couleurDomaine(estCartePerso(idx) ? null : c.domaine);
          const card = document.createElement("div");
          card.className = "carte-slot carte-slot-caveau carte-cliquable";
          if (cartesOuvertes.has(idx)) card.classList.add("carte-ouverte");
          if (couleur) card.style.setProperty("--domain-color", couleur);
          card.onclick = (e) => toggleCarteDescription(e, card, idx);
          card.innerHTML =
            '<button type="button" class="carte-oublier" title="oublier cette carte" data-clic="oublierCarte(' +
            idx +
            ')">×</button>' +
            '<div class="carte-icon" title="' +
            c.domaine +
            '"' +
            (couleur ? ' style="color:' + couleur + '"' : "") +
            ">" +
            domainIconHTML(c.domaine) +
            "</div>" +
            '<div class="carte-nom">' +
            c.nom +
            "</div>" +
            '<div class="carte-type">' +
            c.type +
            " · niv " +
            c.niveau +
            "</div>" +
            '<div class="carte-source">' +
            (c.source || "source inconnue") +
            "</div>" +
            '<div class="carte-description">' +
            c.description +
            "</div>" +
            '<button type="button" class="carte-btn" data-clic="rappelerCarte(' +
            idx +
            ')">' +
            boutonLabel +
            "</button>" +
            boutonModifierCarteHTML(idx);
          grilleCaveau.appendChild(card);
        });
      }

      // Renvoie le SVG source d'un domaine (défini dans .icon-sources en fin de page)
      function domainIconHTML(domainName) {
        const source = document.querySelector(
          '.icon-sources [data-domain="' + domainName + '"]',
        );
        if (source) return source.innerHTML;
        // domaine créé : pas d'illustration, on affiche sa première lettre
        const lettre = String(domainName || "?")
          .charAt(0)
          .toUpperCase()
          .replace(/[&<>"]/g, "?");
        return (
          '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10.5" fill="none" stroke="currentColor" stroke-width="1.5"/>' +
          '<text x="12" y="16.8" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">' +
          lettre +
          "</text></svg>"
        );
      }

      // Déplie/replie la description d'une carte au clic, sauf si on a cliqué sur un bouton
      function toggleCarteDescription(event, slot, idx) {
        if (event.target.closest("button")) return;
        if (slot.classList.toggle("carte-ouverte")) cartesOuvertes.add(idx);
        else cartesOuvertes.delete(idx);
      }

      function renvoyerAuCaveau(idx) {
        cartesActives = cartesActives.filter((i) => i !== idx);
        rendreCartes();
      }

      // Cases cochables (trait continu = non pointillées) non encore cochées
      function casesLibres(selecteur) {
        return Array.from(document.querySelectorAll(selecteur)).filter(
          (el) =>
            !el.classList.contains("dotted") &&
            !el.classList.contains("filled"),
        );
      }

      // Rappeler une carte du caveau : coche `cout` points de Stress (cases en trait
      // continu). Chaque point au-delà de la limite de Stress coche une Blessure.
      async function rappelerCarte(idx) {
        if (cartesActives.length >= 5) {
          DH.alerte(
            "Votre main du jour est déjà pleine (5/5). Renvoyez d'abord une carte au caveau.",
          );
          return;
        }
        const c = getCarte(idx);
        if (!modeRepos) {
          const cout = c.cout_rappel != null ? c.cout_rappel : 0;
          if (cout > 0) {
            const stressLibres = casesLibres("#stress-boxes .box");
            const blessuresLibres = casesLibres("#blessure-boxes .box");
            const aStress = Math.min(cout, stressLibres.length);
            const aBlessure = cout - aStress;
            if (aBlessure > blessuresLibres.length) {
              DH.alerte(
                'Rappeler "' +
                  c.nom +
                  '" coûte ' +
                  cout +
                  " Stress, mais il ne vous reste pas assez de cases de Stress et de Blessure à cocher (" +
                  stressLibres.length +
                  " Stress, " +
                  blessuresLibres.length +
                  " Blessure).",
              );
              return;
            }
            let message =
              "Cocher " +
              aStress +
              " point" +
              (aStress > 1 ? "s" : "") +
              ' de Stress pour rappeler "' +
              c.nom +
              '" ?';
            if (aBlessure > 0) {
              message +=
                "\n\nVotre Stress est au maximum : " +
                aBlessure +
                " point" +
                (aBlessure > 1 ? "s" : "") +
                " dépasse" +
                (aBlessure > 1 ? "nt" : "") +
                " la limite, vous cocherez donc " +
                aBlessure +
                " Blessure" +
                (aBlessure > 1 ? "s" : "") +
                ".";
              if (aBlessure === blessuresLibres.length) {
                message +=
                  "\nAttention : cela remplit votre dernière case de Blessure.";
              }
            }
            if (
              !(await DH.confirmer(message, {
                titre: "Rappeler une carte",
                oui: "rappeler",
              }))
            )
              return;
            if (cartesActives.indexOf(idx) !== -1) return; // déjà rappelée entre-temps
            stressLibres
              .slice(0, aStress)
              .forEach((el) => el.classList.add("filled"));
            blessuresLibres
              .slice(0, aBlessure)
              .forEach((el) => el.classList.add("filled"));
          }
        }
        cartesActives.push(idx);
        rendreCartes();
      }

      // Bascule entre mode actif (rappel payant en Stress) et mode repos (main librement modifiable)
      function toggleModeRepos() {
        modeRepos = document.getElementById("mode-repos-toggle").checked;
        document.getElementById("cartes-mode-label").textContent = modeRepos
          ? "mode repos"
          : "mode actif";
        const hintCartes = document.getElementById("cartes-hint");
        if (hintCartes)
          hintCartes.textContent = modeRepos
            ? "Mode repos : vous pouvez refaire votre main librement, sans coût en Stress."
            : "Mode actif : rappeler une carte du caveau vers la main coche des points de Stress égaux à son coût de rappel (une Blessure par point au-delà de la limite de Stress). Passez en mode repos pour refaire votre main librement, sans coût.";
        rendreCartes();
      }

      async function oublierCarte(idx) {
        if (
          !(await DH.confirmer("Retirer définitivement cette carte de votre caveau ?", {
            titre: "Retirer la carte",
            oui: "retirer",
            danger: true,
          }))
        )
          return;
        cartesConnues = cartesConnues.filter((i) => i !== idx);
        cartesActives = cartesActives.filter((i) => i !== idx);
        if (estCartePerso(idx)) cartesPerso[idx - CARTE_PERSO_BASE] = null;
        rendreCartes();
      }

      // --- Cartes de domaine spéciales (objets magiques, effets de règle) ---
      let cartePersoEnEdition = null; // identifiant de la carte modifiée, ou null en création

      function ouvrirCartePerso(idx) {
        const selDom = document.getElementById("carte-perso-domaine");
        selDom.innerHTML = "";
        const optSpecial = document.createElement("option");
        optSpecial.value = "Spécial";
        optSpecial.textContent = "Spécial (objet magique…)";
        selDom.appendChild(optSpecial);
        Object.keys(COULEURS_DOMAINE).forEach((d) => {
          const o = document.createElement("option");
          o.value = d;
          o.textContent = d;
          selDom.appendChild(o);
        });
        cartePersoEnEdition = idx !== undefined ? idx : null;
        const c =
          cartePersoEnEdition !== null
            ? cartesPerso[cartePersoEnEdition - CARTE_PERSO_BASE]
            : null;
        document.getElementById("carte-perso-titre").textContent = c
          ? "Modifier la carte spéciale"
          : "Carte de domaine spéciale";
        document.getElementById("carte-perso-valider").textContent = c
          ? "enregistrer"
          : "créer la carte";
        document.getElementById("carte-perso-nom").value = c ? c.nom : "";
        selDom.value = c ? c.domaine : "Spécial";
        document.getElementById("carte-perso-type").value = c ? c.type : "Sort";
        document.getElementById("carte-perso-niveau").value = c ? c.niveau : 1;
        document.getElementById("carte-perso-cout").value = c
          ? c.cout_rappel
          : 0;
        document.getElementById("carte-perso-source").value = c ? c.source : "";
        document.getElementById("carte-perso-description").value = c
          ? c.description
          : "";
        document
          .getElementById("modal-carte-perso-overlay")
          .classList.add("active");
        document.getElementById("carte-perso-nom").focus();
      }

      function fermerCartePerso() {
        document
          .getElementById("modal-carte-perso-overlay")
          .classList.remove("active");
        cartePersoEnEdition = null;
      }

      function validerCartePerso() {
        const nom = document.getElementById("carte-perso-nom").value.trim();
        if (!nom) {
          DH.alerte("Donnez un nom à la carte.");
          return;
        }
        const carte = {
          nom: nom,
          domaine: document.getElementById("carte-perso-domaine").value,
          type: document.getElementById("carte-perso-type").value,
          niveau: Math.max(
            1,
            parseInt(document.getElementById("carte-perso-niveau").value, 10) ||
              1,
          ),
          cout_rappel: Math.max(
            0,
            parseInt(document.getElementById("carte-perso-cout").value, 10) ||
              0,
          ),
          source: document.getElementById("carte-perso-source").value.trim(),
          description: document
            .getElementById("carte-perso-description")
            .value.trim(),
        };
        if (cartePersoEnEdition !== null) {
          cartesPerso[cartePersoEnEdition - CARTE_PERSO_BASE] = carte;
        } else {
          cartesPerso.push(carte);
          cartesConnues.push(CARTE_PERSO_BASE + cartesPerso.length - 1);
        }
        fermerCartePerso();
        rendreCartes();
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermerCartePerso();
      });

      // Sélecteur : propose les cartes des domaines de la classe, de niveau ≤ personnage,
      // pas encore connues. Sert à la fois pour la sélection initiale et pour la carte
      // gagnée à chaque montée de niveau.
      function ouvrirSelecteurCartes() {
        const panel = document.getElementById("cartes-selecteur");
        const liste = document.getElementById("cartes-selecteur-liste");
        const niveauInput = document.getElementById("niveau-input");
        const niveau = parseInt(niveauInput.value, 10) || 1;
        const classeSel = document.getElementById("classe-select");
        const classeIdx = classeSel ? classeSel.value : "";
        const domaines =
          classeIdx !== "" && CLASSES[classeIdx]
            ? CLASSES[classeIdx].domaines || []
            : [];
        // Le domaine multiclassé s'ajoute au pool, mais avec un plafond de niveau
        // égal à la moitié du niveau du personnage, arrondi au supérieur.
        const plafondMulticlasse = Math.ceil(niveau / 2);
        const domainesDisponibles = domaines.slice();
        if (
          multiclasseActif &&
          multiclasseDomaine &&
          !domainesDisponibles.includes(multiclasseDomaine)
        ) {
          domainesDisponibles.push(multiclasseDomaine);
        }

        liste.innerHTML = "";
        if (domainesDisponibles.length === 0) {
          liste.innerHTML =
            '<div class="hint">Choisissez d\'abord une classe (en-tête de la fiche) pour filtrer les cartes par domaine.</div>';
        } else {
          const options = CARTES.map((c, i) => ({ c, i }))
            .filter(
              ({ c, i }) =>
                domainesDisponibles.includes(c.domaine) &&
                c.niveau <=
                  (c.domaine === multiclasseDomaine
                    ? plafondMulticlasse
                    : niveau) &&
                !cartesConnues.includes(i),
            )
            .sort(
              (a, b) =>
                a.c.niveau - b.c.niveau ||
                a.c.domaine.localeCompare(b.c.domaine) ||
                a.c.nom.localeCompare(b.c.nom),
            );

          if (options.length === 0) {
            liste.innerHTML =
              '<div class="hint">Aucune carte disponible : soit vous les connaissez déjà, soit aucune ne correspond encore à votre niveau.</div>';
          }
          options.forEach(({ c, i }) => {
            const estMulticlasse = c.domaine === multiclasseDomaine;
            const couleur = couleurDomaine(c.domaine);
            const item = document.createElement("div");
            item.className =
              "carte-choix" + (estMulticlasse ? " multiclasse-border" : "");
            if (couleur) item.style.setProperty("--domain-color", couleur);
            item.innerHTML =
              '<div class="carte-choix-header">' +
              '<div class="carte-icon carte-icon-inline" title="' +
              c.domaine +
              '"' +
              (couleur && !estMulticlasse
                ? ' style="color:' + couleur + '"'
                : "") +
              ">" +
              domainIconHTML(c.domaine) +
              "</div>" +
              "<div><b" +
              (estMulticlasse ? ' class="multiclasse-text"' : "") +
              ">" +
              c.nom +
              '</b><div class="carte-type">' +
              c.type +
              " · niv " +
              c.niveau +
              " · coût de rappel " +
              (c.cout_rappel != null ? c.cout_rappel : 0) +
              '</div><div class="carte-source">' +
              (c.source || "source inconnue") +
              "</div></div>" +
              "</div>" +
              '<div class="carte-choix-desc">' +
              c.description +
              "</div>" +
              '<button type="button" class="carte-btn" data-clic="apprendreCarte(' +
              i +
              ')">+ apprendre (rejoint le caveau)</button>';
            liste.appendChild(item);
          });
        }
        panel.style.display = "block";
      }

      function fermerSelecteurCartes() {
        document.getElementById("cartes-selecteur").style.display = "none";
      }

      function apprendreCarte(idx) {
        if (!cartesConnues.includes(idx)) {
          cartesConnues.push(idx);
        }
        rendreCartes();
        ouvrirSelecteurCartes();
      }

      // --- Onglets principaux et sous-onglets ---
      // Bascule uniquement l'affichage (display) : aucune donnée n'est retirée du
      // DOM, donc rien n'est perdu quand on change de page.
      function switchMainTab(name) {
        document
          .querySelectorAll(".main-tab-btn")
          .forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
        document
          .querySelectorAll(".main-tab-panel")
          .forEach((p) => p.classList.toggle("active", p.id === "tab-" + name));
      }

      function switchCompagnonTab(name) {
        document
          .querySelectorAll(".sub-tab-btn")
          .forEach((b) =>
            b.classList.toggle("active", b.dataset.subtab === name),
          );
        document
          .querySelectorAll(".sub-tab-panel")
          .forEach((p) =>
            p.classList.toggle("active", p.id === "subtab-" + name),
          );
      }

      // --- Compagnon du rôdeur : maîtrise, dé de dégâts, stress ---
      let niveauMaitriseCompagnon = 1; // min 1, max 6
      let compagnonDeFaces = 6; // taille du dé de dégâts sélectionné (6/8/10/12)
      let compagnonTypeDegats = "phy"; // type de dégâts du compagnon ("phy" ou "mag")

      function setMaitriseCompagnon(n) {
        if (n === niveauMaitriseCompagnon && n > 1) {
          niveauMaitriseCompagnon = n - 1;
        } else {
          niveauMaitriseCompagnon = n;
        }
        if (niveauMaitriseCompagnon < 1) niveauMaitriseCompagnon = 1;
        if (niveauMaitriseCompagnon > 6) niveauMaitriseCompagnon = 6;
        renderMaitriseCompagnon();
      }

      function renderMaitriseCompagnon() {
        const checks = document.querySelectorAll(
          "#maitrise-compagnon-row .round-check",
        );
        checks.forEach((el, i) => {
          el.classList.toggle("filled", i + 1 <= niveauMaitriseCompagnon);
        });
        updateDegatsCompagnon();
      }

      function selectDeCompagnon(faces) {
        document
          .querySelectorAll("#compagnon-die-select-row .die-select-option")
          .forEach((el) => {
            el.classList.toggle(
              "selected",
              parseInt(el.dataset.faces, 10) === faces,
            );
          });
        compagnonDeFaces = faces;
        updateDegatsCompagnon();
      }

      function selectTypeDegatsCompagnon(type) {
        compagnonTypeDegats = type === "mag" ? "mag" : "phy";
        document
          .querySelectorAll("#compagnon-type-select-row .die-select-option")
          .forEach((el) => {
            el.classList.toggle(
              "selected",
              el.dataset.type === compagnonTypeDegats,
            );
          });
        updateDegatsCompagnon();
      }

      function updateDegatsCompagnon() {
        const out = document.getElementById("compagnon-degats-total");
        if (out)
          out.textContent =
            niveauMaitriseCompagnon +
            "d" +
            compagnonDeFaces +
            " " +
            compagnonTypeDegats;
      }

      // Ajoute une case de Stress supplémentaire au compagnon (ex: don "Résilient")
      function ajouterCaseStressCompagnon() {
        const container = document.getElementById("compagnon-stress-boxes");
        if (!container) return;
        const span = document.createElement("span");
        span.className = "box";
        span.onclick = function () {
          this.classList.toggle("filled");
        };
        container.appendChild(span);
      }

      // Ajoute une ligne d'expérience supplémentaire pour le compagnon
      // (ex: lorsque le personnage gagne une nouvelle expérience de compagnon)
      function ajouterLigneExperienceCompagnon() {
        const container = document.getElementById("rodeur-exp-extra-lines");
        if (!container) return;
        const div = document.createElement("div");
        div.className = "exp-line-extra";
        div.innerHTML =
          '<input type="text" placeholder="Expérience">' +
          '<input type="text" inputmode="numeric" placeholder="+2" class="mod-input" onblur="formatMod(this)">' +
          '<button type="button" class="remove-line-btn" title="retirer cette ligne" data-clic="this.closest(\'.exp-line-extra\').remove()">×</button>';
        container.appendChild(div);
        div.querySelector("input").focus();
      }

      // --- Forme sauvage (Druide) ---

      function remplirFormeSauvageSelect() {
        const sel = document.getElementById("forme-sauvage-select");
        if (!sel) return;
        sel.innerHTML = '<option value="">- choisir une forme -</option>';
        const paliers = [1, 2, 3, 4];
        const labels = {
          1: "Palier 1 (niveau 1)",
          2: "Palier 2 (niveau 2)",
          3: "Palier 3 (niveau 5)",
          4: "Palier 4 (niveau 8)",
        };
        paliers.forEach((palier) => {
          const groupe = document.createElement("optgroup");
          groupe.label = labels[palier];
          FORMES_BESTIALES.forEach((forme, idx) => {
            if (forme.palier !== palier) return;
            const opt = document.createElement("option");
            opt.value = idx;
            opt.textContent = forme.nom;
            groupe.appendChild(opt);
          });
          sel.appendChild(groupe);
        });
      }

      function onFormeSauvageChange() {
        const sel = document.getElementById("forme-sauvage-select");
        const box = document.getElementById("forme-sauvage-active-box");
        const idx = sel.value;
        if (idx === "") {
          box.style.display = "none";
          return;
        }
        const forme = FORMES_BESTIALES[idx];
        document.getElementById("fs-active-nom").textContent = forme.nom;
        document.getElementById("fs-active-exemple").textContent = forme.exemple
          ? "(" + forme.exemple + ")"
          : "";
        document.getElementById("fs-active-source").textContent =
          "Source : " + (forme.source || "non précisée");
        document.getElementById("fs-active-stat").textContent =
          forme.stat || "";
        const avantageEl = document.getElementById("fs-active-avantage");
        avantageEl.innerHTML = forme.avantage
          ? "<b>Avantage sur :</b> " + forme.avantage
          : "";
        const aptitudesEl = document.getElementById("fs-active-aptitudes");
        aptitudesEl.innerHTML = (forme.aptitudes || [])
          .map(
            (a) =>
              '<div class="forme-item-aptitude"><b>' +
              a.nom +
              "</b> : " +
              a.description +
              "</div>",
          )
          .join("");
        box.style.display = "block";
      }

      function creerFormeItemHTML(forme) {
        let html = '<div class="forme-item">';
        html +=
          '<div class="forme-item-header"><span class="forme-item-nom">' +
          forme.nom +
          "</span>";
        if (forme.exemple)
          html +=
            '<span class="forme-item-exemple">(' + forme.exemple + ")</span>";
        html += "</div>";
        html +=
          '<div class="forme-item-source">Source : ' +
          (forme.source || "non précisée") +
          "</div>";
        if (forme.stat)
          html += '<div class="forme-item-stat">' + forme.stat + "</div>";
        if (forme.avantage)
          html +=
            '<div class="forme-item-avantage"><b>Avantage sur :</b> ' +
            forme.avantage +
            "</div>";
        html += (forme.aptitudes || [])
          .map(
            (a) =>
              '<div class="forme-item-aptitude"><b>' +
              a.nom +
              "</b> : " +
              a.description +
              "</div>",
          )
          .join("");
        html += "</div>";
        return html;
      }

      // Bête Légendaire / Bête Mythique sont des formes à part entière (comme dans
      // le PDF d'origine), pas des sous-options de Hybride Légendaire/Mythique.
      // On leur donne le même style de bloc autonome que les autres formes.
      function creerFormeEvolutionHTML(evolution) {
        let html = '<div class="forme-item forme-evolution-box">';
        html +=
          '<div class="forme-item-header"><span class="forme-item-nom">' +
          evolution.nom +
          "</span>";
        html +=
          '<span class="forme-item-exemple">(option améliorée)</span></div>';
        html +=
          '<div class="forme-item-source">Source : ' +
          (evolution.source || "non précisée") +
          "</div>";
        html +=
          '<div class="forme-item-avantage">' +
          evolution.description +
          "</div>";
        html +=
          "<ul>" +
          (evolution.bonus || []).map((b) => "<li>" + b + "</li>").join("") +
          "</ul>";
        html += "</div>";
        return html;
      }

      // Ordre d'affichage fidèle au document d'origine : les formes normales du
      // palier, puis la forme "Bête Légendaire/Mythique" (option améliorée),
      // puis en dernier la forme "Hybride" - trois entrées indépendantes, sans
      // hiérarchie entre elles.
      function rendreReferenceFormesBestiales() {
        [1, 2, 3, 4].forEach((palier) => {
          const conteneur = document.getElementById(
            "fs-liste-palier-" + palier,
          );
          if (!conteneur) return;
          const formesPalier = FORMES_BESTIALES.filter(
            (f) => f.palier === palier,
          );
          const hybrides = formesPalier.filter((f) =>
            f.nom.startsWith("Hybride"),
          );
          const autres = formesPalier.filter(
            (f) => !f.nom.startsWith("Hybride"),
          );
          let html = autres.map(creerFormeItemHTML).join("");
          html += FORMES_EVOLUEES.filter((e) => e.palier === palier)
            .map(creerFormeEvolutionHTML)
            .join("");
          html += hybrides.map(creerFormeItemHTML).join("");
          conteneur.innerHTML = html;
        });
      }

      // Modale "Export" (sauvegarder / exporter en PDF / charger)
      function ouvrirModalExport() {
        document.getElementById("modal-export-overlay").classList.add("active");
      }
      function fermerModalExport() {
        document
          .getElementById("modal-export-overlay")
          .classList.remove("active");
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermerModalExport();
      });

      // Modale "Actions de repos" (rappel de règles)
      function ouvrirModalRepos() {
        document.getElementById("modal-repos-overlay").classList.add("active");
      }
      function fermerModalRepos() {
        document
          .getElementById("modal-repos-overlay")
          .classList.remove("active");
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermerModalRepos();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermerLancerDes();
      });

      // --- Monter de niveau : verrous croisés Multiclasse / Sous-classe améliorée ---
      // Règle : à un palier donné, choisir "carte de sous-classe améliorée" bloque
      // le Multiclasse de CE palier. À l'inverse, activer le Multiclasse à un palier
      // (les 2 cases liées cochées) bloque définitivement le Multiclasse de l'AUTRE
      // palier (on ne peut multiclasser qu'une fois), ainsi que la sous-classe
      // améliorée de CE MÊME palier (où le multiclassage a été utilisé).

      function estCoche(id) {
        const el = document.getElementById(id);
        return el ? el.classList.contains("filled") : false;
      }

      function setBoxDisabled(id, disabled) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.toggle("disabled", disabled);
        if (disabled) el.classList.remove("filled");
        const ligne = el.closest(".niveau-option");
        if (ligne) ligne.classList.toggle("disabled", disabled);
      }

      // Toggle générique pour les cases soumises à un verrou (ne réagit pas si désactivée)
      function toggleVerrouBox(el) {
        if (el.classList.contains("disabled")) return;
        el.classList.toggle("filled");
        recalculerVerrousMulticlasse();
      }

      function recalculerVerrousMulticlasse() {
        const sc3 = estCoche("p3-sousclasse-box");
        const sc4 = estCoche("p4-sousclasse-box");
        const multi3 = estCoche("p3-multi-box1") && estCoche("p3-multi-box2");
        const multi4 = estCoche("p4-multi-box1") && estCoche("p4-multi-box2");

        setBoxDisabled("p3-multi-box1", sc3 || multi4);
        setBoxDisabled("p3-multi-box2", sc3 || multi4);
        setBoxDisabled("p4-multi-box1", sc4 || multi3);
        setBoxDisabled("p4-multi-box2", sc4 || multi3);

        setBoxDisabled("p3-sousclasse-box", multi3);
        setBoxDisabled("p4-sousclasse-box", multi4);

        document.getElementById("multiclasse-couleur-picker-p3").style.display =
          multi3 ? "flex" : "none";
        document.getElementById("multiclasse-couleur-picker-p4").style.display =
          multi4 ? "flex" : "none";

        mettreAJourEtatMulticlasse(multi3 || multi4);
      }

      // --- Compétence : augmentation automatique ---
      // La Compétence augmente automatiquement dans deux cas :
      //  1) Achèvements de palier : dès que le Niveau atteint 2, 5 ou 8.
      //  2) Monter de niveau : quand les 2 cases liées "Augmentez votre Compétence
      //     de +1" d'un Palier (3 ou 4) sont toutes les deux cochées.
      // Chaque seuil n'ajoute (ou ne retire, si on redescend/décoche) qu'un seul
      // point, quel que soit le nombre de fois où l'événement est redéclenché.

      function appliquerBonusCompetence(cle, conditionRemplie) {
        if (conditionRemplie && !competenceBonusEtats[cle]) {
          competenceBonusEtats[cle] = true;
          niveauMaitrise = Math.min(6, niveauMaitrise + 1);
          renderMaitrise();
        } else if (!conditionRemplie && competenceBonusEtats[cle]) {
          competenceBonusEtats[cle] = false;
          niveauMaitrise = Math.max(1, niveauMaitrise - 1);
          renderMaitrise();
        }
      }

      // Appelée à chaque changement du champ Niveau (et à l'initialisation)
      function recalculerCompetenceNiveau() {
        const niveauInput = document.getElementById("niveau-input");
        const niveau = parseInt(niveauInput.value, 10) || 0;
        appliquerBonusCompetence("niveau2", niveau >= 2);
        appliquerBonusCompetence("niveau5", niveau >= 5);
        appliquerBonusCompetence("niveau8", niveau >= 8);
      }

      // Appelée au clic sur l'une des 2 cases liées "Augmentez votre Compétence de +1"
      // d'un palier (paireId = 'p3-competence' ou 'p4-competence')
      function toggleCompetenceBox(el, paireId) {
        el.classList.toggle("filled");
        const bothChecked =
          estCoche(paireId + "-box1") && estCoche(paireId + "-box2");
        appliquerBonusCompetence(paireId, bothChecked);
      }

      // --- Multiclassage : logique complète ---

      // Reconstruit le contenu de "Capacités de classe" : la classe d'origine,
      // puis, si le multiclassage est actif et qu'une seconde classe est choisie,
      // une ligne de séparation suivie des capacités de la seconde classe.
      function refreshCapacitesClasse() {
        const textarea = document.getElementById("class-abilities-textarea");
        const classeIdx = document.getElementById("classe-select").value;
        const classe =
          classeIdx !== "" && CLASSES[classeIdx] ? CLASSES[classeIdx] : null;
        let html = classe
          ? classe.aptitudes_classe
              .map((a) => "<b>" + a.nom + "</b>. " + a.description)
              .join("\n\n")
          : "";
        if (
          multiclasseActif &&
          secondeClasseIdx !== "" &&
          CLASSES[secondeClasseIdx]
        ) {
          const seconde = CLASSES[secondeClasseIdx];
          html += '\n<hr class="multiclasse-separateur">\n';
          html += seconde.aptitudes_classe
            .map(
              (a) =>
                '<b class="multiclasse-text">' +
                a.nom +
                "</b>. " +
                a.description,
            )
            .join("\n\n");
        }
        textarea.innerHTML = html;
      }

      // Change la couleur utilisée pour tout ce qui touche au multiclassage
      function setCouleurMulticlasse(couleur) {
        document.documentElement.style.setProperty(
          "--multiclasse-color",
          couleur,
        );
      }

      function fermerAlerteMulticlasse() {
        document.getElementById("multiclasse-alerte").style.display = "none";
      }

      // Affiche l'alerte tant que la seconde classe, la seconde sous-classe ou le
      // domaine multiclassé ne sont pas tous renseignés ; la masque une fois complet.
      function verifierAlerteMulticlasse() {
        const alerte = document.getElementById("multiclasse-alerte");
        if (!multiclasseActif) {
          alerte.style.display = "none";
          return;
        }
        const sousVal = document.getElementById(
          "seconde-sousclasse-select",
        ).value;
        const incomplet =
          secondeClasseIdx === "" ||
          sousVal === "" ||
          multiclasseDomaine === null;
        alerte.style.display = incomplet ? "flex" : "none";
      }

      // Appelée quand on choisit la seconde classe : peuple la seconde sous-classe
      // et les 2 domaines disponibles pour le choix du domaine multiclassé.
      function onSecondeClasseChange() {
        const idx = document.getElementById("seconde-classe-select").value;
        const sousSel = document.getElementById("seconde-sousclasse-select");
        sousSel.innerHTML = "";
        const optVideSous = document.createElement("option");
        optVideSous.value = "";
        optVideSous.textContent = "- choisir -";
        sousSel.appendChild(optVideSous);

        secondeClasseIdx = idx;
        multiclasseDomaine = null;

        if (idx !== "" && CLASSES[idx]) {
          CLASSES[idx].sous_classes.forEach((sc, i) => {
            const opt = document.createElement("option");
            opt.value = i;
            opt.textContent = sc.nom;
            sousSel.appendChild(opt);
          });
        }
        updateTooltip("seconde-classe");
        updateTooltip("seconde-sousclasse");
        renderDomaineMulticlasseTooltip();
        refreshCapacitesClasse();
        updateFormeSauvageVisibility();
        updateArtisteMartialeVisibility();
        updateCompagnonRodeurVisibility();
        verifierAlerteMulticlasse();
      }

      // Construit la pastille et le popup du domaine multiclassé (3e domaine) :
      // affiche un "?" tant qu'aucun domaine n'est choisi, avec un menu déroulant
      // dans le popup pour choisir parmi les 2 domaines de la seconde classe.
      function renderDomaineMulticlasseTooltip() {
        const slot = document.getElementById("domain-icon-3");
        const visual = document.getElementById("domain-icon-3-visual");
        const tooltip = document.getElementById("domain-tooltip-3");
        const idx = secondeClasseIdx;
        const optionsHTML =
          idx !== "" && CLASSES[idx]
            ? (CLASSES[idx].domaines || [])
                .map(
                  (d) =>
                    '<option value="' +
                    d +
                    '"' +
                    (d === multiclasseDomaine ? " selected" : "") +
                    ">" +
                    d +
                    "</option>",
                )
                .join("")
            : "";

        let html = '<div class="tt-desc">Domaine multiclassé</div>';
        html +=
          '<select class="hf-select multiclasse-border" style="width:100%;margin:4px 0;" data-clic="event.stopPropagation();" onchange="onDomaineMulticlasseChange(this.value)">';
        html += '<option value="">- choisir -</option>' + optionsHTML;
        html += "</select>";
        html +=
          '<div class="tt-meta">Cartes disponibles jusqu\'au niveau égal à la moitié de votre niveau, arrondi au supérieur. Une première carte de ce domaine pourra être choisie à la prochaine montée de niveau.</div>';

        visual.innerHTML = "";
        if (multiclasseDomaine) {
          const source = document.querySelector(
            '.icon-sources [data-domain="' + multiclasseDomaine + '"]',
          );
          if (source) {
            visual.innerHTML = source.innerHTML;
            slot.classList.remove("empty");
          } else {
            slot.classList.add("empty");
          }
          const domaineObj = DOMAINES.find((d) => d.nom === multiclasseDomaine);
          if (domaineObj) {
            html +=
              '<div class="tt-apt"><b>' +
              domaineObj.nom +
              ".</b> " +
              domaineObj.description +
              "</div>";
          }
        } else {
          visual.textContent = "?";
          slot.classList.add("empty");
        }
        tooltip.innerHTML = html;
      }

      // Appelée depuis le menu déroulant du popup de la 3e pastille de domaine.
      function onDomaineMulticlasseChange(valeur) {
        multiclasseDomaine = valeur || null;
        renderDomaineMulticlasseTooltip();
        verifierAlerteMulticlasse();
      }

      // Active/désactive l'ensemble de l'interface de multiclassage (appelée dès
      // qu'un des deux paliers voit ses 2 cases "Multiclasse" cochées, ou décochées).
      function mettreAJourEtatMulticlasse(actif) {
        if (actif === multiclasseActif) return;
        multiclasseActif = actif;
        document.querySelectorAll(".multiclasse-field").forEach((el) => {
          el.style.display = actif ? "" : "none";
        });
        if (!actif) {
          document.getElementById("seconde-classe-select").value = "";
          onSecondeClasseChange();
          document.getElementById("domain-icon-3").style.display = "none";
          fermerAlerteMulticlasse();
        } else {
          document.getElementById("domain-icon-3").style.display = "";
          renderDomaineMulticlasseTooltip();
          verifierAlerteMulticlasse();
        }
        refreshCapacitesClasse();
        updateFormeSauvageVisibility();
        updateArtisteMartialeVisibility();
        updateCompagnonRodeurVisibility();
      }

      function initialiserFiche() {
        remplirSelect("ascendance-select", ASCENDANCES);
        reconstruireOptgroupAscendantes();
        remplirSelect("communaute-select", COMMUNAUTES);
        remplirSelect("classe-select", CLASSES);
        remplirSelect("seconde-classe-select", CLASSES);
        remplirArmureSelect();
        remplirArmeSelect("principale");
        remplirArmeSelect("secondaire");
        remplirArmeSelect("inv1");
        remplirArmeSelect("inv2");
        COMBOBOX_IDS.forEach(creerCombobox);
        renderMaitrise();
        recalculerCompetenceNiveau();
        remplirFormeSauvageSelect();
        rendreReferenceFormesBestiales();
        rendreArtisteMartiale();
        rendreTransformations();
        updateFormeSauvageVisibility();
        updateArtisteMartialeVisibility();
        updateCompagnonRodeurVisibility();
        recalculerVerrousMulticlasse();
        rendreCartes();
        updateTooltip("ascendance");
        updateTooltip("communaute");
        onClasseChange();
      }

      // ============================================================
      // ASCENDANCES MIXTES (règle maison) + SAUVEGARDE / CHARGEMENT
      // ============================================================

      // ---------- petits utilitaires ----------
      // Ces utilitaires vivent maintenant dans assets/JS/commun.js (objet DH).
      function normTxt(s) {
        return DH.normTxt(s);
      }
      function esc(s) {
        return DH.esc(s);
      }
      function telechargerJSON(obj, nomFichier) {
        DH.telechargerJSON(obj, nomFichier);
      }
      function lireJSONFichier(input, callback) {
        DH.lireJSONFichier(input, callback);
      }
      function slugFichier(nom) {
        return DH.slug(nom, "fiche");
      }

      // ---------- ascendances mixtes ----------
      let ASCENDANCES_MIXTES = [];

      function getToutesAscendances() {
        return ASCENDANCES.concat(ASCENDANCES_MIXTES);
      }

      function reconstruireOptgroupAscendantes() {
        const sel = document.getElementById("ascendance-select");
        if (!sel) return;
        Array.from(sel.querySelectorAll("optgroup[data-mixtes]")).forEach(
          function (g) {
            g.remove();
          },
        );
        if (ASCENDANCES_MIXTES.length === 0) return;
        const groupe = document.createElement("optgroup");
        groupe.label = "Ascendances mixtes";
        groupe.dataset.mixtes = "1";
        const base = ASCENDANCES.length;
        ASCENDANCES_MIXTES.map(function (m, i) {
          return { m: m, i: i };
        })
          .sort(function (a, b) {
            return String(a.m.nom).localeCompare(String(b.m.nom), "fr", {
              sensitivity: "base",
            });
          })
          .forEach(function (e) {
            const m = e.m;
            const opt = document.createElement("option");
            opt.value = base + e.i;
            const validee = m.validation && m.validation.statut === "validee";
            opt.textContent = m.nom + (validee ? " ✔" : " ⏳");
            groupe.appendChild(opt);
          });
        sel.appendChild(groupe);
      }

      // Vérifie qu'une ascendance mixte respecte la règle officielle :
      // - deux ascendants DE BASE distincts (jamais une ascendance mixte), 2 aptitudes chacun
      // - exactement 1 aptitude par ligne (ligne 1 vs ligne 1, ligne 2 vs ligne 2)
      // - jamais deux fois la même aptitude
      // - jamais les deux aptitudes du même ascendant (reviendrait à une ascendance simple)
      // - noms et descriptions recopiés à l'identique depuis les données de base
      function verifierMixte(obj) {
        const erreurs = [];
        if (!obj || typeof obj !== "object")
          return { ok: false, erreurs: ["fichier invalide"] };
        if (!obj.nom || !String(obj.nom).trim()) erreurs.push("nom manquant");
        if (!obj.description || !String(obj.description).trim())
          erreurs.push("description manquante");
        const bases = Array.isArray(obj.base) ? obj.base : [];
        if (bases.length !== 2)
          erreurs.push("il faut exactement deux ascendants de base");
        const trouvees = [];
        bases.forEach(function (nom) {
          const a = ASCENDANCES.find(function (x) {
            return normTxt(x.nom) === normTxt(nom);
          });
          if (!a) {
            erreurs.push("ascendant inconnu (ou non de base) : " + nom);
            return;
          }
          if (a.aptitudes.length !== 2)
            erreurs.push(a.nom + " n'a pas exactement 2 aptitudes");
          trouvees.push(a);
        });
        if (
          trouvees.length === 2 &&
          normTxt(trouvees[0].nom) === normTxt(trouvees[1].nom)
        ) {
          erreurs.push("les deux ascendants doivent être distincts");
        }
        const apts = Array.isArray(obj.aptitudes) ? obj.aptitudes : [];
        if (apts.length !== 2)
          erreurs.push("il faut exactement 2 aptitudes choisies");
        const nomsChoisis = [];
        apts.forEach(function (apt, i) {
          if (!apt || typeof apt !== "object") {
            erreurs.push("aptitude " + (i + 1) + " invalide");
            return;
          }
          if (apt.index !== i)
            erreurs.push(
              "le choix n° " +
                (i + 1) +
                " doit venir de la ligne " +
                (i + 1) +
                " des ascendants",
            );
          const src = trouvees.find(function (x) {
            return normTxt(x.nom) === normTxt(apt.source);
          });
          if (!src) {
            erreurs.push("source inconnue : " + apt.source);
            return;
          }
          const ref = src.aptitudes[i];
          if (!ref || normTxt(ref.nom) !== normTxt(apt.nom)) {
            erreurs.push(
              '"' +
                apt.nom +
                '" ne correspond pas à la ligne ' +
                (i + 1) +
                " de " +
                src.nom,
            );
          } else if (ref.description !== apt.description) {
            erreurs.push(
              'description modifiée pour "' +
                apt.nom +
                "\" (doit être recopiée à l'identique)",
            );
          }
          nomsChoisis.push(normTxt(apt.nom));
        });
        if (nomsChoisis.length === 2 && nomsChoisis[0] === nomsChoisis[1])
          erreurs.push("une même aptitude a été prise deux fois");
        const sourcesChoisies = apts
          .map(function (apt) {
            return apt && apt.source ? normTxt(apt.source) : null;
          })
          .filter(Boolean);
        if (
          sourcesChoisies.length === 2 &&
          sourcesChoisies[0] === sourcesChoisies[1]
        )
          erreurs.push(
            "les deux aptitudes viennent du même ascendant (cela revient à utiliser une seule ascendance)",
          );
        return { ok: erreurs.length === 0, erreurs: erreurs };
      }

      // Ajoute l'ascendance mixte (ou remplace celle du même nom). Ne perd jamais
      // une validation déjà acquise. Renvoie l'index dans ASCENDANCES_MIXTES.
      function ajouterOuRemplacerMixte(m) {
        const i = ASCENDANCES_MIXTES.findIndex(function (x) {
          return normTxt(x.nom) === normTxt(m.nom);
        });
        let idx;
        if (i >= 0) {
          const ex = ASCENDANCES_MIXTES[i];
          const nouvelleValidee =
            m.validation && m.validation.statut === "validee";
          if (
            !nouvelleValidee &&
            ex.validation &&
            ex.validation.statut === "validee"
          ) {
            m.validation = ex.validation;
          }
          ASCENDANCES_MIXTES[i] = m;
          idx = i;
        } else {
          ASCENDANCES_MIXTES.push(m);
          idx = ASCENDANCES_MIXTES.length - 1;
        }
        reconstruireOptgroupAscendantes();
        return idx;
      }

      // ---------- assistant (modale) ----------
      let mixteEtape = 1;
      let mixteSel = null;
      let mixteImporteCourant = null;

      function ouvrirAssistantMixte() {
        if (ASCENDANCES.length < 2) {
          DH.alerte("Données d'ascendances non chargées.");
          return;
        }
        mixteEtape = 1;
        mixteSel = {
          a1: "",
          a2: "",
          nom: "",
          description: "",
          aptitudes: [null, null],
        };
        mixteImporteCourant = null;
        ["mixte-asc1", "mixte-asc2"].forEach(function (id) {
          const sel = document.getElementById(id);
          sel.innerHTML = '<option value="">- choisir -</option>';
          ASCENDANCES.forEach(function (a, i) {
            if (a.aptitudes.length !== 2) return;
            const opt = document.createElement("option");
            opt.value = i;
            opt.textContent = a.nom;
            sel.appendChild(opt);
          });
        });
        document.getElementById("mixte-nom").value = "";
        document.getElementById("mixte-description").value = "";
        document.getElementById("mixte-zone-mj").style.display = "none";
        document.getElementById("mixte-resultat-import").innerHTML = "";
        document.getElementById("mixte-nom-mj").value = "";
        document.getElementById("mixte-mode-mj").checked = false;
        mixteMAJEtape();
        document.getElementById("modal-mixte-overlay").classList.add("active");
      }
      function fermerAssistantMixte() {
        document
          .getElementById("modal-mixte-overlay")
          .classList.remove("active");
      }
      function mixteMAJEtape() {
        [1, 2, 3].forEach(function (n) {
          document.getElementById("mixte-etape-" + n).style.display =
            n === mixteEtape ? "block" : "none";
          document
            .getElementById("mixte-puce-" + n)
            .classList.toggle("active", n === mixteEtape);
        });
        document.getElementById("mixte-btn-prec").style.display =
          mixteEtape > 1 ? "" : "none";
        document.getElementById("mixte-btn-suiv").style.display =
          mixteEtape < 3 ? "" : "none";
        document.getElementById("mixte-btn-enregistrer").style.display =
          mixteEtape === 3 ? "" : "none";
        if (mixteEtape === 3) mixteConstruirePaires();
      }
      function mixteAllerEtape(n) {
        mixteEtape = Math.min(3, Math.max(1, n));
        mixteMAJEtape();
      }
      function mixteEtapePrecedente() {
        mixteAllerEtape(mixteEtape - 1);
      }
      function mixtePrefillNom() {
        const v1 = document.getElementById("mixte-asc1").value;
        const v2 = document.getElementById("mixte-asc2").value;
        const nom = document.getElementById("mixte-nom");
        if (v1 !== "" && v2 !== "" && nom.value.trim() === "") {
          nom.value = ASCENDANCES[v1].nom + " " + ASCENDANCES[v2].nom;
        }
      }
      function mixteSuivant() {
        if (mixteEtape === 1) {
          const a1 = document.getElementById("mixte-asc1").value;
          const a2 = document.getElementById("mixte-asc2").value;
          if (a1 === "" || a2 === "") {
            DH.alerte("Choisissez les deux ascendants.");
            return;
          }
          if (a1 === a2) {
            DH.alerte("Les deux ascendants doivent être distincts.");
            return;
          }
          mixteSel.a1 = a1;
          mixteSel.a2 = a2;
        }
        if (mixteEtape === 2) {
          const nom = document.getElementById("mixte-nom").value.trim();
          const desc = document
            .getElementById("mixte-description")
            .value.trim();
          if (!nom) {
            DH.alerte(
              "Donnez un nom à votre ascendance mixte (ex. : Goliath des marais).",
            );
            return;
          }
          if (!desc) {
            DH.alerte("Décrivez votre ascendance mixte.");
            return;
          }
          mixteSel.nom = nom;
          mixteSel.description = desc;
          mixteSel.aptitudes = [null, null];
        }
        mixteAllerEtape(mixteEtape + 1);
      }
      function mixteComplete() {
        return !!(
          mixteSel &&
          mixteSel.aptitudes[0] &&
          mixteSel.aptitudes[1] &&
          normTxt(mixteSel.aptitudes[0].nom) !==
            normTxt(mixteSel.aptitudes[1].nom) &&
          normTxt(mixteSel.aptitudes[0].source) !==
            normTxt(mixteSel.aptitudes[1].source)
        );
      }
      function mixteConstruirePaires() {
        const A = ASCENDANCES[mixteSel.a1];
        const B = ASCENDANCES[mixteSel.a2];
        const conteneur = document.getElementById("mixte-paires");
        conteneur.innerHTML = "";
        for (let i = 0; i < 2; i++) {
          const ligne = document.createElement("div");
          ligne.className = "mixte-ligne";
          let html =
            '<div class="mixte-ligne-titre">Choix n° ' +
            (i + 1) +
            " - " +
            esc(A.aptitudes[i].nom) +
            " (" +
            esc(A.nom) +
            ") contre " +
            esc(B.aptitudes[i].nom) +
            " (" +
            esc(B.nom) +
            ')</div><div class="mixte-ligne-cartes">';
          [A, B].forEach(function (asc) {
            const apt = asc.aptitudes[i];
            const choisie =
              mixteSel.aptitudes[i] && mixteSel.aptitudes[i].source === asc.nom;
            html +=
              '<div class="mixte-apt' +
              (choisie ? " selected" : "") +
              '" data-clic="mixteChoisirApt(' +
              i +
              ", '" +
              asc.nom.replace(/'/g, "\\'") +
              "')\">" +
              '<div class="mixte-apt-nom">' +
              esc(apt.nom) +
              ' <span class="mixte-apt-src">(' +
              esc(asc.nom) +
              ")</span></div>" +
              '<div class="mixte-apt-desc">' +
              esc(apt.description) +
              "</div></div>";
          });
          html += "</div>";
          ligne.innerHTML = html;
          conteneur.appendChild(ligne);
        }
        const memeSource =
          mixteSel.aptitudes[0] &&
          mixteSel.aptitudes[1] &&
          normTxt(mixteSel.aptitudes[0].source) ===
            normTxt(mixteSel.aptitudes[1].source);
        let avertissement = conteneur.querySelector(".mixte-avert-meme-source");
        if (memeSource) {
          if (!avertissement) {
            avertissement = document.createElement("div");
            avertissement.className = "mixte-avert-meme-source mixte-import-ko";
            conteneur.appendChild(avertissement);
          }
          avertissement.textContent =
            "Les deux aptitudes viennent du même ascendant : ce serait revenir à une ascendance simple. Choisissez une aptitude de chaque ascendant.";
        }
        const complete = mixteComplete();
        document.getElementById("mixte-btn-enregistrer").disabled = !complete;
        document.getElementById("mixte-btn-exporter").disabled = !complete;
      }
      function mixteChoisirApt(ligneIdx, nomAsc) {
        const asc = ASCENDANCES.find(function (a) {
          return a.nom === nomAsc;
        });
        if (!asc) return;
        mixteSel.aptitudes[ligneIdx] = {
          nom: asc.aptitudes[ligneIdx].nom,
          description: asc.aptitudes[ligneIdx].description,
          source: asc.nom,
          index: ligneIdx,
        };
        mixteConstruirePaires();
      }
      function mixteConstruireObjet() {
        return {
          nom: mixteSel.nom,
          mixte: true,
          base: [ASCENDANCES[mixteSel.a1].nom, ASCENDANCES[mixteSel.a2].nom],
          description: mixteSel.description,
          aptitudes: mixteSel.aptitudes.map(function (a) {
            return {
              nom: a.nom,
              description: a.description,
              source: a.source,
              index: a.index,
            };
          }),
          validation: { statut: "brouillon" },
        };
      }
      function enregistrerMixte() {
        if (!mixteComplete()) {
          DH.alerte("Choisissez une aptitude dans chaque ligne.");
          return;
        }
        const m = mixteConstruireObjet();
        const idx = ajouterOuRemplacerMixte(m);
        const sel = document.getElementById("ascendance-select");
        sel.value = String(ASCENDANCES.length + idx);
        updateTooltip("ascendance");
        telechargerJSON(
          m,
          "ascendance-mixte-a-valider-" + slugFichier(m.nom) + ".json",
        );
        fermerAssistantMixte();
      }
      function exporterMixte() {
        if (!mixteComplete()) {
          DH.alerte("Choisissez une aptitude dans chaque ligne avant d'exporter.");
          return;
        }
        const m = mixteConstruireObjet();
        telechargerJSON(
          m,
          "ascendance-mixte-a-valider-" + slugFichier(m.nom) + ".json",
        );
      }
      function importerMixteFichier(input) {
        lireJSONFichier(input, function (obj) {
          const res = document.getElementById("mixte-resultat-import");
          const verif = verifierMixte(obj);
          if (!verif.ok) {
            res.innerHTML =
              '<div class="mixte-import-ko"><b>Fichier refusé.</b><br>• ' +
              verif.erreurs.map(esc).join("<br>• ") +
              "</div>";
            return;
          }
          const validee = obj.validation && obj.validation.statut === "validee";
          const statut = validee
            ? '<span class="mixte-import-ok" style="display:inline-block;padding:2px 6px;margin-top:0;">✔ déjà validée le ' +
              esc(obj.validation.date) +
              " par " +
              esc(obj.validation.par) +
              "</span>"
            : '<span class="mixte-import-attente">⏳ en attente de validation MJ</span>';
          const carteAptitudes = obj.aptitudes
            .map(function (apt, i) {
              return (
                '<div class="mixte-ligne-titre" style="margin-top:6px;">Aptitude ' +
                (i + 1) +
                " - " +
                esc(apt.nom) +
                ' <span class="mixte-apt-src">(' +
                esc(apt.source) +
                ")</span></div>" +
                '<div class="mixte-apt-desc">' +
                esc(apt.description) +
                "</div>"
              );
            })
            .join("");
          res.innerHTML =
            '<div class="mixte-import-ok"><b>' +
            esc(obj.nom) +
            "</b> (" +
            obj.base.map(esc).join(" + ") +
            ") acceptée. " +
            statut +
            "</div>" +
            '<div class="mixte-champ" style="margin:8px 0 0;"><div class="field-label">description</div><div class="mixte-apt-desc">' +
            esc(obj.description) +
            "</div></div>" +
            carteAptitudes;
          const idx = ajouterOuRemplacerMixte(obj);
          mixteImporteCourant = ASCENDANCES_MIXTES[idx];
          const sel = document.getElementById("ascendance-select");
          sel.value = String(ASCENDANCES.length + idx);
          updateTooltip("ascendance");
          document.getElementById("mixte-zone-mj").style.display = validee
            ? "none"
            : "";
        });
      }
      function validerMixteMJ() {
        if (!mixteImporteCourant) return;
        if (!document.getElementById("mixte-mode-mj").checked) {
          DH.alerte("Cochez « je suis le MJ » pour valider.");
          return;
        }
        const mj = document.getElementById("mixte-nom-mj").value.trim();
        if (!mj) {
          DH.alerte("Indiquez le nom du MJ.");
          return;
        }
        mixteImporteCourant.validation = {
          statut: "validee",
          par: mj,
          date: new Date().toLocaleDateString("fr-FR"),
        };
        const idx = ajouterOuRemplacerMixte(mixteImporteCourant);
        mixteImporteCourant = ASCENDANCES_MIXTES[idx];
        telechargerJSON(
          mixteImporteCourant,
          "ascendance-mixte-validee-" +
            slugFichier(mixteImporteCourant.nom) +
            ".json",
        );
        document.getElementById("mixte-resultat-import").innerHTML =
          '<div class="mixte-import-ok">✔ <b>' +
          esc(mixteImporteCourant.nom) +
          "</b> validée le " +
          esc(mixteImporteCourant.validation.date) +
          " par " +
          esc(mj) +
          ".<br>Fichier validé téléchargé : envoyez-le au joueur pour qu'il l'importe.</div>";
        document.getElementById("mixte-zone-mj").style.display = "none";
        updateTooltip("ascendance");
      }

      // ---------- questions personnalisables (histoire & liens) ----------
      var questionsPerso = {};
      var ICONE_VALIDER =
        '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';
      var ICONE_CRAYON =
        '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
      function questionDefaut(qid) {
        const el = document.getElementById("q-" + qid);
        if (el && el.dataset.defaut === undefined)
          el.dataset.defaut = el.textContent.trim();
        return el ? el.dataset.defaut : "";
      }
      function afficherQuestion(qid) {
        const wrap = document.querySelector(
          '.liens-question-wrap[data-qid="' + qid + '"]',
        );
        const el = document.getElementById("q-" + qid);
        if (!wrap || !el) return;
        const defaut = questionDefaut(qid);
        const perso = questionsPerso[qid];
        el.textContent = perso || defaut;
        el.hidden = false;
        wrap.classList.toggle("perso", !!perso);
        const edit = wrap.querySelector(".q-edit-input");
        if (edit) edit.remove();
        const btnEdit = wrap.querySelector(".q-btn-edit");
        btnEdit.innerHTML = ICONE_CRAYON;
        btnEdit.title = "Modifier la question";
        btnEdit.setAttribute("aria-label", "Modifier la question");
        wrap.querySelector(".q-btn-reset").style.display = perso ? "" : "none";
      }
      function basculerEditionQuestion(qid) {
        const wrap = document.querySelector(
          '.liens-question-wrap[data-qid="' + qid + '"]',
        );
        const el = document.getElementById("q-" + qid);
        if (!wrap || !el) return;
        const enEdition = wrap.querySelector(".q-edit-input");
        if (enEdition) {
          const v = enEdition.value.replace(/\s+/g, " ").trim();
          if (!v || v === questionDefaut(qid)) delete questionsPerso[qid];
          else questionsPerso[qid] = v;
          afficherQuestion(qid);
          return;
        }
        questionDefaut(qid);
        const ta = document.createElement("textarea");
        ta.className = "q-edit-input";
        ta.rows = 3;
        ta.value = questionsPerso[qid] || el.dataset.defaut;
        ta.addEventListener("keydown", function (e) {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            basculerEditionQuestion(qid);
          } else if (e.key === "Escape") {
            e.preventDefault();
            afficherQuestion(qid);
          }
        });
        el.hidden = true;
        wrap.insertBefore(ta, wrap.querySelector(".q-actions"));
        const btnEdit = wrap.querySelector(".q-btn-edit");
        btnEdit.innerHTML = ICONE_VALIDER;
        btnEdit.title = "Valider la question";
        btnEdit.setAttribute("aria-label", "Valider la question");
        wrap.querySelector(".q-btn-reset").style.display = "";
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
      }
      function reinitialiserQuestion(qid) {
        delete questionsPerso[qid];
        afficherQuestion(qid);
      }
      function appliquerQuestionsPerso(obj) {
        questionsPerso = {};
        if (obj && typeof obj === "object") {
          Object.keys(obj).forEach(function (k) {
            if (typeof obj[k] === "string" && obj[k].trim())
              questionsPerso[k] = obj[k];
          });
        }
        document.querySelectorAll(".liens-question-wrap").forEach(function (w) {
          afficherQuestion(w.dataset.qid);
        });
      }

      // ---------- sauvegarde / chargement de la fiche ----------
      function estElementSauvegardable(el) {
        if (el.id === "fiche-load-input" || el.id === "mixte-import-input")
          return false;
        if (el.id === "compteur-nom") return false;
        // Monnaies personnalisées : sauvegardées à part (etat.monnaie)
        if (el.classList.contains("monnaie-champ")) return false;
        // Notes de session : sauvegardées à part (etat.notesSession)
        if (el.closest("#tab-notes-session")) return false;
        if (el.closest("#modal-mixte-overlay")) return false;
        if (el.closest("#domain-tooltip-3")) return false;
        if (el.closest("#modal-des-overlay")) return false;
        if (el.classList.contains("q-edit-input")) return false;
        // Noms d'armes/armure personnalisées : sauvegardés à part (etat.nomsPerso)
        // pour ne pas décaler l'ordre des champs des anciennes fiches.
        if (el.classList.contains("nom-perso")) return false;
        // Champs de recherche des menus : simple affichage, la valeur est dans le <select>
        if (el.classList.contains("cb-input")) return false;
        return true;
      }
      function listerChamps() {
        return Array.from(
          document.querySelectorAll("input, textarea, select"),
        ).filter(estElementSauvegardable);
      }
      // ---------- monnaie (classique et/ou personnalisée) ----------
      const MONNAIE_MODES = [
        { id: "classique", label: "classique" },
        { id: "perso", label: "personnalisée" },
        { id: "deux", label: "les deux" },
      ];
      let monnaieMode = "classique";
      function appliquerModeMonnaie(mode) {
        if (!MONNAIE_MODES.some((m) => m.id === mode)) mode = "classique";
        monnaieMode = mode;
        const classique = mode !== "perso";
        const perso = mode !== "classique";
        document.getElementById("monnaie-classique").style.display = classique
          ? ""
          : "none";
        document.getElementById("monnaie-perso").style.display = perso
          ? ""
          : "none";
        document.getElementById("monnaie-sep").style.display =
          mode === "deux" ? "" : "none";
        document.getElementById("monnaie-mode-btn").textContent =
          MONNAIE_MODES.find((m) => m.id === mode).label;
      }
      function changerModeMonnaie() {
        const i = MONNAIE_MODES.findIndex((m) => m.id === monnaieMode);
        appliquerModeMonnaie(MONNAIE_MODES[(i + 1) % MONNAIE_MODES.length].id);
      }
      function changerMonnaie(i, delta) {
        const inp = document.getElementById("monnaie-val-" + i);
        inp.value = (parseInt(inp.value, 10) || 0) + delta;
      }
      function collecterMonnaie() {
        const noms = [];
        const vals = [];
        for (let i = 0; i < 4; i++) {
          noms.push(document.getElementById("monnaie-nom-" + i).value);
          vals.push(
            parseInt(document.getElementById("monnaie-val-" + i).value, 10) ||
              0,
          );
        }
        return { mode: monnaieMode, noms: noms, vals: vals };
      }
      function restaurerMonnaie(m) {
        m = m || {};
        for (let i = 0; i < 4; i++) {
          document.getElementById("monnaie-nom-" + i).value =
            Array.isArray(m.noms) && typeof m.noms[i] === "string"
              ? m.noms[i]
              : "";
          document.getElementById("monnaie-val-" + i).value =
            Array.isArray(m.vals) && Number.isFinite(m.vals[i]) ? m.vals[i] : 0;
        }
        appliquerModeMonnaie(m.mode);
      }

      // ---------- compteur personnalisable ----------
      let compteurPerso = 0;
      function definirCompteur(n) {
        compteurPerso = n;
        document.getElementById("compteur-val").textContent = n;
      }
      function changerCompteur(delta) {
        definirCompteur(compteurPerso + delta);
      }
      // ---------- résumé de la fiche pour la carte interactive ----------
      // Nom, esquive, seuils de dommages, pistes blessure / stress / armure (cases actives et cochées).
      // Écrit à part dans le localStorage et dans la sauvegarde (etat.resume) :
      // la carte n'a ainsi pas à relire les champs, qui sont rangés par position.
      const LS_CLE_RESUME = "daggerheart-fiche-resume-v1";
      function resumeFiche() {
        const piste = function (sel) {
          const actives = Array.from(document.querySelectorAll(sel)).filter(
            function (b) {
              return !b.classList.contains("dotted");
            },
          );
          return {
            total: actives.length,
            marques: actives.filter(function (b) {
              return b.classList.contains("filled");
            }).length,
          };
        };
        const nomInput = document.querySelector(
          '.header-block input[type="text"]',
        );
        const esq = parseInt(
          document.getElementById("esquive-input").value,
          10,
        );
        const sc = parseInt(
          document.getElementById("armure-score-esquive").value,
          10,
        );
        // Seuils de dommages (mineurs / majeurs) tels qu'affichés dans la fiche :
        // armure + niveau, éventuellement modifiés à la main
        const seuil = function (id) {
          const el = document.getElementById(id);
          const n = el ? parseInt(el.value, 10) : NaN;
          return isNaN(n) ? null : n;
        };
        return {
          v: 1,
          nom: (nomInput && nomInput.value.trim()) || "",
          esquive: isNaN(esq) ? null : esq,
          seuils: { mineur: seuil("seuil-mineurs"), majeur: seuil("seuil-majeurs") },
          blessure: piste("#blessure-boxes .box"),
          stress: piste("#stress-boxes .box"),
          armure: {
            total: isNaN(sc) ? 0 : Math.max(0, sc),
            marques: document.querySelectorAll(
              ".shield-grid-mini .shield-toggle.filled",
            ).length,
          },
          date: new Date().toISOString(),
          espoir: (function () {
            const l = Array.from(document.querySelectorAll(".espoir-toggle")).filter((e) => e.dataset.burned !== "true");
            return { total: l.length, marques: l.filter((e) => e.dataset.filled === "true").length };
          })(),
          equip: equipementResume(),
        };
      }
      function equipementResume() {
        const v = function (id) {
          const e = document.getElementById(id);
          return e ? String(e.value !== undefined ? e.value : e.textContent).trim() : "";
        };
        const nom = function (p) {
          const s = document.getElementById(p + "-select");
          return v(p + "-nom-perso") || (s && s.value ? s.options[s.selectedIndex].text : "");
        };
        const arme = (p) => ({ nom: nom(p), trait: v(p + "-trait"), portee: v(p + "-portee"), degats: v(p + "-degats"), atout: v(p + "-aptitude") });
        return {
          principale: arme("arme-principale"),
          secondaire: arme("arme-secondaire"),
          armure: { nom: nom("armure"), seuils: v("armure-seuils"), score: v("armure-score"), atout: v("armure-atout") },
        };
      }
      // Carte ouverte par « Rejoindre » : elle reçoit le résumé directement (postMessage),
      // sans dépendre du stockage du navigateur, et se met à jour à chaque modification.
      let fenetreCarte = null;
      function cibleMessage() {
        return location.origin === "null" ? "*" : location.origin;
      }
      // Canal entre onglets du même navigateur : la carte (MJ) y reçoit le résumé,
      // et y envoie les cases cochées sur la carte (sens carte -> fiche).
      let canalCartes = null;
      try {
        canalCartes = new BroadcastChannel("dh-fiche-sync");
        canalCartes.onmessage = function (e) {
          if (e.data && e.data.t === "dh-cases") appliquerCasesCarte(e.data);
        };
      } catch (e) {}
      function nomDeLaFiche() {
        const el = document.querySelector('.header-block input[type="text"]');
        return (el && el.value.trim()) || "";
      }
      // Met une piste à n cases cochées en ne touchant que ce qui change
      function ajusterPiste(boites, n) {
        n = Math.max(0, Math.min(boites.length, n));
        let cur = boites.filter(function (b) {
          return b.classList.contains("filled");
        }).length;
        if (cur === n) return false;
        if (cur < n) {
          for (let i = 0; i < boites.length && cur < n; i++) {
            if (!boites[i].classList.contains("filled")) {
              boites[i].classList.add("filled");
              cur++;
            }
          }
        } else {
          for (let i = boites.length - 1; i >= 0 && cur > n; i--) {
            if (boites[i].classList.contains("filled")) {
              boites[i].classList.remove("filled");
              cur--;
            }
          }
        }
        return true;
      }
      function appliquerCasesCarte(m) {
        const nom = nomDeLaFiche();
        if (m.nom && nom && m.nom !== nom) return; // cases d'un autre personnage
        const actives = function (sel) {
          return Array.from(document.querySelectorAll(sel)).filter(function (b) {
            return !b.classList.contains("dotted");
          });
        };
        let change = false;
        if (Number.isFinite(+m.blessure))
          change = ajusterPiste(actives("#blessure-boxes .box"), +m.blessure) || change;
        if (Number.isFinite(+m.stress))
          change = ajusterPiste(actives("#stress-boxes .box"), +m.stress) || change;
        if (Number.isFinite(+m.armure))
          change =
            ajusterPiste(
              Array.from(
                document.querySelectorAll(".shield-grid-mini .shield-toggle"),
              ),
              +m.armure,
            ) || change;
        if (m.espoir != null && Number.isFinite(+m.espoir)) {
          const l = Array.from(document.querySelectorAll(".espoir-toggle")).filter((e) => e.dataset.burned !== "true");
          l.forEach(function (e, i) {
            const f = String(i < +m.espoir);
            if ((e.dataset.filled === "true") !== (f === "true")) { e.dataset.filled = f; renderEspoir(e); change = true; }
          });
        }
        if (!change) return;
        // Résumé à jour pour la carte, sans le lui renvoyer (évite un aller-retour)
        DH.stockage.ecrireJSON(LS_CLE_RESUME, resumeFiche(), true);
        planifierSauvegardeAuto();
      }
      function envoyerResumeCarte() {
        try {
          if (canalCartes)
            canalCartes.postMessage({ t: "dh-resume", resume: resumeFiche() });
        } catch (e) {}
        if (!fenetreCarte || fenetreCarte.closed) return;
        try {
          fenetreCarte.postMessage(
            { t: "dh-resume", resume: resumeFiche() },
            cibleMessage(),
          );
        } catch (e) {}
      }
      window.addEventListener("message", function (e) {
        if (
          e.source === fenetreCarte &&
          e.origin === location.origin &&
          e.data &&
          e.data.t === "dh-pret"
        )
          envoyerResumeCarte();
        else if (
          e.source === fenetreCarte &&
          e.origin === location.origin &&
          e.data &&
          e.data.t === "dh-cases"
        )
          appliquerCasesCarte(e.data);
      });
      function ouvrirModalRejoindre() {
        document.getElementById("rejoindre-erreur").textContent = "";
        document
          .getElementById("modal-rejoindre-overlay")
          .classList.add("active");
        document.getElementById("rejoindre-lien").focus();
      }
      function fermerModalRejoindre() {
        document
          .getElementById("modal-rejoindre-overlay")
          .classList.remove("active");
      }
      function rejoindreSession() {
        const brut = document.getElementById("rejoindre-lien").value.trim();
        const err = document.getElementById("rejoindre-erreur");
        err.textContent = "";
        let code = "",
          essai = false;
        try {
          const u = new URL(brut);
          code = u.searchParams.get("session") || "";
          essai = u.searchParams.get("essai") === "local";
        } catch (e) {
          code = brut;
        }
        code = code.toUpperCase().replace(/[^A-Z0-9]/g, "");
        if (code.length < 4) {
          err.textContent = "Lien ou code de session invalide.";
          return;
        }
        const url = new URL("carte_interactive.html", location.href);
        url.searchParams.set("session", code);
        if (essai) url.searchParams.set("essai", "local");
        ecrireResumeFiche();
        fenetreCarte = window.open(url.toString(), "_blank");
        if (!fenetreCarte) {
          err.textContent =
            "Le navigateur a bloqué l'ouverture de l'onglet : autorisez les fenêtres pour ce site.";
          return;
        }
        fermerModalRejoindre();
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermerModalRejoindre();
      });
      function ecrireResumeFiche() {
        DH.stockage.ecrireJSON(LS_CLE_RESUME, resumeFiche(), true);
        envoyerResumeCarte();
      }
      function collecterFiche() {
        const champs = [];
        listerChamps().forEach(function (el) {
          champs.push(el.type === "checkbox" ? (el.checked ? 1 : 0) : el.value);
        });
        const editables = [];
        document
          .querySelectorAll('[contenteditable="true"]')
          .forEach(function (el) {
            editables.push(el.innerHTML);
          });
        const classes = { box: [], round: [], shield: [], espoir: [], or: [] };
        document.querySelectorAll(".box").forEach(function (el) {
          classes.box.push(el.className);
        });
        document.querySelectorAll(".round-check").forEach(function (el) {
          classes.round.push(el.className);
        });
        document.querySelectorAll(".shield-toggle").forEach(function (el) {
          classes.shield.push(el.className);
        });
        document.querySelectorAll(".espoir-toggle").forEach(function (el) {
          classes.espoir.push({
            f: el.dataset.filled === "true",
            b: el.dataset.burned === "true",
          });
        });
        document.querySelectorAll(".or-toggle").forEach(function (el) {
          classes.or.push(el.textContent);
        });
        const armes = {};
        ["principale", "secondaire", "inv1", "inv2"].forEach(function (slot) {
          const sel = document.getElementById("arme-" + slot + "-select");
          armes[slot] = sel ? sel.value : "";
        });
        const nomsPerso = {};
        ["principale", "secondaire", "inv1", "inv2"].forEach(function (slot) {
          const inp = document.getElementById("arme-" + slot + "-nom-perso");
          nomsPerso[slot] = inp ? inp.value : "";
        });
        const nomArmurePerso = document.getElementById("armure-nom-perso");
        nomsPerso.armure = nomArmurePerso ? nomArmurePerso.value : "";
        return {
          version: 1,
          date: new Date().toISOString(),
          champs: champs,
          editables: editables,
          classes: classes,
          etat: {
            niveauMaitrise: niveauMaitrise,
            niveauMaitriseCompagnon: niveauMaitriseCompagnon,
            compagnonDeFaces: compagnonDeFaces,
            compagnonTypeDegats: compagnonTypeDegats,
            cartesConnues: cartesConnues,
            cartesActives: cartesActives,
            cartesPerso: cartesPerso,
            capacitesClasseHTML: document.getElementById(
              "class-abilities-textarea",
            ).innerHTML,
            modeRepos: modeRepos,
            armure: document.getElementById("armure-select").value,
            armes: armes,
            nomsPerso: nomsPerso,
            multiclasseActif: multiclasseActif,
            multiclasseDomaine: multiclasseDomaine,
            compBonus: competenceBonusEtats,
            stressCompagnon: document.querySelectorAll(
              "#compagnon-stress-boxes .box",
            ).length,
            invExtra:
              document.getElementById("inv-extra-lines").children.length,
            expExtra: document.getElementById("rodeur-exp-extra-lines").children
              .length,
            ascendancesMixtes: ASCENDANCES_MIXTES,
            questionsPerso: questionsPerso,
            artisteMartiale: artisteMartialeEtat,
            transformation: transformationChoisie,
            compteur: {
              nom: document.getElementById("compteur-nom").value,
              val: compteurPerso,
            },
            monnaie: collecterMonnaie(),
            notesSession: NotesSession.collecter(),
            resume: resumeFiche(),
          },
        };
      }
      function sauvegarderFiche() {
        const data = collecterFiche();
        const nomInput = document.querySelector(
          '.header-block input[type="text"]',
        );
        const nomPerso = (nomInput && nomInput.value.trim()) || "personnage";
        telechargerJSON(data, "fiche-" + slugFichier(nomPerso) + ".json");
      }
      function chargerFicheFichier(input) {
        lireJSONFichier(input, function (data) {
          if (!data || data.version !== 1 || !Array.isArray(data.champs)) {
            DH.alerte("Ce fichier n'est pas une sauvegarde de fiche valide.");
            return;
          }
          restaurerFiche(data);
          DH.toast("Fiche chargée.");
        });
      }
      function restaurerFiche(data) {
        const et = data.etat || {};

        // 0. notes de session (hors liste des champs)
        NotesSession.appliquer(et.notesSession);

        // 0b. compteur personnalisable (hors liste des champs)
        const cpt = et.compteur || {};
        document.getElementById("compteur-nom").value =
          typeof cpt.nom === "string" ? cpt.nom : "";
        definirCompteur(Number.isFinite(cpt.val) ? cpt.val : 0);
        restaurerMonnaie(et.monnaie);

        // 1. ascendances mixtes (avant tout, pour reconstruire le menu déroulant)
        ASCENDANCES_MIXTES = [];
        (et.ascendancesMixtes || []).forEach(function (m) {
          if (verifierMixte(m).ok) ASCENDANCES_MIXTES.push(m);
        });
        reconstruireOptgroupAscendantes();

        // 2. remise à zéro des lignes/boxes dynamiques pour réaligner les index
        document.getElementById("inv-extra-lines").innerHTML = "";
        for (let i = 0; i < (et.invExtra || 0); i++) ajouterLigneInventaire();
        document.getElementById("rodeur-exp-extra-lines").innerHTML = "";
        for (let i = 0; i < (et.expExtra || 0); i++)
          ajouterLigneExperienceCompagnon();
        genererCasesBlessure(6);
        const stressC = document.getElementById("compagnon-stress-boxes");
        while (stressC.querySelectorAll(".box").length > 6)
          stressC.lastElementChild.remove();
        while (
          stressC.querySelectorAll(".box").length < (et.stressCompagnon || 6)
        )
          ajouterCaseStressCompagnon();

        // 3. champs (dans l'ordre du DOM). Pré-passage : reconstruire les options
        //    de sous-classe pour que la valeur sauvegardée puisse s'appliquer.
        const els = listerChamps();
        const idxClasse = els.findIndex(function (el) {
          return el.id === "classe-select";
        });
        if (
          idxClasse >= 0 &&
          data.champs[idxClasse] !== "" &&
          CLASSES[data.champs[idxClasse]]
        ) {
          const sousSel = document.getElementById("sousclasse-select");
          sousSel.innerHTML = "";
          const optVide = document.createElement("option");
          optVide.value = "";
          optVide.textContent = "- choisir -";
          sousSel.appendChild(optVide);
          CLASSES[data.champs[idxClasse]].sous_classes.forEach(
            function (sc, i) {
              const opt = document.createElement("option");
              opt.value = i;
              opt.textContent = sc.nom;
              sousSel.appendChild(opt);
            },
          );
        }
        els.forEach(function (el, i) {
          if (i >= data.champs.length) return;
          const v = data.champs[i];
          if (el.type === "checkbox") el.checked = !!v;
          else el.value = v;
        });
        document
          .querySelectorAll('[contenteditable="true"]')
          .forEach(function (el, i) {
            if (i < (data.editables || []).length)
              el.innerHTML = data.editables[i];
          });

        // 4. états visuels (cases, coches, espoir, or)
        const cl = data.classes || {};
        const boxEls = document.querySelectorAll(".box");
        (cl.box || []).forEach(function (c, i) {
          if (boxEls[i]) boxEls[i].className = c;
        });
        const roundEls = document.querySelectorAll(".round-check");
        (cl.round || []).forEach(function (c, i) {
          if (roundEls[i]) roundEls[i].className = c;
        });
        const shieldEls = document.querySelectorAll(".shield-toggle");
        (cl.shield || []).forEach(function (c, i) {
          if (shieldEls[i]) shieldEls[i].className = c;
        });
        const espoirEls = document.querySelectorAll(".espoir-toggle");
        (cl.espoir || []).forEach(function (e, i) {
          if (!espoirEls[i]) return;
          espoirEls[i].dataset.filled = e.f ? "true" : "false";
          espoirEls[i].dataset.burned = e.b ? "true" : "false";
          renderEspoir(espoirEls[i]);
        });
        const orEls = document.querySelectorAll(".or-toggle");
        (cl.or || []).forEach(function (t, i) {
          if (orEls[i]) orEls[i].textContent = t;
        });

        // 5. variables globales
        if (et.compBonus) {
          Object.keys(competenceBonusEtats).forEach(function (k) {
            if (k in et.compBonus) competenceBonusEtats[k] = et.compBonus[k];
          });
        }
        niveauMaitrise = Math.min(6, Math.max(1, et.niveauMaitrise || 1));
        appliquerEtatArtisteMartiale(et.artisteMartiale);
        appliquerEtatTransformation(et.transformation);
        niveauMaitriseCompagnon = Math.min(
          6,
          Math.max(1, et.niveauMaitriseCompagnon || 1),
        );
        compagnonDeFaces =
          [6, 8, 10, 12].indexOf(et.compagnonDeFaces) >= 0
            ? et.compagnonDeFaces
            : 6;
        compagnonTypeDegats = et.compagnonTypeDegats === "mag" ? "mag" : "phy";
        cartesPerso = Array.isArray(et.cartesPerso) ? et.cartesPerso : [];
        cartesConnues = et.cartesConnues || [];
        cartesActives = et.cartesActives || [];
        armureActive =
          et.armure === VALEUR_PERSO
            ? construireArmurePerso()
            : et.armure !== "" && ARMURES[et.armure]
              ? ARMURES[et.armure]
              : null;
        armesActivesParSlot = {};
        const nomsPersoSauves = et.nomsPerso || {};
        ["principale", "secondaire", "inv1", "inv2"].forEach(function (slot) {
          const v = (et.armes || {})[slot];
          const estPerso = v === VALEUR_PERSO;
          armesActivesParSlot[slot] = estPerso
            ? { custom: true }
            : v !== "" && v != null && getArmesData(slot)[v]
              ? getArmesData(slot)[v]
              : null;
          const inp = document.getElementById("arme-" + slot + "-nom-perso");
          if (inp) inp.value = estPerso ? nomsPersoSauves[slot] || "" : "";
          afficherNomPerso(slot, estPerso);
          majLibelleArmePerso(slot);
        });
        const nomArmureInp = document.getElementById("armure-nom-perso");
        if (nomArmureInp)
          nomArmureInp.value =
            et.armure === VALEUR_PERSO ? nomsPersoSauves.armure || "" : "";
        const nomArmureRow = document.getElementById("armure-nom-perso-row");
        if (nomArmureRow)
          nomArmureRow.classList.toggle("visible", et.armure === VALEUR_PERSO);
        majLibelleArmurePerso();

        // multiclasse
        if (multiclasseActif !== !!et.multiclasseActif)
          mettreAJourEtatMulticlasse(!!et.multiclasseActif);
        if (multiclasseActif) {
          const sousVal = document.getElementById(
            "seconde-sousclasse-select",
          ).value;
          const scSel = document.getElementById("seconde-classe-select");
          secondeClasseIdx = scSel.value;
          onSecondeClasseChange();
          document.getElementById("seconde-sousclasse-select").value = sousVal;
          multiclasseDomaine = (et.multiclasseDomaine === "Peur" ? "Effroi" : et.multiclasseDomaine) || null; // ancien nom du domaine
          renderDomaineMulticlasseTooltip();
          verifierAlerteMulticlasse();
        }

        // 6. rendus finaux
        const reposToggle = document.getElementById("mode-repos-toggle");
        reposToggle.checked = !!et.modeRepos;
        toggleModeRepos();
        renderMaitriseCompagnon();
        document
          .querySelectorAll("#compagnon-die-select-row .die-select-option")
          .forEach(function (el) {
            el.classList.toggle(
              "selected",
              parseInt(el.dataset.faces, 10) === compagnonDeFaces,
            );
          });
        document
          .querySelectorAll("#compagnon-type-select-row .die-select-option")
          .forEach(function (el) {
            el.classList.toggle(
              "selected",
              el.dataset.type === compagnonTypeDegats,
            );
          });
        updateDegatsCompagnon();
        recalculerVerrousMulticlasse();
        rendreCartes();
        ["ascendance", "communaute", "classe", "sousclasse"].forEach(
          updateTooltip,
        );
        // Icônes de domaine de la classe principale : onClasseChange() n'est
        // pas rappelé à la restauration, il faut donc les réafficher ici.
        const idxClasseRestauree =
          document.getElementById("classe-select").value;
        const classeRestauree =
          idxClasseRestauree !== "" ? CLASSES[idxClasseRestauree] : null;
        setDomainIcon(1, classeRestauree ? classeRestauree.domaines[0] : null);
        setDomainIcon(2, classeRestauree ? classeRestauree.domaines[1] : null);
        refreshCapacitesClasse();
        // refreshCapacitesClasse() régénère le bloc à partir des données de base
        // de la classe : on réapplique ici le texte personnalisé sauvegardé.
        // (Anciennes sauvegardes : on le retrouve dans la liste "editables".)
        const blocCapacites = document.getElementById(
          "class-abilities-textarea",
        );
        let capacitesSauvees = et.capacitesClasseHTML;
        if (typeof capacitesSauvees !== "string") {
          const idxBloc = Array.from(
            document.querySelectorAll('[contenteditable="true"]'),
          ).indexOf(blocCapacites);
          if (idxBloc >= 0 && idxBloc < (data.editables || []).length)
            capacitesSauvees = data.editables[idxBloc];
        }
        if (blocCapacites && typeof capacitesSauvees === "string")
          blocCapacites.innerHTML = capacitesSauvees;
        updateFormeSauvageVisibility();
        updateArtisteMartialeVisibility();
        updateCompagnonRodeurVisibility();
        appliquerQuestionsPerso(et.questionsPerso);
        majObjetsClasse();
        const fsSel = document.getElementById("forme-sauvage-select");
        if (fsSel && fsSel.value !== "") onFormeSauvageChange();
        rafraichirTousCombobox();
        planifierSauvegardeAuto();
      }
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") fermerAssistantMixte();
      });

      // ============================================================
      // SAUVEGARDE AUTOMATIQUE LOCALE (persistance entre pages/onglets)
      // ============================================================
      // L'emplacement de sauvegarde dépend du personnage ouvert : voir personnages.js
      let autoSaveFicheTimer = null;
      function sauvegardeImmediate() {
        clearTimeout(autoSaveFicheTimer);
        let texte = null;
        try {
          texte = JSON.stringify(collecterFiche());
        } catch (e) {
          console.warn("Sauvegarde automatique impossible :", e);
          return false;
        }
        // Si l'écriture échoue (espace plein, stockage bloqué), commun.js
        // prévient l'utilisateur par un message discret.
        DH.stockage.ecrire(Personnages.cleActive(), texte);
        ecrireResumeFiche();
        Personnages.apresSauvegarde(texte);
        return true;
      }
      function planifierSauvegardeAuto() {
        clearTimeout(autoSaveFicheTimer);
        autoSaveFicheTimer = setTimeout(sauvegardeImmediate, 400);
      }
      function restaurerSauvegardeAuto() {
        const brut = DH.stockage.lire(Personnages.cleActive());
        if (!brut) return;
        try {
          const data = JSON.parse(brut);
          if (data && data.version === 1 && Array.isArray(data.champs))
            restaurerFiche(data);
        } catch (e) {
          /* sauvegarde corrompue : on ignore */
        }
      }
      async function viderSauvegardeAuto() {
        if (
          !(await DH.confirmer(
            "Vider la fiche de « " +
              Personnages.nomActif() +
              " » et repartir d'une fiche vierge ? (Vos autres personnages ne sont pas touchés.)",
            { titre: "Vider la fiche", oui: "vider", danger: true },
          ))
        )
          return;
        clearTimeout(autoSaveFicheTimer);
        DH.stockage.supprimer(Personnages.cleActive());
        DH.recharger();
      }
      // Sauvegarde de campagne : on écrit d'abord les modifications en attente
      DH.avantSauvegardeCampagne.push(sauvegardeImmediate);
      document.addEventListener("input", planifierSauvegardeAuto);
      document.addEventListener("change", planifierSauvegardeAuto);
      document.addEventListener("click", planifierSauvegardeAuto);
      // Clic droit sur une case de blessure / stress (activer une case en plus) : à enregistrer aussi
      document.addEventListener("contextmenu", planifierSauvegardeAuto);

      // ============================================================
      // EFFET D'OUVERTURE : scintillement d'étoiles (une fois au chargement)
      // ============================================================
      function lancerEffetOuverture() {
        const conteneur = document.getElementById("effet-ouverture");
        if (!conteneur) return;
        if (
          window.matchMedia &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        )
          return;

        const total = 30;
        for (let i = 0; i < total; i++) {
          const etoile = document.createElement("span");
          etoile.className = "particule-etoile";
          const taille = 2 + Math.random() * 3;
          etoile.style.width = taille + "px";
          etoile.style.height = taille + "px";
          etoile.style.top = Math.random() * 100 + "%";
          etoile.style.left = Math.random() * 100 + "%";
          etoile.style.animationDelay = Math.random() * 0.7 + "s";
          conteneur.appendChild(etoile);
        }
        setTimeout(function () {
          conteneur.innerHTML = "";
        }, 2600);
      }

      chargerDonnees();
      NotesSession.init();
      Personnages.init();
      restaurerSauvegardeAuto();
      Personnages.baseline();
      ecrireResumeFiche();
      lancerEffetOuverture();
