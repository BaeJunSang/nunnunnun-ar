// r58 (12/14): visit counting by entry point, so the plan can tell the audience from the friends.
//   src=card  - the QR on the postcard back (the friend who got the card in the mail)
//   src=lobby - the QR on the lobby poster (the audience on the day)
//   no src    - anything else (the one-pager, a shared link)
// The entry is kept in sessionStorage so the hub page counts under the same entry as the AR page.
// Nothing is sent until GC is set to a GoatCounter endpoint, e.g. 'https://nunnunnun.goatcounter.com/count'.
(() => {
  const GC = '';
  let src = new URLSearchParams(location.search).get('src');
  try { if (src) sessionStorage.setItem('nnn_src', src); else src = sessionStorage.getItem('nnn_src'); } catch { /* private mode: count as none */ }
  src = /^[a-z]{1,12}$/.test(src || '') ? src : 'none';
  const page = /\/proto\/globe\.html$/.test(location.pathname) ? 'hub' : 'ar';
  window.nnnCount = (name) => { try { window.goatcounter?.count?.({ path: `${name}/${src}`, title: name, event: true }); } catch { /* counting must never break the page */ } };
  if (!GC) return;
  window.goatcounter = { no_onload: true };
  const s = document.createElement('script');
  s.async = true; s.dataset.goatcounter = GC; s.src = 'https://gc.zgo.at/count.js';
  s.onload = () => { try { window.goatcounter.count({ path: `${page}/${src}`, title: page }); } catch { /* ignore */ } };
  document.head.appendChild(s);
})();
