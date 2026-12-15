// Favorite 02: progressive bookmark controls; storage remains in favorites.js.
(function () {
  'use strict';
  if (!document.body || document.body.id === 'layout') return;
  const store = window.MillimFavorites;
  if (!store || typeof store.list !== 'function' || typeof store.toggle !== 'function') return;
  const root = document.querySelector('.ms-shell #Blog1');
  if (!root || root.dataset.msFavoritesUi === 'ready') return;
  const shell = root.closest('.ms-shell');
  const entries = [];
  const clean = (node, max) => (node && node.textContent || '').replace(/\s+/g, ' ').trim().slice(0, max);
  const attr = (node, name) => node ? node.getAttribute(name) || '' : '';
  const postId = post => attr(post.querySelector('meta[itemprop="postId"]'), 'content') || attr(post, 'data-ms-favorite-id');
  const postUrl = value => {
    try {
      const url = new URL(value, window.location.href);
      return value && url.origin === window.location.origin && !url.username && !url.password && /^\/\d{4}\/\d{2}\/[^/]+\.html$/.test(url.pathname) ? url.pathname : '';
    } catch (_) { return ''; }
  };
  const image = node => node && !node.hidden ? attr(node, 'src') : '';
  function record(post, mode) {
    const selectors = {
      card: ['.post-title', '.ms-card-link', '.ms-card-icon img', '.ms-card-description', '.ms-card-pricing'],
      mobile: ['.mobile-index-title', ':scope > a[href]', '.mobile-index-thumbnail img', '.mobile-index-contents .post-body', '.ms-card-pricing'],
      detail: ['.ms-detail-copy .post-title', null, '.ms-detail-logo img', '.ms-detail-copy .app-description', '.app-pricing']
    }[mode];
    const [title, link, logo, description, pricing] = selectors.map(s => s && post.querySelector(s));
    const id = postId(post).trim(), name = clean(title, 512);
    const url = postUrl(mode === 'detail' ? window.location.href : attr(link, 'href'));
    if (!id || id.length > 128 || !name || !url) return null;
    return {id, title:name, url, icon:image(logo), description:clean(description, 2048), pricing:clean(pricing, 128)};
  }
  const live = document.createElement('div');
  live.className = 'ms-favorite-status'; live.setAttribute('role', 'status'); live.setAttribute('aria-live', 'polite'); live.setAttribute('aria-atomic', 'true');
  function announce(message, error) { live.hidden = false; live.textContent = message; live.classList.toggle('ms-favorite-error', !!error); }
  function paint(entry, saved, disabled) {
    entry.button.setAttribute('aria-pressed', String(saved));
    // Keep the accessible toggle name stable; aria-pressed communicates the state.
    entry.button.title = saved ? '즐겨찾기 해제' : '즐겨찾기 추가';
    entry.button.disabled = disabled;
  }
  function sync() {
    let result;
    try { result = store.list(); } catch (_) { result = {ok:false}; }
    if (!result || !result.ok || !Array.isArray(result.items)) {
      entries.forEach(entry => paint(entry, entry.button.getAttribute('aria-pressed') === 'true', true));
      if (entries.length) announce('즐겨찾기 저장소를 읽을 수 없습니다. 브라우저 설정을 확인해 주세요.', true);
      return false;
    }
    const ids = new Set(result.items.map(item => item.id));
    entries.forEach(entry => paint(entry, ids.has(entry.record.id), false));
    if (live.classList.contains('ms-favorite-error')) { live.textContent = ''; live.classList.remove('ms-favorite-error'); }
    return true;
  }
  function control(data) {
    const button = document.createElement('button'); button.type = 'button'; button.className = 'ms-bookmark';
    button.setAttribute('aria-label', data.title + ' 즐겨찾기'); button.setAttribute('aria-pressed', 'false'); button.disabled = true;
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns, 'svg');
    Object.entries({viewBox:'0 0 24 24',width:'22',height:'22',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}).forEach(([k,v]) => svg.setAttribute(k,v));
    const path = document.createElementNS(ns, 'path'); path.setAttribute('d','m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'); svg.appendChild(path); button.appendChild(svg);
    button.addEventListener('click', () => {
      let result;
      try { result = store.toggle(data); } catch (_) { result = {ok:false}; }
      if (!result || !result.ok) { sync(); announce('즐겨찾기를 변경하지 못했습니다. 저장 공간 또는 브라우저 설정을 확인해 주세요.', true); return; }
      if (sync()) announce(data.title + (result.saved ? ' 즐겨찾기에 추가했습니다.' : ' 즐겨찾기를 해제했습니다.'), false);
      // Favorite 04: native storage events do not fire in the writing document.
      document.dispatchEvent(new Event('millim:favoriteschange'));
    });
    entries.push({record:data,button}); return button;
  }
  if (shell.classList.contains('ms-catalog')) {
    root.querySelectorAll('.ms-card').forEach(card => {
      const data = record(card,'card'), link = card.querySelector('.ms-card-link');
      if (!data || !link || card.querySelector('.ms-bookmark')) return;
      const actions = document.createElement('div'); actions.className = 'ms-card-bookmark-actions';
      link.before(actions); actions.append(link, control(data));
    });
    root.querySelectorAll('.mobile-post-outer[data-ms-favorite-id]').forEach(post => {
      const data = record(post,'mobile');
      if (!data || post.querySelector('.ms-bookmark')) return;
      const actions = document.createElement('div'); actions.className = 'ms-mobile-bookmark-actions'; actions.appendChild(control(data)); post.appendChild(actions);
    });
  } else {
    root.querySelectorAll('.post.ms-detail-enhanced').forEach(post => {
      const data = record(post,'detail'), profile = post.querySelector('.ms-detail-profile');
      if (!data || !profile || profile.querySelector('.ms-bookmark')) return;
      let actions = profile.querySelector('.ms-detail-actions');
      if (!actions) { actions = document.createElement('div'); actions.className = 'ms-detail-actions'; profile.appendChild(actions); profile.classList.add('ms-has-actions'); }
      actions.classList.add('ms-detail-bookmark-actions'); actions.appendChild(control(data));
    });
  }
  if (!entries.length) return;
  root.dataset.msFavoritesUi = 'ready';
  root.prepend(live);
  sync();
  // Re-read when navigating back from another page, without changing storage semantics.
  window.addEventListener('pageshow', sync);
  document.addEventListener('millim:favoriteschange', sync);
  window.addEventListener('storage', event => {
    if (event.key !== null && event.key !== 'millim.favorites.v1') return;
    try { if (event.storageArea && event.storageArea !== window.localStorage) return; }
    catch (_) { /* Let sync report unavailable storage. */ }
    sync();
  });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') sync(); });
})();
