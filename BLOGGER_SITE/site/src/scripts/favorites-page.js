// Favorite 03: local favorites view. Storage and bookmark controls remain separate.
(function () {
  'use strict';
  if (!document.body || document.body.id === 'layout') return;
  const store = window.MillimFavorites;
  const shell = document.querySelector('.ms-shell');
  const sidebar = shell && shell.querySelector('#ms-sidebar');
  const all = sidebar && sidebar.querySelector('.ms-nav-all');
  if (!store || typeof store.list !== 'function' || typeof store.remove !== 'function' || !all || sidebar.querySelector('.ms-nav-favorites')) return;
  const make = (tag, cls, text) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text) el.textContent = text;
    return el;
  };
  const mobile = new URL(window.location.href).searchParams.get('m') === '1';
  const catalogUrl = '/search' + (mobile ? '?m=1' : '');
  const route = () => {
    const url = new URL(window.location.href);
    return url.pathname.replace(/\/+$/, '') === '/search' && !url.searchParams.has('q') && url.hash === '#favorites';
  };
  const icon = () => {
    const ns = 'http://www.w3.org/2000/svg', svg = document.createElementNS(ns,'svg');
    Object.entries({viewBox:'0 0 24 24',width:'22',height:'22',fill:'none',stroke:'currentColor','stroke-width':'2','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true',focusable:'false'}).forEach(([k,v]) => svg.setAttribute(k,v));
    const path = document.createElementNS(ns,'path'); path.setAttribute('d','m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z'); svg.appendChild(path); return svg;
  };
  const nav = make('a','ms-nav-link ms-nav-favorites'); nav.href = catalogUrl + '#favorites';
  const count = make('span','ms-favorites-count'); count.setAttribute('aria-hidden','true');
  nav.append(icon(),make('span','','즐겨찾기'),count); all.after(nav);
  const read = () => {
    try { const result = store.list(); return result && result.ok && Array.isArray(result.items) ? result : {ok:false}; }
    catch (_) { return {ok:false}; }
  };
  const setCount = result => {
    count.textContent = result.ok ? String(result.items.length) : '–';
    nav.setAttribute('aria-label',result.ok ? '즐겨찾기 ' + result.items.length + '개' : '즐겨찾기 (저장소 확인 필요)');
  };
  const safePostUrl = value => {
    try {
      const url = new URL(value,window.location.origin + '/');
      return url.origin === window.location.origin && !url.username && !url.password && /^\/\d{4}\/\d{2}\/[^/]+\.html$/.test(url.pathname) ? url.pathname + (mobile ? '?m=1' : '') : '';
    } catch (_) { return ''; }
  };
  const safeImage = value => {
    if (!value) return '';
    try { const u = new URL(value,window.location.origin + '/'); return ['http:','https:'].includes(u.protocol) && !u.username && !u.password ? u.href : ''; }
    catch (_) { return ''; }
  };
  let panel, heading, summary, list, message, active = false, snapshot;
  const announce = (text,error) => { message.textContent = text; message.classList.toggle('ms-favorites-error',!!error); };
  const browseLink = () => { const a = make('a','ms-favorites-browse','전체 솔루션 보기'); a.href = catalogUrl; return a; };
  function item(record) {
    const li = make('li','ms-favorites-row');
    const imageBox = make('div','ms-favorites-logo'); imageBox.appendChild(make('span','','APP'));
    const source = safeImage(record.icon);
    if (source) {
      const img = make('img'); img.alt = ''; img.width = 64; img.height = 64; img.loading = 'lazy'; img.referrerPolicy = 'no-referrer';
      img.addEventListener('error',() => img.remove(),{once:true}); img.src = source; imageBox.appendChild(img);
    }
    const copy = make('div','ms-favorites-copy'), title = make('h2','',record.title);
    const url = safePostUrl(record.url);
    if (url) { const link = make('a','',record.title); link.href = url; title.replaceChildren(link); }
    copy.appendChild(title);
    if (record.description) copy.appendChild(make('p','ms-favorites-description',record.description));
    if (record.pricing) copy.appendChild(make('span','ms-favorites-pricing',record.pricing));
    const actions = make('div','ms-favorites-actions');
    if (url) { const a = make('a','ms-favorites-detail','상세보기'); a.href = url; a.setAttribute('aria-label',record.title + ' 상세보기'); actions.appendChild(a); }
    const remove = make('button','ms-favorites-remove'); remove.type = 'button'; remove.appendChild(icon()); remove.title = '즐겨찾기 해제'; remove.setAttribute('aria-label',record.title + ' 즐겨찾기 해제');
    remove.addEventListener('click',() => {
      let result;
      try { result = store.remove(record.id); } catch (_) { result = {ok:false}; }
      if (!result || !result.ok) { announce('즐겨찾기를 해제하지 못했습니다. 저장소를 확인해 주세요.',true); return; }
      const next = li.nextElementSibling || li.previousElementSibling;
      // Preserve focus on an adjacent control, or on the page heading if empty.
      const nextId = next && next.dataset.favoriteId;
      if (render(read())) {
        announce(record.title + ' 즐겨찾기를 해제했습니다.',false);
        const target = Array.from(list.children).find(el => el.dataset.favoriteId === nextId);
        (target ? target.querySelector('button') : heading).focus();
      }
      document.dispatchEvent(new Event('millim:favoriteschange'));
    });
    actions.appendChild(remove); li.dataset.favoriteId = record.id; li.append(imageBox,copy,actions); return li;
  }
  function render(result) {
    setCount(result);
    if (!panel) return result.ok;
    snapshot = result.ok ? JSON.stringify(result.items) : null;
    list.replaceChildren();
    announce('',false);
    summary.textContent = result.ok ? result.items.length + '개의 저장된 솔루션' : '저장소 확인 필요';
    if (!result.ok) {
      announce('즐겨찾기를 불러올 수 없습니다. 브라우저 저장소 설정을 확인해 주세요. 기존 데이터는 삭제하지 않습니다.',true);
      const retry = make('button','ms-favorites-browse','다시 시도'); retry.type = 'button'; retry.addEventListener('click',() => { render(read()); heading.focus(); });
      const empty = make('li','ms-favorites-empty'); empty.appendChild(retry); list.appendChild(empty); return false;
    }
    if (!result.items.length) {
      const empty = make('li','ms-favorites-empty'); empty.append(make('h2','','아직 저장한 솔루션이 없습니다.'),make('p','','솔루션의 북마크 버튼을 눌러 나만의 목록을 만들어 보세요.'),browseLink()); list.appendChild(empty); return true;
    }
    const fragment = document.createDocumentFragment(); result.items.forEach(record => fragment.appendChild(item(record))); list.appendChild(fragment); return true;
  }
  // Favorite 04: refresh without replacing focused controls for unchanged data.
  function refresh() {
    const result = read();
    if (!active) { setCount(result); return; }
    if ((result.ok ? JSON.stringify(result.items) : null) === snapshot) return;
    const focused = document.activeElement;
    const inside = list.contains(focused);
    const row = inside && focused.closest('.ms-favorites-row');
    const id = row && row.dataset.favoriteId;
    const index = row ? Array.from(list.children).indexOf(row) : 0;
    const selector = focused && focused.matches('.ms-favorites-remove') ? '.ms-favorites-remove' : focused && focused.matches('.ms-favorites-detail') ? '.ms-favorites-detail' : 'h2 a';
    const ok = render(result);
    if (inside) {
      const rows = Array.from(list.querySelectorAll('.ms-favorites-row'));
      const target = ok && (rows.find(el => el.dataset.favoriteId === id) || rows[Math.min(index, rows.length - 1)]);
      const control = target && (target.querySelector(selector) || target.querySelector('button'));
      (control || heading).focus({preventScroll:true});
    }
  }
  function activate() {
    const main = shell.querySelector('#main');
    if (!shell.classList.contains('ms-catalog') || !main || !main.parentElement) return;
    if (!panel) {
      panel = make('section','ms-favorites-page'); panel.id = 'ms-favorites-page'; panel.setAttribute('aria-labelledby','ms-favorites-heading');
      const header = make('div','ms-favorites-header'); heading = make('h1','','즐겨찾기'); heading.id = 'ms-favorites-heading'; heading.tabIndex = -1;
      summary = make('p','ms-favorites-summary'); header.append(heading,summary);
      message = make('div','ms-favorites-message'); message.setAttribute('role','status'); message.setAttribute('aria-live','polite'); message.setAttribute('aria-atomic','true');
      list = make('ul','ms-favorites-list'); panel.append(header,message,list); main.before(panel);
    }
    shell.classList.add('ms-favorites-view'); nav.setAttribute('aria-current','page'); all.removeAttribute('aria-current');
    const close = sidebar.querySelector('#ms-close-menu'); if (sidebar.classList.contains('ms-open') && close) close.click();
    active = true; render(read()); heading.focus({preventScroll:true});
  }
  function update() {
    if (route()) { if (!active) activate(); else refresh(); }
    else if (active) {
      // Native bookmark controls cache DOM state. Reload the catalog when leaving
      // the hash view, instead of modifying Favorite 02 or simulating its events.
      window.location.reload();
    } else setCount(read());
  }
  nav.addEventListener('click',() => {
    if (route() && active) { const close = sidebar.querySelector('#ms-close-menu'); if (sidebar.classList.contains('ms-open') && close) close.click(); heading.focus(); }
  });
  document.addEventListener('click',event => {
    if (event.target && event.target.closest && event.target.closest('.ms-bookmark')) setCount(read());
  });
  window.addEventListener('hashchange',update);
  window.addEventListener('pageshow',update);
  document.addEventListener('millim:favoriteschange',refresh);
  window.addEventListener('storage',event => {
    if (event.key !== null && event.key !== 'millim.favorites.v1') return;
    try { if (event.storageArea && event.storageArea !== window.localStorage) return; }
    catch (_) { /* Let refresh report unavailable storage. */ }
    refresh();
  });
  document.addEventListener('visibilitychange',() => { if (document.visibilityState === 'visible') refresh(); });
  update();
})();
