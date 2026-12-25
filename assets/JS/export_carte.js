// « Exporter en carte » : carte de personnage 63 × 88 mm, recto/verso à plier. Autonome : lit la fiche affichée.
(function () {
  "use strict";
  var W = 744, H = 1039, $ = function (id) { return document.getElementById(id); };
  var img = null, pos = { x: 0, y: 0, z: 1 }, dos = null, recto, verso, artH = 450;
  function val(id) { var e = $(id); return e ? String(e.value !== undefined ? e.value : e.textContent).trim() : ""; }
  function choix(id) { var s = $(id); return s && s.value !== "" && s.selectedOptions[0] ? s.selectedOptions[0].textContent.replace(/[✔⏳]/g, "").trim() : ""; }
  function nomPerso() { var e = document.querySelector('.header-block input[type="text"]'); return (e && e.value.trim()) || "Sans nom"; }
  function couleur(n, d) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; }
  function arme(p) {
    var nom = val(p + "-nom-perso") || (val(p + "-select") ? choix(p + "-select") : "");
    return { nom: nom, infos: [val(p + "-trait"), val(p + "-portee"), val(p + "-degats")].filter(Boolean).join(" · "), atout: val(p + "-aptitude") };
  }
  function donnees() {
    var c = val("classe-select"), classe = c !== "" && typeof CLASSES !== "undefined" ? CLASSES[c] : null;
    var armure = { nom: val("armure-nom-perso") || (val("armure-select") ? choix("armure-select") : ""), infos: val("armure-score") ? "Score " + val("armure-score") : "", atout: val("armure-atout") };
    return {
      nom: nomPerso(), classe: choix("classe-select"), sousClasse: choix("sousclasse-select"),
      origine: [choix("ascendance-select"), choix("communaute-select")].filter(Boolean).join(" · "),
      niveau: val("niveau-input"), esquive: val("esquive-input"), seuils: (val("seuil-mineurs") || "-") + " / " + (val("seuil-majeurs") || "-"),
      domaines: classe ? classe.domaines.join(" et ") : "",
      xp: Array.from(document.querySelectorAll("#tab-aptitude .exp-line")).map(function (l) {
        var i = l.querySelectorAll("input"); return i[0].value.trim() ? (i[0].value.trim() + " " + i[1].value.trim()).trim() : "";
      }).filter(Boolean),
      equip: [["Arme principale", arme("arme-principale")], ["Arme secondaire", arme("arme-secondaire")], ["Armure", armure]].filter(function (e) { return e[1].nom; })
    };
  }

  // Découpe un texte en lignes selon la largeur disponible
  function lignes(g, texte, larg) {
    var out = [], l = "";
    texte.split(/\s+/).forEach(function (m) {
      var essai = l ? l + " " + m : m;
      if (l && g.measureText(essai).width > larg) { out.push(l); l = m; } else l = essai;
    });
    if (l) out.push(l);
    return out;
  }
  function contenu(g, d, k) {
    var police = getComputedStyle(document.body).fontFamily, encre = couleur("--ink", "#eee"), accent = couleur("--accent", "#d4a853"), L = [], h = 0;
    function t(texte, taille, o) {
      if (!texte) return;
      o = o || {};
      var f = (o.gras ? "bold " : "") + Math.round(taille * k) + "px " + police;
      g.font = f;
      lignes(g, texte, W - 70).forEach(function (l) {
        L.push({ t: l, f: f, y: h + taille * k, c: o.c || encre, centre: !o.gauche });
        h += taille * k * 1.22;
      });
    }
    t(d.nom, 50, { gras: true });
    t(d.origine, 27);
    t([d.sousClasse, "Niveau " + d.niveau].filter(Boolean).join(" · "), 25);
    h += 6;
    t("Esquive " + (d.esquive || "-") + "     Seuils " + d.seuils + "     Compétence " + (typeof niveauMaitrise !== "undefined" ? niveauMaitrise : "-"), 27, { gras: true, c: accent });
    t(d.domaines && "Domaines : " + d.domaines, 24);
    if (d.xp.length) { h += 6; t("Expériences", 25, { gras: true, c: accent }); t(d.xp.join("  ·  "), 23); }
    d.equip.forEach(function (e) {
      h += 8;
      t(e[0] + " : " + e[1].nom, 24, { gras: true, gauche: true, c: accent });
      t(e[1].infos, 22, { gauche: true });
      t(e[1].atout, 21, { gauche: true });
    });
    return { L: L, h: h };
  }

  function dessinerRecto() {
    var g = recto.getContext("2d"), d = donnees(), k = 1, c;
    var fond = couleur("--charcoal", "#14162b"), or = couleur("--accent", "#d4a853");
    g.setTransform(2, 0, 0, 2, 0, 0);
    // Réduit le texte tant qu'il ne tient pas sous une illustration d'au moins 27 % de la carte
    do { c = contenu(g, d, k); k -= 0.04; } while (c.h > H - 280 - 80 && k > 0.66);
    artH = Math.max(280, Math.min(500, H - c.h - 80));
    g.fillStyle = fond; g.fillRect(0, 0, W, H);
    if (img) {
      var e = Math.max(W / img.width, 500 / img.height) * pos.z;
      g.save(); g.beginPath(); g.rect(0, 0, W, artH); g.clip();
      g.drawImage(img, (W - img.width * e) / 2 + pos.x, (artH - img.height * e) / 2 + pos.y, img.width * e, img.height * e);
      g.restore();
    } else { g.fillStyle = or; g.textAlign = "center"; g.font = "28px sans-serif"; g.fillText("Importez une image", W / 2, artH / 2); }
    // Traits
    [["AGI", "agilite", "#79c98a"], ["FOR", "force", "#d9776b"], ["FIN", "finesse", "#7ab8cc"], ["INS", "instinct", "#e08a66"], ["PRE", "presence", "#ecd85a"], ["SAV", "savoir", "#a878d0"]].forEach(function (a, i) {
      var y = 20 + i * 43, v = parseInt(val("attr-mod-" + a[1]), 10) || 0;
      g.fillStyle = a[2]; g.beginPath(); g.roundRect(14, y, 118, 38, 19); g.fill();
      g.fillStyle = "#111"; g.textAlign = "left"; g.font = "bold 20px sans-serif"; g.fillText(a[0], 26, y + 26);
      g.font = "bold 27px sans-serif"; g.fillText((v > 0 ? "+" : "") + v, 86, y + 29);
    });
    // Bandeau doré et classe
    g.fillStyle = or; g.fillRect(0, artH - 5, W, 10);
    g.beginPath(); g.moveTo(190, artH); g.lineTo(220, artH - 30); g.lineTo(W - 220, artH - 30); g.lineTo(W - 190, artH); g.lineTo(W - 220, artH + 30); g.lineTo(220, artH + 30); g.fill();
    g.fillStyle = "#0b0b10"; g.beginPath(); g.roundRect(225, artH - 22, W - 450, 44, 10); g.fill();
    g.fillStyle = "#fff"; g.textAlign = "center"; g.font = "bold 28px sans-serif"; g.fillText(d.classe || "Classe", W / 2, artH + 10, W - 460);
    g.save(); g.beginPath(); g.rect(0, artH + 32, W, H - artH - 56); g.clip();
    c.L.forEach(function (l) { g.font = l.f; g.fillStyle = l.c; g.textAlign = l.centre ? "center" : "left"; g.fillText(l.t, l.centre ? W / 2 : 35, artH + 40 + l.y); });
    g.restore();
    g.strokeStyle = or; g.lineWidth = 6; g.strokeRect(10, 10, W - 20, H - 20);
    $("ec-alerte").textContent = c.h > H - artH - 62 ? "Texte trop long : le bas est coupé. Raccourcissez un atout ou une expérience." : "";
  }
  function dessinerVerso() {
    var g = verso.getContext("2d");
    g.setTransform(2, 0, 0, 2, 0, 0); g.fillStyle = "#14162b"; g.fillRect(0, 0, W, H);
    if (dos && dos.naturalWidth) g.drawImage(dos, 0, 0, W, H);
  }

  // PDF A4 minimal : deux images JPEG à la taille exacte, traits de coupe et de pliure
  function exporterPDF() {
    if (!dos || !dos.naturalWidth) return DH.alerte("Le verso est introuvable : vérifiez assets/Image/CardBackground.png.");
    var jpg;
    try { jpg = [recto, verso].map(function (c) { return atob(c.toDataURL("image/jpeg", 0.93).split(",")[1]); }); }
    catch (e) { return DH.alerte("Export impossible en ouvrant le fichier en local : utilisez le site publié."); }
    var u = 72 / 25.4, lw = 63 * u, lh = 88 * u, x = 42 * u, y = (297 - 40 - 88) * u, m = x + lw, n = function (v) { return v.toFixed(2); };
    var trait = function (a, b, c, d) { return n(a) + " " + n(b) + " m " + n(c) + " " + n(d) + " l S\n"; };
    var s = "q " + n(lw) + " 0 0 " + n(lh) + " " + n(x) + " " + n(y) + " cm /V Do Q\nq " + n(lw) + " 0 0 " + n(lh) + " " + n(m) + " " + n(y) + " cm /R Do Q\n0.3 w\n";
    [x, x + 2 * lw].forEach(function (a) { s += trait(a, y - 22, a, y - 4) + trait(a, y + lh + 4, a, y + lh + 22); });
    [y, y + lh].forEach(function (b) { s += trait(x - 22, b, x - 4, b) + trait(x + 2 * lw + 4, b, x + 2 * lw + 22, b); });
    s += "[4 3] 0 d\n" + trait(m, y - 40, m, y - 3) + trait(m, y + lh + 3, m, y + lh + 40);
    s += "BT /F 9 Tf " + n(x) + " " + n(y - 60) + " Td (Imprimer en taille reelle, 100 %. Decouper le rectangle, puis plier sur le pointille.) Tj ET\n";
    var image = function (b) { return "<</Type/XObject/Subtype/Image/Width " + 2 * W + "/Height " + 2 * H + "/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length " + b.length + ">>\nstream\n" + b + "\nendstream"; };
    var obj = ["<</Type/Catalog/Pages 2 0 R/ViewerPreferences<</PrintScaling/None>>>>", "<</Type/Pages/Kids[3 0 R]/Count 1>>",
      "<</Type/Page/Parent 2 0 R/MediaBox[0 0 595.28 841.89]/Contents 4 0 R/Resources<</XObject<</R 5 0 R/V 6 0 R>>/Font<</F<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>>>>>>>",
      "<</Length " + s.length + ">>\nstream\n" + s + "endstream", image(jpg[0]), image(jpg[1])];
    var pdf = "%PDF-1.4\n", off = [];
    obj.forEach(function (o, i) { off.push(pdf.length); pdf += (i + 1) + " 0 obj\n" + o + "\nendobj\n"; });
    var xref = pdf.length;
    pdf += "xref\n0 7\n0000000000 65535 f \n" + off.map(function (o) { return String(o).padStart(10, "0") + " 00000 n \n"; }).join("") + "trailer\n<</Size 7/Root 1 0 R>>\nstartxref\n" + xref + "\n%%EOF";
    var a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([Uint8Array.from(pdf, function (ch) { return ch.charCodeAt(0) & 255; })], { type: "application/pdf" }));
    a.download = "carte-" + DH.slug(nomPerso(), "personnage") + ".pdf"; a.click();
  }

  // Image et position, mémorisées par personnage
  function cle() { return "dh_carte_perso:" + nomPerso(); }
  function memoriser() { if (img) try { localStorage.setItem(cle(), JSON.stringify({ src: img.src, pos: pos })); } catch (e) {} }
  function charger(src) { var i = new Image(); i.onload = function () { img = i; dessinerRecto(); memoriser(); }; i.src = src; }

  function fenetre() {
    var f = $("ec-fond");
    if (f) return f;
    f = document.createElement("div"); f.id = "ec-fond"; f.className = "modal-overlay";
    f.innerHTML = '<div class="modal-box" style="max-width:700px;max-height:94vh;overflow:auto"><button type="button" class="modal-close-btn" id="ec-x">×</button><div class="modal-title">Carte de personnage</div>' +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><canvas id="ec-recto" width="1488" height="2078" style="width:300px;max-width:100%;cursor:grab;touch-action:none"></canvas><canvas id="ec-verso" width="1488" height="2078" style="width:300px;max-width:100%"></canvas></div>' +
      '<p style="text-align:center">Glissez l’image pour la placer.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;align-items:center"><input type="file" id="ec-fichier" accept="image/*"><label>Zoom <input type="range" id="ec-zoom" min="0.5" max="4" step="0.02" value="1"></label><button type="button" class="carte-btn" id="ec-pdf">exporter en PDF</button></div><p id="ec-alerte" style="color:#ff6b6b;text-align:center"></p></div>';
    document.body.appendChild(f);
    recto = $("ec-recto"); verso = $("ec-verso");
    $("ec-x").onclick = function () { f.classList.remove("active"); };
    $("ec-pdf").onclick = exporterPDF;
    $("ec-zoom").oninput = function () { pos.z = +this.value; dessinerRecto(); memoriser(); };
    $("ec-fichier").onchange = function () {
      var fichier = this.files[0]; if (!fichier) return;
      var url = URL.createObjectURL(fichier), i = new Image();
      i.onload = function () {
        var e = Math.min(1, 1600 / Math.max(i.width, i.height)), c = document.createElement("canvas");
        c.width = i.width * e; c.height = i.height * e; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height);
        pos = { x: 0, y: 0, z: 1 }; $("ec-zoom").value = 1; URL.revokeObjectURL(url); charger(c.toDataURL("image/webp", 0.9));
      };
      i.src = url;
    };
    var depart = null;
    recto.onpointerdown = function (e) { depart = [e.clientX, e.clientY]; recto.setPointerCapture(e.pointerId); };
    recto.onpointermove = function (e) {
      if (!depart) return;
      var r = W / recto.clientWidth;
      pos.x += (e.clientX - depart[0]) * r; pos.y += (e.clientY - depart[1]) * r; depart = [e.clientX, e.clientY]; dessinerRecto();
    };
    recto.onpointerup = recto.onpointercancel = function () { depart = null; memoriser(); };
    dos = new Image(); dos.onload = dessinerVerso; dos.src = "assets/Image/CardBackground.png";
    return f;
  }
  function ouvrir() {
    if (typeof fermerModalExport === "function") fermerModalExport();
    fenetre().classList.add("active");
    img = null; pos = { x: 0, y: 0, z: 1 };
    try { var s = JSON.parse(localStorage.getItem(cle())); if (s) { pos = s.pos; charger(s.src); } } catch (e) {}
    $("ec-zoom").value = pos.z; dessinerRecto(); dessinerVerso();
  }

  var liste = document.querySelector("#modal-export-overlay .export-choix");
  if (liste) {
    var b = document.createElement("button"); b.type = "button"; b.className = "export-choix-btn"; b.textContent = "Exporter en carte"; b.onclick = ouvrir;
    liste.insertBefore(b, liste.children[2] || null);
  }
})();
