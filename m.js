(function () {
  // Keep a copy on the phone, so the menu opens on a weak or dropped network next time.
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(function () {});
  var off = document.getElementById('off');
  function net() { off.hidden = navigator.onLine !== false; }
  addEventListener('online', net); addEventListener('offline', net); net();
  // Highlight the category being read.
  var nav = document.querySelector('nav'), links = [].slice.call(nav.children), t = 0;
  function mark() {
    t = 0; var cur = links[0];
    links.forEach(function (a) { if (document.getElementById(a.hash.slice(1)).getBoundingClientRect().top < 90) cur = a; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = links[links.length - 1];
    if (cur.className === 'on') return;
    links.forEach(function (a) { a.className = a === cur ? 'on' : ''; });
    nav.scrollLeft = cur.offsetLeft - (nav.clientWidth - cur.offsetWidth) / 2;
  }
  addEventListener('scroll', function () { if (!t) t = requestAnimationFrame(mark); }, { passive: true }); mark();
})();
