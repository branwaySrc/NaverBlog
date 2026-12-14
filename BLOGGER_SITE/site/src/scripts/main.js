
    window.setTimeout(function() {
        document.body.className = document.body.className.replace('loading', '');
      }, 10);
  
// Progressive navigation enhancement; no effect on post data or native widgets.
(function () {
  const menu = document.getElementById('ms-menu-toggle');
  const sidebar = document.getElementById('ms-sidebar');
  const closeMenu = document.getElementById('ms-close-menu');
  if (!menu || !sidebar) return;
  const mobile = window.matchMedia('(max-width: 1023px)');
  const setOpen = function (open, restore) {
    sidebar.classList.toggle('ms-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? '메뉴 닫기' : '메뉴';
    if (open && mobile.matches) {
      const first = closeMenu || sidebar.querySelector('a, input, button');
      if (first) first.focus();
    } else if (restore && mobile.matches) menu.focus();
  };
  menu.addEventListener('click', function () { setOpen(!sidebar.classList.contains('ms-open'), true); });
  if (closeMenu) closeMenu.addEventListener('click', function () { setOpen(false, true); });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && sidebar.classList.contains('ms-open')) setOpen(false, true);
  });
  document.addEventListener('click', function (event) {
    if (mobile.matches && sidebar.classList.contains('ms-open') && !sidebar.contains(event.target) && !menu.contains(event.target)) setOpen(false, false);
  });
  if (mobile.addEventListener) mobile.addEventListener('change', function () { setOpen(false, false); });
  else mobile.addListener(function () { setOpen(false, false); });
  const current = new URL(window.location.href);
  const normalize = function (url) {
    const value = new URL(url, current.href);
    value.searchParams.delete('m');
    value.searchParams.delete('max-results');
    return value.pathname.replace(/\/$/, '') + '?' + value.searchParams.toString();
  };
  sidebar.querySelectorAll('a.ms-nav-link, #Label1 a').forEach(function (link) {
    if (normalize(link.href) === normalize(current.href)) link.setAttribute('aria-current', 'page');
  });
  sidebar.querySelectorAll('#Label1 li > span:first-child').forEach(function (label) { label.setAttribute('aria-current', 'page'); });
  const input = sidebar.querySelector('input[name="q"]');
  if (input) input.value = current.searchParams.get('q') || '';
  document.documentElement.classList.add('ms-nav-ready');
})();

// Extract only list metadata. Never mutate the full post or Blogger widgets.
(function () {
  const cleanText = function (value) { return String(value || '').replace(/\s+/g, ' ').trim(); };
  const imageUrl = function (value) {
    if (!value) return '';
    try {
      const url = new URL(value, document.baseURI);
      return /^(https?:)$/.test(url.protocol) ? url.href : '';
    } catch (_) { return ''; }
  };
  const excluded = '.app-detail, .app-icon, .app-category, .app-pricing, .app-visit, img, picture, svg, video, audio, iframe, object, embed, script, style, noscript, button, input, [hidden]';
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
          copy.appendChild(actions);
          if (oldParent && oldParent.tagName === 'P' && !oldParent.children.length && !oldParent.textContent.trim()) oldParent.remove();
        }
      } catch (_) { /* Leave the original link intact if it cannot be parsed. */ }
    }
    const back = document.createElement('a');
    back.className = 'ms-detail-back';
    back.href = '/search';
    back.textContent = '← 전체 솔루션';
    post.insertBefore(back, post.firstChild);
    post.classList.add('ms-detail-enhanced');
  });
})();
