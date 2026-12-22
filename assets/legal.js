/* Consentimento de cookies.
   - Só o Google Maps usa cookies de terceiros: os mapas só carregam depois de "Aceitar".
   - A escolha fica guardada neste browser (localStorage "ae-cookies": "all" ou "necessary"). */
(() => {
  const KEY = 'ae-cookies';
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const put = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };

  function loadMaps() {
    document.querySelectorAll('iframe[data-src]').forEach(f => { f.src = f.dataset.src; f.removeAttribute('data-src'); });
    document.querySelectorAll('.map-consent').forEach(e => e.classList.add('gone'));
  }
  function unloadMaps() {
    document.querySelectorAll('.mapbox iframe').forEach(f => { if (f.src) { f.dataset.src = f.src; f.removeAttribute('src'); } });
    document.querySelectorAll('.map-consent').forEach(e => e.classList.remove('gone'));
  }

  const bar = document.createElement('div');
  bar.className = 'cookie-bar';
  bar.setAttribute('role', 'dialog');
  bar.setAttribute('aria-label', 'Aviso de cookies');
  bar.hidden = true;
  bar.innerHTML = `
    <p class="cb-t">Cookies</p>
    <p class="cb-p">Usamos apenas o necessário para o site funcionar. Com a sua autorização, carregamos também os mapas do Google, que usam cookies de terceiros. Pode mudar de ideias quando quiser. <a href="privacidade.html#cookies">Saber mais</a></p>
    <div class="cb-b"><button type="button" class="btn" data-cb="all">Aceitar</button><button type="button" class="btn ghost" data-cb="necessary">Só os necessários</button></div>`;
  const veil = document.createElement('div'); veil.className = 'cookie-veil';
  document.body.appendChild(veil); document.body.appendChild(bar);

  const show = () => { bar.hidden = false; requestAnimationFrame(() => { bar.classList.add('on'); veil.classList.add('on'); }); };
  const hide = () => { bar.classList.remove('on'); veil.classList.remove('on'); setTimeout(() => bar.hidden = true, 500); };
  function choose(v) { put(v); hide(); v === 'all' ? loadMaps() : unloadMaps(); }

  bar.addEventListener('click', e => { const b = e.target.closest('[data-cb]'); if (b) choose(b.dataset.cb); });
  document.addEventListener('click', e => {
    if (e.target.closest('[data-cookies-accept]')) { e.preventDefault(); choose('all'); }
    if (e.target.closest('[data-cookies-open]')) { e.preventDefault(); show(); }
  });

  const v = get();
  if (v === 'all') loadMaps();
  if (!v) setTimeout(show, 1800);
})();
