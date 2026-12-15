// Favorite 01: versioned, origin-local storage. No DOM rendering or network requests.
(function () {
  'use strict';
  if (document.body && document.body.id === 'layout') return;
  const KEY = 'millim.favorites.v1';
  const VERSION = 1;
  const fail = error => ({ok: false, error});
  const good = value => ({ok: true, ...value});
  const text = (value, max) => typeof value === 'string' && value.trim().length <= max ? value.trim() : '';
  const idOf = value => text(value, 128);
  const link = (value, internal) => {
    if (typeof value !== 'string' || !value.trim() || value.length > 4096) return '';
    try {
      const url = new URL(value, window.location.origin + '/');
      if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) return '';
      if (internal) {
        if (url.origin !== window.location.origin || url.pathname.startsWith('//')) return '';
        // Blogger mobile and tracking query parameters do not identify a new post.
        return url.pathname;
      }
      return url.href;
    } catch (_) { return ''; }
  };
  const normalize = (record, savedAt) => {
    if (!record || typeof record !== 'object' || Array.isArray(record)) return null;
    const id = idOf(record.id), title = text(record.title, 512), url = link(record.url, true);
    if (!id || !title || !url || typeof savedAt !== 'string' || !Number.isFinite(Date.parse(savedAt))) return null;
    return {id, title, url, icon: link(record.icon, false), description: text(record.description, 2048), pricing: text(record.pricing, 128), savedAt: new Date(savedAt).toISOString()};
  };
  const storage = () => {
    try { return good({store: window.localStorage}); }
    catch (_) { return fail('STORAGE_UNAVAILABLE'); }
  };
  const read = () => {
    const access = storage();
    if (!access.ok) return access;
    let raw;
    try { raw = access.store.getItem(KEY); }
    catch (_) { return fail('STORAGE_UNAVAILABLE'); }
    if (raw === null) return good({items: []});
    let data;
    try { data = JSON.parse(raw); }
    catch (_) { return fail('CORRUPT_DATA'); }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return fail('CORRUPT_DATA');
    if (data.version !== VERSION) return fail('UNSUPPORTED_VERSION');
    if (!Array.isArray(data.favorites)) return fail('CORRUPT_DATA');
    const ids = new Set(), urls = new Set(), items = [];
    for (const record of data.favorites) {
      const item = normalize(record, record && record.savedAt);
      if (!item || ids.has(item.id) || urls.has(item.url)) return fail('CORRUPT_DATA');
      ids.add(item.id); urls.add(item.url); items.push(item);
    }
    return good({items});
  };
  const write = items => {
    const access = storage();
    if (!access.ok) return access;
    try { access.store.setItem(KEY, JSON.stringify({version: VERSION, favorites: items})); }
    catch (error) {
      return fail(error && ['QuotaExceededError', 'NS_ERROR_DOM_QUOTA_REACHED'].includes(error.name) ? 'QUOTA_EXCEEDED' : 'WRITE_FAILED');
    }
    return good({items});
  };
  const list = () => read();
  const has = id => {
    const key = idOf(id);
    if (!key) return fail('INVALID_ID');
    const current = read();
    return current.ok ? good({saved: current.items.some(item => item.id === key)}) : current;
  };
  const count = () => {
    const current = read();
    return current.ok ? good({count: current.items.length}) : current;
  };
  const addTo = (current, record) => {
    const item = normalize(record, new Date().toISOString());
    if (!item) return fail('INVALID_RECORD');
    if (current.items.some(existing => existing.id === item.id)) return good({saved: true, changed: false, items: current.items});
    if (current.items.some(existing => existing.url === item.url)) return fail('URL_CONFLICT');
    const result = write([item, ...current.items]);
    return result.ok ? good({saved: true, changed: true, items: result.items}) : result;
  };
  const removeFrom = (current, id) => {
    const items = current.items.filter(item => item.id !== id);
    if (items.length === current.items.length) return good({saved: false, changed: false, items});
    const result = write(items);
    return result.ok ? good({saved: false, changed: true, items: result.items}) : result;
  };
  const add = record => {
    const current = read();
    return current.ok ? addTo(current, record) : current;
  };
  const remove = id => {
    const key = idOf(id);
    if (!key) return fail('INVALID_ID');
    const current = read();
    return current.ok ? removeFrom(current, key) : current;
  };
  const toggle = record => {
    const id = idOf(record && record.id);
    if (!id) return fail('INVALID_ID');
    const current = read();
    if (!current.ok) return current;
    return current.items.some(item => item.id === id) ? removeFrom(current, id) : addTo(current, record);
  };
  // No data is written at startup. UI is introduced separately in Favorite 02.
  window.MillimFavorites = Object.freeze({list, has, count, add, remove, toggle});
})();
