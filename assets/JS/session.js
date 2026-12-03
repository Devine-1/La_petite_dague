// ============================================================
// SESSION EN LIGNE : le MJ héberge, les joueurs sont invités (connexion directe WebRTC)
// - MJ : ouvre une session depuis la carte (bouton SESSION) et envoie le lien.
// - Joueur : ouvre le lien (carte_interactive.html?session=CODE), charge sa fiche, déplace son token.
// - Le navigateur du MJ fait autorité : les joueurs ne reçoivent que la carte, les tokens
//   non cachés et les fiches de personnage. Jamais les stat blocks de monstres ni les signaux.
// - Transport : PeerJS (signalisation publique gratuite, aucun serveur à toi), ou mode essai
//   local (&essai=local) entre deux onglets du même navigateur, sans réseau.
// Chargé APRÈS le script principal de la carte (utilise state, $, saveToStorage...).
// ============================================================
(function () {
  'use strict';
  var params = new URLSearchParams(location.search);
  var CODE_URL = (params.get('session') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  var LOCAL_URL = params.get('essai') === 'local';
  var JOUEUR = !!CODE_URL;
  var CH = 12000; // taille d'un morceau de message (caractères)
  var PEERJS_LOCAL = 'assets/JS/peerjs.min.js';
  var PEERJS_CDN = 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js';
  var LS_RESUME = 'daggerheart-fiche-resume-v1';

  function el(tag, cls, txt) { var n = document.createElement(tag); if (cls) n.className = cls; if (txt != null) n.textContent = txt; return n; }
  function alea(n, a) { var s = ''; for (var i = 0; i < n; i++) s += a[Math.floor(Math.random() * a.length)]; return s; }

  // ---------- envoi / réception par morceaux (avec contrôle du tampon) ----------
  var seq = 0;
  function envoyer(c, obj) {
    var s = JSON.stringify(obj), id = ++seq, n = Math.max(1, Math.ceil(s.length / CH));
    for (var i = 0; i < n; i++) c.file.push({ k: 'c', id: id, i: i, n: n, d: s.slice(i * CH, (i + 1) * CH) });
    pomper(c);
  }
  function pomper(c) {
    if (c.pompe) return;
    c.pompe = true;
    (function boucle() {
      var k = 0;
      while (c.file.length && k < 20 && c.tampon() < 1e6) { try { c.send(c.file.shift()); } catch (e) { c.file.length = 0; } k++; }
      if (c.file.length) setTimeout(boucle, 25); else c.pompe = false;
    })();
  }
  function recevoir(c, m) {
    if (!m || m.k !== 'c') return;
    var b = c.recu[m.id] || (c.recu[m.id] = { n: m.n, p: [], g: 0 });
    b.p[m.i] = m.d;
    if (++b.g === b.n) {
      delete c.recu[m.id];
      var o; try { o = JSON.parse(b.p.join('')); } catch (e) { return; }
      if (c.surMessage) c.surMessage(o);
    }
  }
  function nouveauCanal(send, close, tampon) {
    return { file: [], pompe: false, recu: {}, send: send, close: close, tampon: tampon || function () { return 0; }, surMessage: null, surFermeture: null };
  }

  // ---------- transports ----------
  function chargerPeer(cb) {
    if (window.Peer) return cb(true);
    function essai(src, suite) {
      var s = document.createElement('script'); s.src = src;
      s.onload = function () { cb(true); };
      s.onerror = function () { s.remove(); suite(); };
      document.head.appendChild(s);
    }
    essai(PEERJS_LOCAL, function () { essai(PEERJS_CDN, function () { cb(false); }); });
  }
  function canalPeer(conn) {
    var c = nouveauCanal(function (o) { conn.send(o); }, function () { conn.close(); }, function () { try { return conn.dataChannel.bufferedAmount; } catch (e) { return 0; } });
    conn.on('data', function (m) { recevoir(c, m); });
    conn.on('close', function () { if (c.surFermeture) c.surFermeture(); });
    conn.on('error', function () { if (c.surFermeture) c.surFermeture(); });
    return c;
  }
  // Hôte : appelle surCanal(canal) à chaque joueur ; surPret() quand la session est ouverte
  function ouvrirHote(code, local, surCanal, surPret, surErreur) {
    if (local) {
      var bc = new BroadcastChannel('dhloc-' + code), clients = {};
      bc.onmessage = function (e) {
        var m = e.data; if (m.to !== 'host') return;
        if (m.t === 'join') {
          var c = nouveauCanal(function (o) { bc.postMessage({ to: m.from, o: o }); }, function () { bc.postMessage({ to: m.from, t: 'bye' }); });
          clients[m.from] = c; bc.postMessage({ to: m.from, t: 'ok' }); surCanal(c);
        } else if (m.t === 'bye') { if (clients[m.from] && clients[m.from].surFermeture) clients[m.from].surFermeture(); delete clients[m.from]; }
        else if (clients[m.from]) recevoir(clients[m.from], m.o);
      };
      setTimeout(surPret, 0);
      return { fermer: function () { Object.keys(clients).forEach(function (k) { clients[k].close(); }); bc.close(); } };
    }
    var h = {};
    chargerPeer(function (ok) {
      if (!ok) return surErreur('Bibliothèque PeerJS introuvable (hors ligne ?). Placez peerjs.min.js dans assets/JS.');
      var peer = new Peer('dhcarte-' + code);
      peer.on('open', surPret);
      peer.on('connection', function (conn) { var c = canalPeer(conn); conn.on('open', function () { surCanal(c); }); });
      peer.on('error', function (e) { surErreur(e.type === 'unavailable-id' ? 'code déjà utilisé, réessayez' : 'erreur de connexion (' + e.type + ')'); });
      h.fermer = function () { peer.destroy(); };
    });
    return { fermer: function () { if (h.fermer) h.fermer(); } };
  }
  // Joueur : surCanal(canal) quand connecté
  function rejoindre(code, local, surCanal, surErreur) {
    if (local) {
      var id = alea(8, 'abcdefghijklmnop'), bc = new BroadcastChannel('dhloc-' + code), c = null;
      c = nouveauCanal(function (o) { bc.postMessage({ to: 'host', from: id, o: o }); }, function () { bc.postMessage({ to: 'host', from: id, t: 'bye' }); bc.close(); });
      bc.onmessage = function (e) {
        var m = e.data; if (m.to !== id) return;
        if (m.t === 'ok') surCanal(c);
        else if (m.t === 'bye') { if (c.surFermeture) c.surFermeture(); }
        else recevoir(c, m.o);
      };
      bc.postMessage({ to: 'host', from: id, t: 'join' });
      return;
    }
    chargerPeer(function (ok) {
      if (!ok) return surErreur('Bibliothèque PeerJS introuvable (hors ligne ?).');
      var peer = new Peer();
      peer.on('open', function () {
        var conn = peer.connect('dhcarte-' + code, { reliable: true, serialization: 'json' });
        conn.on('open', function () { surCanal(canalPeer(conn)); });
      });
      peer.on('error', function (e) { surErreur(e.type === 'peer-unavailable' ? 'Session introuvable : vérifiez le lien' : 'erreur de connexion (' + e.type + ')'); });
    });
  }

  // ---------- images (envoyées une seule fois par joueur) ----------
  var images = {};
  function cleImage(nom, data) { var k = nom + ':' + data.length + ':' + data.slice(-24); images[k] = data; return k; }

  // ============================================================
  // CÔTÉ MJ
  // ============================================================
  var hote = null, code = '', local = false, joueurs = {}, timerDiff = null, erreurSess = '', modalMJ;

  function etatPublic() {
    var toks = state.tokens.filter(function (t) { return !t.cache; }).map(function (t) {
      var o = { id: t.id, name: t.name, x: t.x, y: t.y, borderColor: t.borderColor, fillColor: t.fillColor, size: t.size };
      if (t.owner) o.owner = t.owner;
      if (t.image) o.img = cleImage('t' + t.id, t.image);
      if (t.dh && t.dh.kind === 'pj') o.dh = t.dh;
      return o;
    });
    var carte = { w: state.mapWidth, h: state.mapHeight, gridColor: state.gridColor, gridOpacity: state.gridOpacity, gridSize: state.gridSize, showGrid: state.showGrid };
    if (mapImage.src && mapImage.src.indexOf('data:') === 0) carte.key = cleImage('map', mapImage.src);
    return { t: 'etat', tokens: toks, carte: carte };
  }
  function diffuser() {
    if (!hote) return;
    var e = etatPublic();
    Object.keys(joueurs).forEach(function (pid) {
      var j = joueurs[pid]; if (!j.canal || !j.pret) return;
      var cles = e.tokens.map(function (t) { return t.img; }).concat(e.carte.key ? [e.carte.key] : []);
      cles.forEach(function (k) { if (k && !j.envoye[k]) { j.envoye[k] = 1; envoyer(j.canal, { t: 'img', key: k, data: images[k] }); } });
      envoyer(j.canal, e);
    });
  }
  function planifierDiffusion() { if (!hote) return; clearTimeout(timerDiff); timerDiff = setTimeout(diffuser, 150); }

  // Image du token choisie par le joueur (petite image carrée, déjà redimensionnée chez lui)
  function appliquerAvatar(pid, img) {
    if (typeof img !== 'string' || img.indexOf('data:image/') !== 0 || img.length > 250000) return;
    var j = joueurs[pid]; if (j) j.avatar = img;
    var t = state.tokens.find(function (x) { return x.owner === pid; });
    if (t) { t.image = img; renderTokens(); renderTokenList(); saveToStorage(); }
  }
  function appliquerFiche(pid, r) {
    if (!r || r.v !== 1) return;
    var j = joueurs[pid], dh = dhDepuisResume(r);
    var t = state.tokens.find(function (x) { return x.owner === pid; });
    if (!t) {
      var n = state.tokens.filter(function (x) { return x.owner; }).length;
      t = { id: genTokenId(), name: r.nom || (j && j.nom) || 'Joueur', x: Math.min(state.mapWidth || 200, (state.mapWidth || 200) / 2 + n * 50), y: (state.mapHeight || 200) / 2, borderColor: '#8fb4ff', fillColor: '#8fb4ff', size: 40, owner: pid, dh: dh };
      if (j && j.avatar) t.image = j.avatar;
      state.tokens.push(t);
    } else { t.dh = dh; if (!t.name) t.name = r.nom; }
    if (state.systeme !== 'daggerheart') applySysteme('daggerheart', false);
    renderTokens(); renderTokenList(); saveToStorage();
  }
  function surCanalJoueur(c) {
    var pid = null;
    c.surMessage = function (m) {
      if (m.t === 'hello' && m.pid) {
        pid = String(m.pid).slice(0, 40);
        var j = joueurs[pid] || (joueurs[pid] = { envoye: {} });
        if (j.canal && j.canal !== c) { try { j.canal.close(); } catch (e) {} }
        j.canal = c; j.nom = String(m.nom || 'Joueur').slice(0, 30); j.pret = true; j.envoye = {};
        envoyer(c, { t: 'bienvenue', pid: pid });
        diffuser(); renderMJ();
      } else if (!pid) return;
      else if (m.t === 'fiche') appliquerFiche(pid, m.resume);
      else if (m.t === 'avatar') appliquerAvatar(pid, m.image);
      else if (m.t === 'move') {
        var t = state.tokens.find(function (x) { return x.owner === pid; });
        if (t && isFinite(m.x) && isFinite(m.y)) { t.x = clamp(+m.x, 0, state.mapWidth); t.y = clamp(+m.y, 0, state.mapHeight); renderTokens(); saveToStorage(); }
      }
    };
    c.surFermeture = function () { if (pid && joueurs[pid] && joueurs[pid].canal === c) { joueurs[pid].pret = false; joueurs[pid].canal = null; renderMJ(); } };
  }
  function ouvrirSession() {
    local = $('sessLocal') ? $('sessLocal').checked : false;
    code = alea(6, 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'); erreurSess = ''; joueurs = {};
    $('sessInfo').textContent = 'Ouverture...';
    hote = ouvrirHote(code, local, surCanalJoueur, function () { renderMJ(); }, function (msg) { erreurSess = msg; if (hote) { hote.fermer(); } hote = null; renderMJ(); });
  }
  function fermerSession() {
    if (hote) hote.fermer();
    hote = null; joueurs = {}; renderMJ();
  }
  function lienSession() { return location.href.split(/[?#]/)[0] + '?session=' + code + (local ? '&essai=local' : ''); }
  function renderMJ() {
    if (!modalMJ) return;
    var box = $('sessCorps'); box.innerHTML = '';
    if (!hote) {
      box.appendChild(el('p', 'sess-p', 'Ouvre une session pour inviter tes joueurs : ils voient la carte et les tokens visibles, chargent leur fiche et déplacent leur token. Toi, tu gardes tout.'));
      var lab = el('label', 'sess-p'); var cb = el('input'); cb.type = 'checkbox'; cb.id = 'sessLocal'; cb.checked = local;
      lab.appendChild(cb); lab.appendChild(document.createTextNode(' Mode essai local (deux onglets du même navigateur, sans réseau)'));
      box.appendChild(lab);
      if (erreurSess) box.appendChild(el('p', 'sess-err', 'Impossible d\'ouvrir la session : ' + erreurSess));
      var b = el('button', 'btn-primary', 'Ouvrir une session'); b.onclick = ouvrirSession; box.appendChild(b);
      var i = el('span'); i.id = 'sessInfo'; box.appendChild(i);
      return;
    }
    box.appendChild(el('div', 'sess-code', code));
    var row = el('div', 'sess-row'); var inp = el('input'); inp.type = 'text'; inp.readOnly = true; inp.value = lienSession(); inp.onclick = function () { inp.select(); };
    var cp = el('button', 'btn-secondary', 'Copier le lien');
    cp.onclick = function () { inp.select(); try { navigator.clipboard.writeText(inp.value); cp.textContent = 'Copié'; setTimeout(function () { cp.textContent = 'Copier le lien'; }, 1500); } catch (e) { document.execCommand('copy'); } };
    row.appendChild(inp); row.appendChild(cp); box.appendChild(row);
    box.appendChild(el('p', 'sess-p', 'Gardez cet onglet ouvert pendant la partie : si vous le fermez, la session s\'arrête.'));
    var ul = el('div', 'sess-joueurs'); var ids = Object.keys(joueurs);
    if (!ids.length) ul.appendChild(el('p', 'sess-p', 'Aucun joueur connecté pour l\'instant.'));
    ids.forEach(function (pid) { var j = joueurs[pid]; ul.appendChild(el('div', 'sess-joueur' + (j.pret ? ' on' : ''), (j.pret ? '● ' : '○ ') + j.nom + (j.pret ? '' : ' (déconnecté)'))); });
    box.appendChild(ul);
    var f = el('button', 'btn-danger', 'Fermer la session'); f.onclick = fermerSession; box.appendChild(f);
  }
  function initMJ() {
    modalMJ = el('div', 'modal-overlay'); modalMJ.id = 'sessModal';
    var m = el('div', 'modal'); m.style.maxWidth = '480px';
    m.appendChild(el('h3', null, 'Session en ligne')); var corps = el('div'); corps.id = 'sessCorps'; m.appendChild(corps);
    var a = el('div', 'modal-actions'); var x = el('button', 'btn-secondary', 'Fermer la fenêtre'); x.onclick = function () { modalMJ.classList.remove('show'); }; a.appendChild(x); m.appendChild(a);
    modalMJ.appendChild(m); modalMJ.addEventListener('click', function (e) { if (e.target === modalMJ) modalMJ.classList.remove('show'); });
    document.body.appendChild(modalMJ);
    var btn = $('btnSession'); if (btn) btn.addEventListener('click', function () { renderMJ(); modalMJ.classList.add('show'); });
    // Chaque enregistrement de la carte (déplacement, case cochée...) est diffusé aux joueurs
    var sauvegardeOrigine = saveToStorage;
    saveToStorage = function () { sauvegardeOrigine.apply(this, arguments); planifierDiffusion(); };
    window.addEventListener('beforeunload', function () { if (hote) hote.fermer(); });
  }

  // ============================================================
  // CÔTÉ JOUEUR
  // ============================================================
  var derniereResume = null, canalMJ = null, monId = '', pending = null, ficheSuivie = false, premiereCarte = true, cleCarte = '', imgs = {}, panneau;
  function pidLocal() {
    var p = null; try { p = localStorage.getItem('dh_session_pid'); } catch (e) {}
    if (!p) { p = 'p' + alea(12, 'abcdefghijklmnopqrstuvwxyz0123456789'); try { localStorage.setItem('dh_session_pid', p); } catch (e) {} }
    return p;
  }
  function statut(t, err) { var s = $('sessStatut'); if (s) { s.textContent = t; s.className = 'sess-statut' + (err ? ' err' : ''); } }
  function dire(o) { if (canalMJ) envoyer(canalMJ, o); }
  function lireResume() { try { var r = JSON.parse(localStorage.getItem(LS_RESUME) || 'null'); return r && r.v === 1 ? r : null; } catch (e) { return null; } }
  function appliquerEtat(m) {
    var c = m.carte || {};
    state.gridColor = c.gridColor || state.gridColor; state.gridOpacity = c.gridOpacity != null ? c.gridOpacity : state.gridOpacity;
    state.gridSize = c.gridSize || state.gridSize; state.showGrid = !!c.showGrid;
    state.tokens = m.tokens.map(function (t) { var o = Object.assign({}, t); if (t.img) o.image = imgs[t.img]; return o; });
    if (c.key && c.key !== cleCarte && imgs[c.key]) { cleCarte = c.key; mapImage.src = imgs[c.key]; }
    else { renderMarkers(); renderTokens(); }
    statut('Connecté' + (state.tokens.length ? '' : ' · en attente du MJ'));
  }
  function connecter() {
    statut('Connexion au MJ...');
    rejoindre(CODE_URL, LOCAL_URL, function (c) {
      canalMJ = c;
      c.surMessage = function (m) {
        if (m.t === 'bienvenue') { monId = window.SESSION_MON_ID = m.pid; statut('Connecté'); }
        else if (m.t === 'img') imgs[m.key] = m.data;
        else if (m.t === 'etat') { if (state.draggingTokenId) { pending = m; } else appliquerEtat(m); }
      };
      c.surFermeture = function () { canalMJ = null; statut('Déconnecté du MJ : rechargez la page pour vous reconnecter', true); };
      dire({ t: 'hello', pid: pidLocal(), nom: $('sessNom').value.trim() || 'Joueur' });
      var av = null; try { av = localStorage.getItem('dh_session_avatar'); } catch (e) {}
      if (av) dire({ t: 'avatar', image: av });
      if (derniereResume) dire({ t: 'fiche', resume: derniereResume });
      else if (ficheSuivie && lireResume()) dire({ t: 'fiche', resume: lireResume() });
    }, function (msg) { statut(msg, true); });
  }
  function envoyerFiche(r) { if (!r) { alert('Aucune fiche trouvée.\nRejoignez plutôt la session avec le bouton « Rejoindre » de votre fiche, ou importez un fichier de fiche.'); return; } dire({ t: 'fiche', resume: r }); }
  function initJoueur() {
    document.body.classList.add('mode-joueur');
    setSidebarCollapsed(true);
    mapImage.onload = function () {
      state.mapWidth = mapImage.naturalWidth; state.mapHeight = mapImage.naturalHeight;
      gridCanvas.width = state.mapWidth; gridCanvas.height = state.mapHeight;
      if (premiereCarte) { resetView(); premiereCarte = false; }
      renderMarkers(); renderTokens();
    };
    panneau = el('div', 'sess-panel');
    panneau.innerHTML = '<div class="sess-titre">Session <b></b></div><input type="text" id="sessNom" maxlength="30" placeholder="Votre nom"><div id="sessStatut" class="sess-statut"></div>' +
      '<div class="sess-btns"><button id="sessFiche">Charger ma fiche</button><button id="sessFichier">Fichier de fiche...</button></div>' +
      '<div class="sess-btns"><button id="sessImg">Image de mon token...</button></div><input type="file" id="sessImgFile" accept="image/*" style="display:none">' +
      '<div class="sess-btns"><button id="sessZ1">+</button><button id="sessZ2">−</button><button id="sessZ0">⌂</button></div><input type="file" id="sessFile" accept=".json,application/json" style="display:none">';
    panneau.querySelector('b').textContent = CODE_URL;
    document.body.appendChild(panneau);
    var nom = $('sessNom'); try { nom.value = localStorage.getItem('dh_session_nom') || ''; } catch (e) {}
    nom.addEventListener('change', function () { try { localStorage.setItem('dh_session_nom', nom.value.trim()); } catch (e) {} dire({ t: 'hello', pid: pidLocal(), nom: nom.value.trim() || 'Joueur' }); });
    $('sessFiche').onclick = function () { ficheSuivie = true; envoyerFiche(lireResume()); };
    $('sessFichier').onclick = function () { $('sessFile').click(); };
    $('sessFile').onchange = function (e) {
      var f = e.target.files[0]; e.target.value = ''; if (!f) return;
      var rd = new FileReader();
      rd.onload = function (ev) { try { var d = JSON.parse(ev.target.result); var r = d && d.etat && d.etat.resume; if (!r || r.v !== 1) { alert('Cette sauvegarde ne contient pas le résumé de fiche.\nOuvrez-la dans la fiche mise à jour, puis sauvegardez-la à nouveau.'); return; } ficheSuivie = false; envoyerFiche(r); } catch (err) { alert('Fichier de fiche invalide.'); } };
      rd.readAsText(f);
    };
    // Image du token : recadrée en carré 128 px, gardée sur cet appareil et envoyée au MJ
    $('sessImg').onclick = function () { $('sessImgFile').click(); };
    $('sessImgFile').onchange = function (e) {
      var f = e.target.files[0]; e.target.value = ''; if (!f) return;
      var rd = new FileReader();
      rd.onload = function (ev) {
        var im = new Image();
        im.onload = function () {
          var cv = document.createElement('canvas'); cv.width = cv.height = 128;
          var side = Math.min(im.width, im.height);
          cv.getContext('2d').drawImage(im, (im.width - side) / 2, (im.height - side) / 2, side, side, 0, 0, 128, 128);
          var data = cv.toDataURL('image/png');
          try { localStorage.setItem('dh_session_avatar', data); } catch (err) {}
          dire({ t: 'avatar', image: data });
          $('sessImg').textContent = 'Changer l\'image du token';
        };
        im.onerror = function () { alert('Image illisible.'); };
        im.src = ev.target.result;
      };
      rd.readAsDataURL(f);
    };
    // Venu du bouton « Rejoindre » de la fiche : elle envoie son résumé directement, et à chaque changement
    window.addEventListener('message', function (e) {
      if (e.source !== window.opener || e.origin !== location.origin) return;
      var d = e.data; if (!d || d.t !== 'dh-resume' || !d.resume || d.resume.v !== 1) return;
      derniereResume = d.resume; ficheSuivie = true;
      var nom = $('sessNom');
      if (!nom.value.trim() && d.resume.nom) { nom.value = d.resume.nom; dire({ t: 'hello', pid: pidLocal(), nom: d.resume.nom }); }
      dire({ t: 'fiche', resume: d.resume });
    });
    if (window.opener) { try { window.opener.postMessage({ t: 'dh-pret' }, location.origin === 'null' ? '*' : location.origin); } catch (err) {} }
    var cx = function () { var r = mapContainer.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    $('sessZ1').onclick = function () { var c = cx(); zoomTo(state.zoom * 1.3, c[0], c[1]); };
    $('sessZ2').onclick = function () { var c = cx(); zoomTo(state.zoom / 1.3, c[0], c[1]); };
    $('sessZ0').onclick = function () { resetView(); };
    // La fiche suivie (onglet fiche ouvert sur le même navigateur) se met à jour toute seule
    window.addEventListener('storage', function (e) { if (e.key === LS_RESUME && ficheSuivie && lireResume()) dire({ t: 'fiche', resume: lireResume() }); });
    // Le joueur ne sauvegarde rien : un glisser-déposer de son token est envoyé au MJ
    saveToStorage = function () {
      var t = state.tokens.find(function (x) { return x.owner && x.owner === monId; });
      if (t) dire({ t: 'move', x: t.x, y: t.y });
      if (pending) { var p = pending; pending = null; setTimeout(function () { appliquerEtat(p); }, 250); }
    };
    connecter();
  }

  if (JOUEUR) initJoueur(); else initMJ();
})();
