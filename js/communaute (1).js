(function () {
  var URL_SB = 'https://arezihsfbkqzbvmgntdm.supabase.co', CLE = 'sb_publishable_wlkDg5T7bHmRSdt4GyDnDg_Wh6B-ezt';
  function rpc(nom, corps) {
    return fetch(URL_SB + '/rest/v1/rpc/' + nom, { method: 'POST', headers: { apikey: CLE, 'Content-Type': 'application/json' }, body: JSON.stringify(corps || {}) })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var s = document.createElement('section');
    s.innerHTML = '<div class="wrap" style="text-align:center"><p style="display:inline-block;background:#23786f;color:#fff;border-radius:30px;padding:.5rem 1.2rem;font-weight:bold">👥 <span id="nb-enligne">…</span> en ligne maintenant</p>' +
      '<p><button type="button" class="btn o" id="abo">🔔 S’abonner</button></p><h2>Votre avis compte</h2><p id="moyenne"></p><div id="etoiles" role="group" aria-label="Note sur 5"></div>' +
      '<textarea id="com" maxlength="500" rows="3" placeholder="Votre commentaire (sans votre nom)" style="width:100%;box-sizing:border-box;font:inherit;padding:.6rem;margin:.8rem 0"></textarea>' +
      '<button type="button" class="btn v" id="env-avis">Envoyer mon avis</button><p id="etat-avis" role="status"></p><h3>Commentaires des étudiants</h3><div id="liste-avis"></div></div>';
    (document.querySelector('main') || document.body).appendChild(s);
    var el = function (id) { return document.getElementById(id); }, note = 0;
    [1, 2, 3, 4, 5].forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button'; b.textContent = '☆'; b.setAttribute('aria-label', n + ' sur 5');
      b.style.cssText = 'font-size:2.4rem;background:none;border:0;color:#e69500;cursor:pointer;padding:0 .2rem';
      b.onclick = function () {
        note = n;
        Array.prototype.forEach.call(el('etoiles').children, function (x, i) { x.textContent = i < n ? '★' : '☆'; });
      };
      el('etoiles').appendChild(b);
    });
    function charger() {
      rpc('resume_avis').then(function (r) {
        el('moyenne').textContent = r.total ? '⭐ ' + r.moyenne + ' / 5 (' + r.total + ' avis)' : 'Aucun avis pour le moment.';
        el('liste-avis').replaceChildren.apply(el('liste-avis'), r.commentaires.map(function (c) {
          var d = document.createElement('div');
          d.className = 'card'; d.style.margin = '.5rem 0'; d.style.textAlign = 'left';
          d.textContent = '★'.repeat(c.note) + ' — ' + c.commentaire;
          return d;
        }));
      }).catch(function () { el('moyenne').textContent = 'Avis indisponibles.'; });
    }
    el('env-avis').onclick = function () {
      if (!note) { el('etat-avis').textContent = 'Touchez d’abord une étoile.'; return; }
      var code = ''; try { code = localStorage.getItem('acces') || ''; } catch (e) {}
      el('env-avis').disabled = true;
      rpc('envoyer_avis', { p_acces: code, p_note: note, p_commentaire: el('com').value }).then(function (ok) {
        el('etat-avis').textContent = ok ? 'Merci ! Votre commentaire sera visible après validation.' : 'Code de l’infirmerie incorrect.';
        if (ok) { el('com').value = ''; charger(); } else el('env-avis').disabled = false;
      }).catch(function () { el('etat-avis').textContent = 'Envoi impossible.'; el('env-avis').disabled = false; });
    };
    charger();
    function lire(k) { try { return localStorage.getItem(k) || ''; } catch (e) { return ''; } }
    function afficherAbo() { el('abo').textContent = lire('abonne') ? '✅ Abonné — se désabonner' : '🔔 S’abonner'; }
    el('abo').onclick = function () {
      var oui = !lire('abonne'), id = lire('abonne') || crypto.randomUUID();
      rpc('abonner', { p_acces: lire('acces'), p_id: id, p_oui: oui }).then(function (ok) {
        if (!ok) return;
        try { if (oui) localStorage.setItem('abonne', id); else localStorage.removeItem('abonne'); } catch (e) {}
        afficherAbo();
      }).catch(function () { el('abo').textContent = 'Connexion impossible, réessayez'; });
    };
    afficherAbo();
  });
})();
