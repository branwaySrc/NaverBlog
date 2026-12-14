
    window.setTimeout(function() {
        document.body.className = document.body.className.replace('loading', '');
      }, 10);
  
// Progressive navigation enhancement; no effect on post data or native widgets.
(function () {
  const menu = document.getElementById('ms-menu-toggle');
  const sidebar = document.getElementById('ms-sidebar');
  const closeMenu = document.getElementById('ms-close-menu');
  if (!menu || !sidebar || document.body.id === 'layout') return;
  const mobile = window.matchMedia('(max-width: 1023px)');
  // Phase 06: the native sidebar remains usable without JavaScript.
  const root = document.documentElement;
  const backdrop = document.createElement('div');
  backdrop.className = 'ms-drawer-backdrop';
  backdrop.setAttribute('aria-hidden', 'true');
  backdrop.hidden = true;
  sidebar.before(backdrop);
  const inertNodes = [];
  const restoreBackground = function () {
    inertNodes.splice(0).forEach(function (node) { node.inert = false; });
  };
  const isolateBackground = function () {
    for (let node = sidebar; node && node !== document.body; node = node.parentElement) {
      Array.from(node.parentElement.children).forEach(function (sibling) {
        if (sibling === node || sibling === backdrop || sibling.inert || /^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(sibling.tagName)) return;
        sibling.inert = true;
        inertNodes.push(sibling);
      });
    }
  };
  const focusable = function () {
    return Array.from(sidebar.querySelectorAll('a[href], button, input, select, textarea, [tabindex]')).filter(function (node) {
      return !node.disabled && node.tabIndex >= 0 && node.getClientRects().length && getComputedStyle(node).visibility === 'visible';
    });
  };
  const setOpen = function (open, restore) {
    open = !!open && mobile.matches;
    sidebar.classList.toggle('ms-open', open);
    root.classList.toggle('ms-drawer-open', open);
    backdrop.hidden = !open;
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '메뉴 닫기' : '메뉴';
    if (open) {
      sidebar.inert = false;
      sidebar.setAttribute('role', 'dialog');
      sidebar.setAttribute('aria-modal', 'true');
      sidebar.setAttribute('aria-label', '솔루션 탐색 메뉴');
      restoreBackground();
      isolateBackground();
      const first = closeMenu || focusable()[0];
      if (first) first.focus();
    } else {
      restoreBackground();
      sidebar.removeAttribute('role');
      sidebar.removeAttribute('aria-modal');
      sidebar.removeAttribute('aria-label');
      if (restore && mobile.matches) menu.focus();
      // Prevent focus entering a closing drawer during its visibility transition.
      sidebar.inert = mobile.matches;
    }
  };
  menu.addEventListener('click', function () { setOpen(!sidebar.classList.contains('ms-open'), true); });
  if (closeMenu) closeMenu.addEventListener('click', function () { setOpen(false, true); });
  backdrop.addEventListener('click', function () { setOpen(false, true); });
  document.addEventListener('keydown', function (event) {
    if (!sidebar.classList.contains('ms-open')) return;
    if (event.key === 'Escape') { event.preventDefault(); setOpen(false, true); }
    if (event.key === 'Tab') {
      const items = focusable();
      const first = items[0], last = items[items.length - 1];
      if (!first) { event.preventDefault(); return; }
      if (event.shiftKey && (document.activeElement === first || !sidebar.contains(document.activeElement))) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && (document.activeElement === last || !sidebar.contains(document.activeElement))) {
        event.preventDefault(); first.focus();
      }
    }
  });
  const resize = function () { setOpen(false, mobile.matches && sidebar.contains(document.activeElement)); };
  if (mobile.addEventListener) mobile.addEventListener('change', resize);
  else mobile.addListener(resize);
  const current = new URL(window.location.href);
  // Route identity ignores Blogger pagination and mobile-view parameters.
  const pathOf = function (url) { return url.pathname.replace(/\/+$/, '') || '/'; };
  const decodeLabel = function (path) {
    const prefix = '/search/label/';
    if (!path.startsWith(prefix)) return '';
    try { return decodeURIComponent(path.slice(prefix.length)); }
    catch (_) { return path.slice(prefix.length); }
  };
  const path = pathOf(current);
  const labelName = decodeLabel(path);
  const query = (current.searchParams.get('q') || '').trim();
  const isSearchPath = path === '/search' || !!labelName;
  const isHome = path === '/';
  const kind = isSearchPath ? (labelName ? 'label' : query ? 'query' : 'all') : isHome ? 'home' : '';
  sidebar.querySelectorAll('a.ms-nav-link, #Label1 a, #Label1 li > span:first-child, #Label1 .label-size > span:first-child').forEach(function (link) {
    link.removeAttribute('aria-current');
    let active = false;
    if (link.classList.contains('ms-nav-discover')) active = kind === 'home';
    else if (link.classList.contains('ms-nav-all')) active = kind === 'all' || kind === 'query';
    else if (kind === 'label') {
      if (link.tagName === 'A') {
        try { active = decodeLabel(pathOf(new URL(link.href, current.href))) === labelName; }
        catch (_) { active = false; }
      } else active = link.textContent.trim() === labelName;
    }
    if (active) link.setAttribute('aria-current', 'page');
  });
  const input = sidebar.querySelector('input[name="q"]');
  if (input) input.value = current.searchParams.get('q') || '';
  // Enhance the existing list heading, never the Blogger query or result data.
  const catalog = document.querySelector('.ms-shell.ms-catalog');
  const blog = catalog && catalog.querySelector('#Blog1');
  let heading = blog && blog.querySelector('.ms-list-heading');
  const posts = blog && blog.querySelector('.blog-posts');
  if (document.body.id !== 'layout' && posts && !heading && document.body.classList.contains('mobile') && (isSearchPath || isHome)) {
    heading = document.createElement('h2');
    heading.className = 'ms-list-heading';
    heading.textContent = '등록된 솔루션';
    posts.before(heading);
  }
  if (document.body.id !== 'layout' && isSearchPath && heading && posts) {
    const hasPosts = !!posts.querySelector('.post-outer, .mobile-post-outer, .ms-card, .mobile-index-post, .post.hentry');
    catalog.classList.add('ms-search-results');
    const header = document.createElement('div');
    header.className = 'ms-results-header';
    heading.before(header);
    header.appendChild(heading);
    heading.textContent = kind === 'label' ? labelName : kind === 'query' ? '검색 결과' : '전체 솔루션';
    if (kind === 'query' || kind === 'label') {
      const context = document.createElement('p');
      context.className = 'ms-results-context';
      context.textContent = kind === 'query' ? '“' + query + '”' : '카테고리';
      if (kind === 'label') header.insertBefore(context, heading);
      else header.appendChild(context);
      const reset = document.createElement('a');
      reset.className = 'ms-results-reset';
      reset.href = '/search';
      reset.textContent = '전체 솔루션 보기';
      if (hasPosts) header.appendChild(reset);
    }
    // Keep native message markup as a fallback; only replace its presentation here.
    if (!hasPosts) {
      const empty = document.createElement('div');
      empty.className = 'ms-results-empty';
      const title = document.createElement('h2');
      title.textContent = kind === 'query' ? '검색 결과가 없습니다.' : '등록된 솔루션이 없습니다.';
      const description = document.createElement('p');
      description.textContent = kind === 'query' ? '다른 검색어로 검색하거나 전체 솔루션을 확인해 보세요.' : '다른 카테고리 또는 전체 솔루션을 확인해 보세요.';
      empty.append(title, description);
      if (kind !== 'all') {
        const link = document.createElement('a');
        link.className = 'ms-results-reset';
        link.href = '/search';
        link.textContent = '전체 솔루션 보기';
        empty.appendChild(link);
      }
      posts.appendChild(empty);
    }
  }
  document.documentElement.classList.add('ms-nav-ready');
  setOpen(false, false);
})();

