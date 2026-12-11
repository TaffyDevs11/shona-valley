/* =========================================================
   Shona Valley Associates — site runtime
   Layout injection, loader, page transitions, smooth scroll,
   light/dark theme, English/Shona language, reveal effects,
   FAQ, forms. No build step: works as-is on GitHub Pages.
   ========================================================= */
(function () {
  "use strict";

  var doc = document.documentElement;
  var body = document.body;
  var BASE = body.getAttribute("data-base") || "";
  var PAGE = body.getAttribute("data-page") || "";
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var EMAIL = "shonavalleyassociates@gmail.com";
  var FACEBOOK = "https://www.facebook.com/share/1H8KXwDcVG/?mibextid=wwXIfr";

  /* ---------------- Icons ---------------- */
  var P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
    moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.4 8.3-8 9-4.6-.7-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.6-3.6 3.3-5.5 6.5-5.5s5.9 1.9 6.5 5.5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.6c2.4.2 4 1.8 4.5 4.4"/>',
    helmet: '<path d="M3 17h18M5 17v-3a7 7 0 0 1 14 0v3M10 7.2V5h4v2.2"/>',
    cart: '<path d="M3 4h2l2.4 11h10.8L21 7H6.2"/><circle cx="9.5" cy="19.5" r="1.5"/><circle cx="17.5" cy="19.5" r="1.5"/>',
    home: '<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-5h4v5"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M16 7l3 3M14 9l2 2"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
    car: '<path d="M5 16l1.5-5.5A2 2 0 0 1 8.4 9h7.2a2 2 0 0 1 1.9 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7" cy="18" r=".5"/><circle cx="17" cy="18" r=".5"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    doc: '<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8l-5-5z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
    scale: '<path d="M12 3v18M5 21h14M6 7h12M6 7l-3 7a3 3 0 0 0 6 0L6 7zM18 7l-3 7a3 3 0 0 0 6 0l-3-7z"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    fb: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v7h4v-7h3l1-4h-4V8z"/>',
    wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M16 13h2M3 10h18M6 6l9-3 2 3"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    alert: '<path d="M12 3l10 18H2L12 3z"/><path d="M12 10v5M12 18v.01"/>',
    hammer: '<path d="M14 6l4 4M3 21l9-9M11 4l6 6 3-3-6-6-3 3z"/>',
    list: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z"/>',
    truck: '<path d="M2 6h12v10H2zM14 10h4l3 3v3h-7"/><circle cx="6" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    flag: '<path d="M5 21V4M5 4h12l-2 4 2 4H5"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    bell: '<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9z"/><path d="M10 20a2 2 0 0 0 4 0"/>',
    logout: '<path d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4M10 16l-4-4 4-4M6 12h11"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 20h16"/>',
    message: '<path d="M4 5h16v11H9l-5 4V5z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'
  };
  function icon(name, cls) {
    return '<svg class="' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }
  function hydrateIcons(root) {
    (root || document).querySelectorAll("i[data-icon]").forEach(function (el) {
      var tmp = document.createElement("span");
      tmp.innerHTML = icon(el.getAttribute("data-icon"), el.className);
      el.replaceWith(tmp.firstChild);
    });
  }

  /* ---------------- i18n ---------------- */
  var DICT = window.SV_SN || {};
  var lang = localStorage.getItem("sv-lang") === "sn" ? "sn" : "en";

  function t(key, fallback) {
    if (lang === "sn" && DICT[key]) return DICT[key];
    return fallback != null ? fallback : key;
  }
  function applyLang(root) {
    var scope = root || document;
    scope.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.en == null) el.dataset.en = el.innerHTML;
      var k = el.getAttribute("data-i18n");
      el.innerHTML = lang === "sn" && DICT[k] ? DICT[k] : el.dataset.en;
    });
    ["placeholder", "aria-label", "title"].forEach(function (attr) {
      var a = "data-i18n-" + (attr === "aria-label" ? "aria" : attr === "placeholder" ? "ph" : "title");
      scope.querySelectorAll("[" + a + "]").forEach(function (el) {
        var store = "en" + attr.replace(/[^a-z]/g, "");
        if (el.dataset[store] == null) el.dataset[store] = el.getAttribute(attr) || "";
        var k = el.getAttribute(a);
        el.setAttribute(attr, lang === "sn" && DICT[k] ? DICT[k] : el.dataset[store]);
      });
    });
    doc.lang = lang === "sn" ? "sn" : "en";
    document.querySelectorAll(".lang-switch").forEach(function (sw) {
      sw.setAttribute("data-lang", lang);
      sw.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    });
  }
  function setLang(next) {
    if (next === lang) return;
    lang = next;
    localStorage.setItem("sv-lang", lang);
    doc.classList.add("lang-swap");
    setTimeout(function () {
      applyLang();
      splitStatements();
      document.dispatchEvent(new CustomEvent("sv:lang", { detail: lang }));
      requestAnimationFrame(function () { doc.classList.remove("lang-swap"); });
    }, 220);
  }

  /* ---------------- Theme ---------------- */
  function setTheme(th) {
    doc.setAttribute("data-theme", th);
    localStorage.setItem("sv-theme", th);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", th === "dark" ? "#0b1610" : "#faf8f0");
    document.dispatchEvent(new CustomEvent("sv:theme", { detail: th }));
  }
  function toggleTheme() {
    var next = doc.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if (document.startViewTransition && !reduceMotion) {
      document.startViewTransition(function () { setTheme(next); });
    } else setTheme(next);
  }

  /* ---------------- Layout ---------------- */
  var NAV = [
    ["services", "services.html", "Services"],
    ["how", "how-we-work.html", "How We Work"],
    ["trust", "trust.html", "Trust"],
    ["suppliers", "suppliers.html", "Suppliers"],
    ["about", "about.html", "About"],
    ["faq", "faq.html", "FAQs"]
  ];

  function toolsHTML() {
    return (
      '<div class="lang-switch" data-lang="en" role="group" aria-label="Language">' +
      '<span class="lang-thumb"></span>' +
      '<button type="button" data-lang="en" aria-pressed="true" title="English">EN</button>' +
      '<button type="button" data-lang="sn" aria-pressed="false" title="ChiShona">SN</button>' +
      "</div>" +
      '<button class="icon-btn theme-toggle" type="button" aria-label="Toggle light or dark theme" data-i18n-aria="ui.theme">' + icon("moon", "i-moon") + icon("sun", "i-sun") + "</button>"
    );
  }

  function buildHeader() {
    var links = NAV.map(function (n) {
      var cur = PAGE === n[0] ? ' aria-current="page"' : "";
      var key = n[0] === "trust" ? "nav.trustShort" : "nav." + n[0];
      return '<li><a href="' + BASE + n[1] + '"' + cur + ' data-i18n="' + key + '">' + n[2] + "</a></li>";
    }).join("");
    var mLinks = [["home", "index.html", "Home"]].concat(NAV.map(function (n) { return n[0] === "trust" ? ["trust", n[1], "Trust &amp; Verification"] : n; })).concat([["contact", "contact.html", "Contact"], ["portal", "portal/index.html", "Client sign in"]]).map(function (n) {
      return '<li><a href="' + BASE + n[1] + '"><span data-i18n="nav.' + n[0] + '">' + n[2] + "</span>" + icon("arrow") + "</a></li>";
    }).join("");

    var h = document.createElement("header");
    h.className = "site-header";
    h.innerHTML =
      '<div class="container nav">' +
      '<a class="brand" href="' + BASE + 'index.html" aria-label="Shona Valley Associates — home">' +
      '<span class="brand-mark"><img src="' + BASE + 'assets/img/logo-mark.png" alt="" width="44" height="44"></span>' +
      '<span class="brand-text"><span class="brand-name"><b>Shona</b> Valley</span><span class="brand-sub">Associates</span></span></a>' +
      '<nav aria-label="Main"><ul class="nav-links">' + links + "</ul></nav>" +
      '<div class="nav-tools">' + toolsHTML() +
      '<a class="icon-btn" href="' + BASE + 'portal/index.html" aria-label="Sign in to your portal" data-i18n-aria="nav.portal" title="Portal sign in">' + icon("lock") + "</a>" +
      '<a class="btn btn--gold btn--sm nav-cta" href="' + BASE + 'contact.html"><span data-i18n="cta.consult">Request a consultation</span></a>' +
      '<button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span><span></span><span></span></span></button>' +
      "</div></div>";
    body.prepend(h);

    var mm = document.createElement("div");
    mm.className = "mobile-menu";
    mm.id = "mobile-menu";
    mm.setAttribute("aria-hidden", "true");
    mm.innerHTML = '<ul>' + mLinks + '</ul><div class="mm-foot"><a class="btn btn--gold btn--block" href="' + BASE + 'contact.html"><span data-i18n="cta.consult">Request a consultation</span></a><p class="small" style="color:rgba(234,227,213,.6);margin:0">' + EMAIL + "</p></div>";
    h.after(mm);

    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.setAttribute("data-i18n", "ui.skip");
    skip.textContent = "Skip to content";
    body.prepend(skip);
  }

  function buildFooter() {
    var f = document.createElement("footer");
    f.className = "site-footer";
    var y = new Date().getFullYear();
    f.innerHTML =
      '<div class="container">' +
      '<div class="foot-top">' +
      '<div class="foot-brand"><a class="brand" href="' + BASE + 'index.html"><span class="brand-mark"><img src="' + BASE + 'assets/img/logo-mark.png" alt="" width="44" height="44"></span><span class="brand-text"><span class="brand-name"><b>Shona</b> Valley</span><span class="brand-sub">Associates (Pvt) Ltd</span></span></a>' +
      '<p data-i18n="foot.about">Independent construction project management and property oversight in Zimbabwe — for clients at home and across the diaspora.</p>' +
      '<div class="socials"><a href="' + FACEBOOK + '" target="_blank" rel="noopener" aria-label="Facebook">' + icon("fb") + '</a><a href="mailto:' + EMAIL + '" aria-label="Email">' + icon("mail") + "</a></div></div>" +
      '<div><h5 data-i18n="foot.company">Company</h5><ul>' +
      '<li><a href="' + BASE + 'about.html" data-i18n="nav.about">About</a></li>' +
      '<li><a href="' + BASE + 'how-we-work.html" data-i18n="nav.how">How We Work</a></li>' +
      '<li><a href="' + BASE + 'trust.html" data-i18n="nav.trust">Trust &amp; Verification</a></li>' +
      '<li><a href="' + BASE + 'faq.html" data-i18n="nav.faq">FAQs</a></li></ul></div>' +
      '<div><h5 data-i18n="foot.services">Services</h5><ul>' +
      '<li><a href="' + BASE + 'services.html#project" data-i18n="svc.project.t">Project management</a></li>' +
      '<li><a href="' + BASE + 'services.html#procurement" data-i18n="svc.proc.t">Procurement</a></li>' +
      '<li><a href="' + BASE + 'services.html#property" data-i18n="svc.prop.t">Property management</a></li>' +
      '<li><a href="' + BASE + 'suppliers.html" data-i18n="nav.suppliers">Suppliers</a></li></ul></div>' +
      '<div><h5 data-i18n="foot.contact">Get in touch</h5><ul>' +
      '<li><a href="mailto:' + EMAIL + '">' + EMAIL + "</a></li>" +
      '<li data-i18n="foot.loc">Harare, Zimbabwe</li>' +
      '<li><a href="' + BASE + 'contact.html" data-i18n="cta.consult">Request a consultation</a></li>' +
      '<li><a href="' + BASE + 'portal/index.html" data-i18n="nav.portal">Client sign in</a></li></ul></div>' +
      "</div>" +
      '<div class="foot-big" aria-hidden="true">SHONA VALLEY</div>' +
      '<div class="foot-bottom"><span>© ' + y + ' Shona Valley Associates (Private) Limited. <span data-i18n="foot.rights">All rights reserved.</span></span>' +
      '<span><a href="' + BASE + 'terms.html" data-i18n="nav.terms">Terms</a> · <a href="' + BASE + 'privacy.html" data-i18n="nav.privacy">Privacy</a> · <span data-i18n="foot.motto">Your Project. Your Resources. Your Control.</span></span></div>' +
      "</div>";
    body.appendChild(f);
  }

  function buildChrome() {
    var wipe = document.createElement("div");
    wipe.className = "page-wipe";
    wipe.innerHTML = '<img src="' + BASE + 'assets/img/logo-mark.png" alt="">';
    body.appendChild(wipe);

    var prog = document.createElement("div");
    prog.className = "scroll-progress";
    body.appendChild(prog);

    var top = document.createElement("button");
    top.className = "to-top";
    top.type = "button";
    top.setAttribute("aria-label", "Back to top");
    top.innerHTML = '<svg class="ring" viewBox="0 0 56 56"><circle cx="28" cy="28" r="26"/></svg>' + icon("up");
    body.appendChild(top);

    var toast = document.createElement("div");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    body.appendChild(toast);
    return { wipe: wipe, prog: prog, top: top, toast: toast };
  }

  var toastTimer;
  function showToast(msg) {
    var el = document.querySelector(".toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 3200);
  }

  /* ---------------- Loader ---------------- */
  function buildLoader() {
    var l = document.createElement("div");
    l.className = "loader";
    l.setAttribute("role", "status");
    l.setAttribute("aria-label", "Loading Shona Valley Associates");
    var rays = "";
    var angles = [-150, -125, -100, -80, -55, -30];
    angles.forEach(function (a, i) {
      var r = (a * Math.PI) / 180;
      var x1 = 120 + Math.cos(r) * 34, y1 = 62 + Math.sin(r) * 34;
      var x2 = 120 + Math.cos(r) * 54, y2 = 62 + Math.sin(r) * 54;
      rays += '<line class="ray" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '" style="animation-delay:' + (0.25 + i * 0.07) + 's"/>';
    });
    var word = "SHONA VALLEY".split("").map(function (ch, i) {
      return '<span class="' + (i < 5 ? "g" : "") + '" style="animation-delay:' + (0.5 + i * 0.045).toFixed(2) + 's">' + (ch === " " ? "&nbsp;" : ch) + "</span>";
    }).join("");
    l.innerHTML =
      '<div class="loader-inner">' +
      '<svg class="loader-art" viewBox="0 0 168 150" aria-hidden="true">' +
      '<path class="sun" d="M96 62a24 24 0 0 1 48 0"/>' + rays +
      '<path class="mtn" d="M58 92l22-30 8 10 6-6 18 26z"/>' +
      '<path class="hill h1" d="M10 132c40-30 90-40 150-34"/>' +
      '<path class="hill h2" d="M26 142c36-24 80-32 130-28"/>' +
      '<path class="hill h3" d="M46 150c30-16 66-22 108-20"/>' +
      "</svg>" +
      '<div class="loader-word">' + word + "</div>" +
      '<div class="loader-tag">Associates · Harare</div>' +
      '<div class="loader-bar"><i></i></div><div class="loader-pct">0%</div>' +
      "</div>";
    body.appendChild(l);
    return l;
  }

  function runLoader(done) {
    var l = buildLoader();
    var bar = l.querySelector(".loader-bar i");
    var pct = l.querySelector(".loader-pct");
    var start = performance.now();
    var minTime = reduceMotion ? 300 : 2100;
    var loaded = document.readyState === "complete";
    window.addEventListener("load", function () { loaded = true; });
    var p = 0;
    (function tick() {
      var now = performance.now();
      var elapsed = now - start;
      if (elapsed > 6000) loaded = true; // never trap visitors behind the loader
      var lin = Math.min(elapsed / minTime, loaded ? 1 : 0.92);
      p = lin >= 1 ? 1 : 1 - Math.pow(1 - lin, 2.2);
      bar.style.transform = "scaleX(" + p + ")";
      pct.textContent = Math.round(p * 100) + "%";
      if (p < 1) return nextFrame(tick);
      setTimeout(function () {
        l.classList.add("done");
        doc.classList.remove("preload");
        done();
        setTimeout(function () { l.remove(); }, 1100);
      }, 180);
    })();
  }

  // requestAnimationFrame pauses in hidden tabs; fall back to timers so the page never stalls.
  function nextFrame(fn) {
    if (document.hidden) return setTimeout(fn, 16);
    return requestAnimationFrame(fn);
  }

  /* ---------------- Page transitions ---------------- */
  function initTransitions(wipe) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      var href = a.getAttribute("href");
      if (!href || href.charAt(0) === "#" || a.target === "_blank" || a.hasAttribute("download") || /^(mailto|tel|https?):/i.test(href) && a.origin !== location.origin) return;
      var url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      if (reduceMotion) { location.href = url.href; return; }
      wipe.classList.remove("leave");
      wipe.classList.add("enter");
      setTimeout(function () { location.href = url.href; }, 560);
    });
    window.addEventListener("pageshow", function (e) {
      if (e.persisted) { wipe.className = "page-wipe"; doc.classList.remove("preload"); }
    });
  }

  /* ---------------- Smooth scroll ---------------- */
  var lenis = null;
  function initSmoothScroll(onScroll) {
    function fallback() {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    if (reduceMotion) return fallback();
    var s = document.createElement("script");
    s.src = "https://cdn.jsdelivr.net/npm/lenis@1.1.18/dist/lenis.min.js";
    s.async = true;
    s.onload = function () {
      try {
        lenis = new window.Lenis({ duration: 1.15, easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); }, smoothWheel: true });
        lenis.on("scroll", onScroll);
        (function raf(time) { lenis.raf(time); requestAnimationFrame(raf); })(performance.now());
        window.SV.lenis = lenis;
      } catch (err) { fallback(); }
    };
    s.onerror = fallback;
    document.head.appendChild(s);
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  function scrollToTarget(target) {
    if (lenis) lenis.scrollTo(target, { offset: -90 });
    else {
      var y = typeof target === "number" ? target : target.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: reduceMotion ? "auto" : "smooth" });
    }
  }

  /* ---------------- Reveal ---------------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal, .reveal-l, .reveal-scale, .split-line, .step, [data-reveal], .draw");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* Statement word-by-word lighting */
  function splitStatements() {
    document.querySelectorAll(".statement[data-split]").forEach(function (el) {
      var src = el.querySelector("[data-i18n]") || el;
      var text = src.textContent.trim();
      var target = el.querySelector(".words") || el;
      if (!el.querySelector(".words")) {
        target = document.createElement("span");
        target.className = "words";
        target.setAttribute("aria-hidden", "true");
        el.appendChild(target);
        src.classList.add("sr-text");
        src.style.cssText = "position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)";
      }
      target.innerHTML = text.split(/\s+/).map(function (w) { return '<span class="word">' + w + "</span>"; }).join(" ");
    });
    lightWords();
  }
  function lightWords() {
    document.querySelectorAll(".statement[data-split]").forEach(function (el) {
      var r = el.getBoundingClientRect();
      var vh = window.innerHeight;
      var prog = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      var words = el.querySelectorAll(".word");
      var n = Math.round(prog * words.length);
      words.forEach(function (w, i) { w.classList.toggle("lit", i < n); });
    });
  }

  /* Parallax */
  function parallax() {
    document.querySelectorAll("[data-parallax]").forEach(function (el) {
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0.1;
      var r = el.parentElement.getBoundingClientRect();
      var off = (r.top + r.height / 2 - window.innerHeight / 2) * speed;
      el.style.transform = "translate3d(0," + (-off).toFixed(1) + "px,0)";
    });
  }

  /* ---------------- Components ---------------- */
  function initFAQ() {
    document.querySelectorAll(".faq-q").forEach(function (q) {
      q.addEventListener("click", function () {
        var item = q.closest(".faq-item");
        var open = item.classList.toggle("open");
        q.setAttribute("aria-expanded", String(open));
      });
    });
    var cats = document.querySelector(".faq-cats");
    if (cats) {
      cats.addEventListener("click", function (e) {
        var b = e.target.closest("button");
        if (!b) return;
        cats.querySelectorAll("button").forEach(function (x) { x.setAttribute("aria-pressed", String(x === b)); });
        var c = b.dataset.cat;
        document.querySelectorAll(".faq-group").forEach(function (g) {
          g.style.display = c === "all" || g.dataset.cat === c ? "" : "none";
        });
      });
    }
  }

  function initForms() {
    document.querySelectorAll("form[data-validate]").forEach(function (form) {
      form.setAttribute("novalidate", "");
      function check(field) {
        var wrap = field.closest(".field") || field.closest(".consent");
        if (!wrap) return true;
        var ok = true;
        if (field.type === "checkbox") ok = !field.required || field.checked;
        else {
          var v = field.value.trim();
          if (field.required && !v) ok = false;
          if (ok && v && field.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
          if (ok && v && field.dataset.min) ok = v.length >= +field.dataset.min;
        }
        wrap.classList.toggle("err", !ok);
        field.setAttribute("aria-invalid", String(!ok));
        return ok;
      }
      form.querySelectorAll("input, select, textarea").forEach(function (f) {
        f.addEventListener("blur", function () { if (f.value || f.type === "checkbox") check(f); });
        f.addEventListener("input", function () { var w = f.closest(".err"); if (w) check(f); });
        f.addEventListener("change", function () { if (f.type === "checkbox") check(f); });
      });
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var fields = form.querySelectorAll("input:not(.hp input), select, textarea");
        var firstBad = null;
        fields.forEach(function (f) { if (!check(f) && !firstBad) firstBad = f; });
        if (firstBad) { firstBad.focus(); showToast(t("form.fix", "Please check the highlighted fields.")); return; }
        var hp = form.querySelector(".hp input");
        if (hp && hp.value) return; // spam trap
        var btn = form.querySelector("button[type=submit]");
        btn.classList.add("loading");
        btn.disabled = true;
        var endpoint = form.getAttribute("data-endpoint");
        var send = endpoint
          ? fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } }).then(function (r) { if (!r.ok) throw new Error("bad"); })
          : new Promise(function (res) { setTimeout(res, 1300); });
        send.then(function () {
          form.classList.add("sent");
          var ref = form.querySelector("[data-ref]");
          if (ref) ref.textContent = "SV-" + Date.now().toString(36).toUpperCase().slice(-6);
        }).catch(function () {
          form.classList.add("failed");
        }).finally(function () {
          btn.classList.remove("loading");
          btn.disabled = false;
        });
      });
      form.querySelectorAll("[data-reset]").forEach(function (b) {
        b.addEventListener("click", function () { form.classList.remove("sent", "failed"); form.reset(); });
      });
    });
  }

  function initClocks() {
    var els = document.querySelectorAll("[data-clock]");
    if (!els.length) return;
    function tick() {
      els.forEach(function (el) {
        var tz = el.getAttribute("data-clock");
        try {
          el.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz === "local" ? undefined : tz });
        } catch (e) { el.textContent = "--:--"; }
      });
    }
    tick();
    setInterval(tick, 15000);
    var lz = document.querySelector("[data-local-zone]");
    if (lz) { try { lz.textContent = Intl.DateTimeFormat().resolvedOptions().timeZone.replace(/_/g, " "); } catch (e) {} }
  }

  function initTOC() {
    var links = document.querySelectorAll(".toc a");
    if (!links.length) return;
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (a) { a.classList.remove("on"); });
          var a = map[en.target.id];
          if (a) a.classList.add("on");
        }
      });
    }, { rootMargin: "-20% 0px -70% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }

  /* ---------------- Boot ---------------- */
  function boot() {
    var isPortal = body.hasAttribute("data-portal");
    if (!isPortal) { buildHeader(); buildFooter(); }
    var chrome = buildChrome();
    hydrateIcons();
    applyLang();

    var header = document.querySelector(".site-header");
    var heroDark = document.querySelector(".hero, [data-dark-top]");
    if (header && heroDark) header.classList.add("on-dark");

    // Controls
    document.addEventListener("click", function (e) {
      var lb = e.target.closest(".lang-switch button");
      if (lb) setLang(lb.dataset.lang);
      if (e.target.closest(".theme-toggle")) toggleTheme();
      var mt = e.target.closest(".menu-toggle");
      if (mt) {
        var open = body.classList.toggle("menu-open");
        mt.setAttribute("aria-expanded", String(open));
        var mm = document.getElementById("mobile-menu");
        if (mm) mm.setAttribute("aria-hidden", String(!open));
        if (lenis) open ? lenis.stop() : lenis.start();
      }
      var hashLink = e.target.closest('a[href^="#"]');
      if (hashLink && /^#[A-Za-z][\w-]*$/.test(hashLink.getAttribute("href"))) {
        var tgt = document.querySelector(hashLink.getAttribute("href"));
        if (tgt) { e.preventDefault(); scrollToTarget(tgt); history.replaceState(null, "", hashLink.getAttribute("href")); }
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && body.classList.contains("menu-open")) {
        body.classList.remove("menu-open");
        if (lenis) lenis.start();
      }
    });
    chrome.top.addEventListener("click", function () { scrollToTarget(0); });

    // Scroll-driven UI
    var lastY = 0;
    var ring = chrome.top.querySelector(".ring circle");
    function onScroll() {
      var y = window.scrollY;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var p = max > 0 ? y / max : 0;
      chrome.prog.style.transform = "scaleX(" + p + ")";
      ring.style.strokeDashoffset = String(163 - 163 * p);
      chrome.top.classList.toggle("show", y > 700);
      if (header) {
        header.classList.toggle("scrolled", y > 40);
        if (heroDark) header.classList.toggle("on-dark", y <= 40);
        header.classList.toggle("hidden", y > lastY && y > 500 && !body.classList.contains("menu-open"));
      }
      lastY = y;
      lightWords();
      parallax();
    }

    initFAQ();
    initForms();
    initClocks();
    initTOC();
    initTransitions(chrome.wipe);
    splitStatements();

    function start() {
      initReveal();
      initSmoothScroll(onScroll);
      onScroll();
      if (/^#[A-Za-z][\w-]*$/.test(location.hash)) {
        var tgt = document.querySelector(location.hash);
        if (tgt) setTimeout(function () { scrollToTarget(tgt); }, 300);
      }
    }

    var first = !sessionStorage.getItem("sv-visited");
    if (first && !isPortal) {
      sessionStorage.setItem("sv-visited", "1");
      runLoader(start);
    } else {
      sessionStorage.setItem("sv-visited", "1");
      chrome.wipe.classList.add("cover");
      nextFrame(function () {
        doc.classList.remove("preload");
        nextFrame(function () {
          chrome.wipe.classList.remove("cover");
          chrome.wipe.classList.add("leave");
          start();
        });
      });
    }
  }

  window.SV = {
    t: t,
    icon: icon,
    hydrateIcons: hydrateIcons,
    applyLang: applyLang,
    toast: showToast,
    lang: function () { return lang; },
    scrollTo: scrollToTarget,
    base: BASE,
    lenis: null
  };

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
