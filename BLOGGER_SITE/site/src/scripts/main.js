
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

// Recover from missing or broken card images, including cached failures.
(function () {
  document.querySelectorAll('.ms-card-icon img').forEach(function (img) {
    const sync = function () { img.hidden = img.complete && img.naturalWidth === 0; };
    img.addEventListener('error', function () { img.hidden = true; });
    img.addEventListener('load', function () { img.hidden = false; });
    sync();
  });
})();