// Extract only list metadata. Never mutate the full post or Blogger widgets.
(function () {
  if (document.body.id === 'layout') return;
  const cleanText = function (value) { return String(value || '').replace(/\s+/g, ' ').trim(); };
  const imageUrl = function (value) {
    if (!value) return '';
    try {
      const url = new URL(value, document.baseURI);
      return /^(https?:)$/.test(url.protocol) ? url.href : '';
    } catch (_) { return ''; }
  };
  const excluded = '.app-detail, .app-icon, .app-category, .app-pricing, .app-developer, .app-platform, .app-visit, img, picture, svg, video, audio, iframe, object, embed, script, style, noscript, button, input, [hidden]';
  const getText = function (node) {
    if (!node) return '';
    const copy = node.cloneNode(true);
    copy.querySelectorAll(excluded).forEach(function (element) { element.remove(); });
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const parts = [];
    while (walker.nextNode()) parts.push(walker.currentNode.nodeValue);
    return cleanText(parts.join(' '));
  };
  document.querySelectorAll('.ms-catalog #Blog1 .ms-card').forEach(function (card) {
    const source = card.querySelector('.ms-card-source');
    const description = card.querySelector('.ms-card-description');
    const pricing = card.querySelector('.ms-card-pricing');
    const icon = card.querySelector('.ms-card-icon');
    const title = card.querySelector('.post-title');
    const name = cleanText(title && title.textContent) || '솔루션';
    const link = card.querySelector('.ms-card-link');
    if (link) link.setAttribute('aria-label', name + ' 상세보기');
    if (icon) icon.setAttribute('aria-label', name + ' 상세보기');
    let img = icon && icon.querySelector('img');
    if (source) {
      const summary = source.querySelector('.app-summary') || source;
      const explicitLogo = summary.querySelector('img.app-icon, .app-icon img');
      const explicitDescription = summary.querySelector('.app-description');
      const explicitPrice = summary.querySelector('.app-pricing');
      const text = getText(explicitDescription) || getText(summary) || cleanText(description && description.textContent);
      if (description) { description.textContent = text; description.hidden = !text; }
      if (pricing && explicitPrice) {
        const price = getText(explicitPrice);
        pricing.textContent = price;
        pricing.hidden = !price;
      }
      if (icon && explicitLogo) {
        const url = imageUrl(explicitLogo.getAttribute('src'));
        if (img) img.remove();
        img = null;
        if (url) {
          img = document.createElement('img');
          img.alt = ''; img.width = 64; img.height = 64; img.loading = 'lazy';
          img.src = url;
          icon.appendChild(img);
        }
      }
      source.remove();
    }
    if (img) {
      const sync = function () { img.hidden = img.complete && img.naturalWidth === 0; };
      img.addEventListener('error', function () { img.hidden = true; });
      img.addEventListener('load', function () { img.hidden = false; });
      sync();
    }
  });
})();

