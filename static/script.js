(function () {
  // A module's row opens its page. On wide screens its note also slides out while
  // you point at the row or focus it, one note at a time.
  var items = [].slice.call(document.querySelectorAll('.mod'));
  var wait;

  function show(li) { items.forEach(function (x) { x.classList.toggle('open', x === li); }); }

  items.forEach(function (li) {
    li.addEventListener('focusin', function () { clearTimeout(wait); show(li); });
    li.addEventListener('pointerover', function (e) {
      if (e.pointerType !== 'mouse') return;
      clearTimeout(wait);
      if (!li.classList.contains('open')) wait = setTimeout(show, 110, li);
    });
    li.addEventListener('pointerleave', function () { clearTimeout(wait); });
  });
  if (items.length) show(items[0]);

  // Mark the page tab for the section being read.
  var tabs = [].slice.call(document.querySelectorAll('.tabs a[href^="#"]'));
  if ('IntersectionObserver' in window) {
    var seen = {};
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { seen[e.target.id] = e.isIntersecting; });
      tabs.forEach(function (a) {
        if (seen[a.hash.slice(1)]) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
      });
    }, { rootMargin: '-45% 0px -54% 0px' });
    tabs.forEach(function (a) { io.observe(document.querySelector(a.hash)); });
  }
})();

// Sections below the first screen fade in once, as you reach them, on pages whose
// <body> has the class "fades". The observer itself hides them, so if it can't
// run, every section simply shows.
(function () {
  if (!document.body.classList.contains('fades') || !('IntersectionObserver' in window)) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  function arrive(el) {
    el.classList.remove('later');
    el.classList.add('arrive');
  }
  // The top margin counts everything above the screen as reached, so jumping
  // down the page never leaves a hidden section behind.
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting && e.boundingClientRect.top >= window.innerHeight) { e.target.classList.add('later'); return; }
      if (e.target.classList.contains('later')) arrive(e.target);
      io.unobserve(e.target);
    });
  }, { rootMargin: '100000px 0px -70px 0px' });
  document.querySelectorAll('main section, .foot').forEach(function (el) { io.observe(el); });

  // Keyboard focus never lands on something still hidden.
  document.addEventListener('focusin', function (e) {
    var el = e.target.closest && e.target.closest('.later');
    if (el) arrive(el);
  });
})();

// The sign-up form posts to the email service named in its action. With scripts on
// it's sent from here, so the answer shows in the card. If a content blocker stops
// that, the browser posts the form itself and the service shows its own page.
var join = document.querySelector('.join');
if (join) join.addEventListener('submit', function (e) {
  e.preventDefault();
  if (join.classList.contains('busy')) return;
  var say = join.querySelector('.join-m'), button = join.querySelector('button'), label = button.textContent;
  var field = join.elements.email_address, stop = new AbortController(), late = setTimeout(function () { stop.abort(); }, 15000);

  function answer(text, done) {
    clearTimeout(late);
    join.classList.remove('busy');
    button.textContent = label;
    field.setAttribute('aria-invalid', String(!done));
    say.textContent = text;
    if (done) { join.classList.add('done'); say.focus(); }
  }
  var again = 'Something went wrong and I can’t tell if you’re signed up. Please try again in a minute.';

  join.classList.add('busy');
  button.textContent = 'Sending…';
  say.textContent = '';
  fetch(join.action, { method: 'POST', body: new FormData(join), headers: { Accept: 'application/json' }, signal: stop.signal }).then(function (r) {
    return r.ok ? r.json() : {};
  }).then(function (d) {
    if (d.status === 'success') answer('Check your inbox. I’ve sent an email to ' + field.value + '. Click the button in it to start getting the newsletter. If you can’t find it, look in your spam folder.', true);
    // The service wants to check there's a person here, on a page of its own.
    else if (d.status === 'quarantined' && /^https:/.test(d.url)) location.href = d.url;
    else if (d.errors && (d.errors.fields || []).indexOf('email_address') > -1) { answer('That email address didn’t work. Please check it and try again.'); field.focus(); }
    else answer(again);
  }).catch(function (err) {
    if (err.name !== 'TypeError') answer(again);
    else if (navigator.onLine) { clearTimeout(late); join.submit(); }
    else answer('You seem to be offline. Please try again once you’re connected.');
  });
});
// Coming back to the page with the browser's Back button finds the form ready again.
window.addEventListener('pageshow', function (e) { if (e.persisted && join && join.classList.contains('busy')) location.reload(); });
