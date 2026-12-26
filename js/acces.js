(function () {
  var URL_SB = 'https://arezihsfbkqzbvmgntdm.supabase.co', CLE = 'sb_publishable_wlkDg5T7bHmRSdt4GyDnDg_Wh6B-ezt';
  var aide = new URL('../pages/aide.html', document.currentScript.src).href;
  var racine = document.documentElement;
  racine.style.visibility = 'hidden';
  function lire() { try { return localStorage.getItem('acces') || ''; } catch (e) { return ''; } }
  var compte = false;
  function signaler() {
    if (compte) return; compte = true;
    var sc = document.createElement('script');
    sc.src = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js';
    sc.onload = function () {
      var id = '';
      try { id = localStorage.getItem('visiteur') || ''; if (!id) { id = crypto.randomUUID(); localStorage.setItem('visiteur', id); } } catch (e) { id = String(Math.random()); }
      var client = window.supabase.createClient(URL_SB, CLE, { auth: { persistSession: false, autoRefreshToken: false, storageKey: 'presence' } });
      var canal = client.channel('visiteurs', { config: { presence: { key: id } } });
      canal.on('presence', { event: 'sync' }, function () {
        var n = document.getElementById('nb-enligne'); if (n) n.textContent = Object.keys(canal.presenceState()).length;
      });
      canal.subscribe(function (etat) { if (etat === 'SUBSCRIBED') canal.track({}); });
    };
    document.head.appendChild(sc);
  }
  function boutonSortie() {
    if (document.getElementById('sortie-etudiant')) return;
    var b = document.createElement('button');
    b.id = 'sortie-etudiant'; b.type = 'button'; b.textContent = 'Se déconnecter';
    b.style.cssText = 'position:fixed;left:1rem;bottom:1rem;z-index:9998;font:inherit;padding:.6rem 1rem;border:0;border-radius:10px;background:#c0392b;color:#fff';
    b.onclick = function () {
      try { localStorage.removeItem('acces'); } catch (e) {}
      history.replaceState(null, '', location.pathname);
      location.reload();
    };
    document.body.appendChild(b);
  }
  function verifier(code) {
    return fetch(URL_SB + '/rest/v1/rpc/verifier_code', { method: 'POST', headers: { apikey: CLE, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_acces: code }) })
      .then(function (r) { if (!r.ok) throw new Error(); return r.json(); });
  }
  function bloquer(message) {
    var d = document.createElement('div');
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#fff;color:#1f2d3a;overflow:auto;text-align:center;padding:2rem 1rem;font-family:system-ui,sans-serif';
    d.innerHTML = '<h2>Campus Santé Connecté</h2><p>Scannez le code QR à l’infirmerie, ou tapez le code reçu.</p><input aria-label="Code de l’infirmerie" autocomplete="off" style="font:inherit;padding:.6rem;width:12rem"> <button type="button" style="font:inherit;padding:.6rem 1rem">Entrer</button><p role="status"></p><p><a>J’ai besoin d’aide</a></p>';
    d.querySelector('a').href = aide;
    d.querySelector('[role=status]').textContent = message;
    d.querySelector('button').onclick = function () { entrer(d.querySelector('input').value, d); };
    document.body.appendChild(d);
    racine.style.visibility = '';
  }
  function entrer(code, ecran) {
    verifier(code).then(function (ok) {
      if (ok) {
        try { localStorage.setItem('acces', code.trim().toUpperCase()); } catch (e) {}
        if (ecran) ecran.remove();
        signaler();
        boutonSortie();
        var champ = document.getElementById('acces'); if (champ) champ.value = code.trim().toUpperCase();
        racine.style.visibility = '';
      } else if (ecran) { ecran.querySelector('[role=status]').textContent = 'Code incorrect.'; }
      else { bloquer(''); }
    }).catch(function () {
      if (ecran) ecran.querySelector('[role=status]').textContent = 'Connexion impossible.';
      else bloquer('Connexion impossible.');
    });
  }
  document.addEventListener('DOMContentLoaded', function () {
    var code = new URLSearchParams(location.hash.slice(1)).get('acces') || lire();
    if (code) entrer(code); else bloquer('');
  });
})();