// Phase 04: enhance only explicitly structured solution details.
// Move existing nodes, rather than reconstructing user HTML or Blogger data.
(function () {
  if (document.body.id === 'layout') return;
  document.querySelectorAll('.ms-shell:not(.ms-catalog) #Blog1 .post:not(.ms-card)').forEach(function (post) {
    const body = Array.from(post.children).find(function (node) { return node.classList.contains('post-body'); });
    const title = Array.from(post.children).find(function (node) { return node.classList.contains('post-title'); });
    const summary = body && body.querySelector('.app-summary');
    if (!summary || !title || summary.closest('.app-detail') || post.classList.contains('ms-detail-enhanced')) return;
    const profile = document.createElement('div');
    profile.className = 'ms-detail-profile';
    const copy = document.createElement('div');
    copy.className = 'ms-detail-copy';
    const logo = summary.querySelector('img.app-icon, .app-icon img');
    if (logo) {
      // Preserve a normal image link if it contains only the logo.
      const anchor = logo.parentElement;
      const logoNode = anchor && anchor.tagName === 'A' && anchor.children.length === 1 && !anchor.textContent.trim() ? anchor : logo;
      const logoBox = document.createElement('div');
      logoBox.className = 'ms-detail-logo';
      logoBox.appendChild(logoNode);
      profile.appendChild(logoBox);
      profile.classList.add('ms-has-logo');
      const syncLogo = function () {
        const broken = logo.complete && logo.naturalWidth === 0;
        logo.hidden = broken;
        logoBox.hidden = broken;
        profile.classList.toggle('ms-has-logo', !broken);
      };
      logo.addEventListener('error', syncLogo);
      logo.addEventListener('load', syncLogo);
      syncLogo();
    }
    copy.appendChild(title);
    while (summary.firstChild) copy.appendChild(summary.firstChild);
    // Detail 01: preserve the authored developer node and existing title/description.
    const developer = Array.from(copy.children).find(function (node) { return node.classList.contains('app-developer'); });
    const description = Array.from(copy.children).find(function (node) { return node.classList.contains('app-description'); });
    if (developer) {
      if (description) description.after(developer);
      else title.after(developer);
      if (!developer.textContent.trim() && !developer.children.length) developer.hidden = true;
    }
    profile.appendChild(copy);
    summary.appendChild(profile);
    // Keep existing destination and text; do not create an invented external URL.
    const visit = body.querySelector('a.app-visit[href]');
    if (visit) {
      try {
        const raw = visit.getAttribute('href').trim();
        const url = new URL(raw, document.baseURI);
        if (/^https?:\/\//i.test(raw) && /^https?:$/.test(url.protocol)) {
          const oldParent = visit.parentElement;
          const actions = document.createElement('div');
          actions.className = 'ms-detail-actions';
          actions.appendChild(visit);
          // Lucide external-link (v0.468.0); only a UI icon, never an app logo.
          if (!visit.querySelector('svg, img')) {
            const ns = 'http://www.w3.org/2000/svg';
            const icon = document.createElementNS(ns, 'svg');
            Object.entries({viewBox: '0 0 24 24', width: '16', height: '16', fill: 'none', stroke: 'currentColor', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false', class: 'ms-visit-icon'}).forEach(function (entry) { icon.setAttribute(entry[0], entry[1]); });
            ['M15 3h6v6', 'M10 14 21 3', 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'].forEach(function (d) {
              const path = document.createElementNS(ns, 'path'); path.setAttribute('d', d); icon.appendChild(path);
            });
            visit.appendChild(icon);
          }
          if (!visit.textContent.trim() && !visit.hasAttribute('aria-label') && !visit.hasAttribute('aria-labelledby') && !visit.querySelector('img[alt]')) visit.setAttribute('aria-label', '공식 사이트 방문');
          if (visit.target === '_blank') visit.relList.add('noopener');
          profile.appendChild(actions);
          profile.classList.add('ms-has-actions');
          if (oldParent && oldParent.tagName === 'P' && !oldParent.children.length && !oldParent.textContent.trim()) oldParent.remove();
        }
      } catch (_) { /* Leave the original link intact if it cannot be parsed. */ }
    }
    // Detail 02: present only authored product facts; retain native footer labels.
    const info = document.createElement('dl');
    info.className = 'ms-product-info';
    info.setAttribute('aria-label', '제품 정보');
    const addFact = function (className, label, fallback) {
      const nodes = Array.from(copy.children).filter(function (node) { return node.classList.contains(className) && !node.hidden; });
      const values = nodes.filter(function (node) { return node.textContent.trim(); });
      nodes.filter(function (node) { return !node.textContent.trim() && !node.children.length; }).forEach(function (node) { node.hidden = true; });
      if (!values.length && !fallback) return;
      const item = document.createElement('div'); item.className = 'ms-product-fact';
      const term = document.createElement('dt'); term.textContent = label;
      const value = document.createElement('dd');
      if (values.length) {
        values.forEach(function (node, index) {
          if (index) value.appendChild(document.createTextNode(', '));
          value.appendChild(node);
        });
      } else { value.textContent = fallback; }
      item.appendChild(term); item.appendChild(value); info.appendChild(item);
    };
    const footer = Array.from(post.children).find(function (node) { return node.classList.contains('post-footer'); });
    const labels = footer ? Array.from(footer.querySelectorAll('.post-labels a[rel="tag"]')).map(function (node) { return node.textContent.trim(); }).filter(Boolean) : [];
    addFact('app-pricing', '가격 유형', '');
    addFact('app-category', '카테고리', Array.from(new Set(labels)).join(', '));
    addFact('app-platform', '지원 환경', '');
    if (info.children.length) profile.after(info);
    const back = document.createElement('a');
    back.className = 'ms-detail-back';
    back.href = '/search';
    back.textContent = '← 전체 솔루션';
    post.insertBefore(back, post.firstChild);
    post.classList.add('ms-detail-enhanced');
  });
})();
