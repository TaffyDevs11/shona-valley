/* =========================================================
   Shona Valley — Portal preview (client / admin / supplier)
   A front-end prototype with clearly labelled demo data kept
   in localStorage. No real accounts, no payments: approvals
   never move money (per the product boundary).
   ========================================================= */
(function () {
  "use strict";

  var SV = window.SV;
  var t = SV.t, icon = SV.icon;
  var app = document.getElementById("app");
  var KEY = "sv-portal-demo";
  var params = new URLSearchParams(location.search);
  var ROLE = ["client", "admin", "supplier"].indexOf(params.get("role")) > -1 ? params.get("role") : "client";

  /* ---------------- Access (demo) ----------------
     Who may open which portal:
       client   → client portal only
       supplier → supplier dashboard + read-only client portal
       admin    → operations console + read-only client portal & supplier dashboard
     Preview only: on a static site this is a front-end gate. The live system must
     enforce the same rules on the server. */
  var LOGIN = { client: "index.html", supplier: "supplier.html", admin: "ops.html" };
  var CAN_VIEW = { client: ["client"], supplier: ["supplier", "client"], admin: ["admin", "client", "supplier"] };
  var AUTH = sessionStorage.getItem("sv-auth");
  if (!AUTH || !CAN_VIEW[AUTH]) { location.replace(LOGIN[ROLE]); return; }
  if (CAN_VIEW[AUTH].indexOf(ROLE) < 0) { location.replace("app.html?role=" + AUTH); return; }
  var READONLY = AUTH !== ROLE;
  var MUTATING = ["vote", "newIssue", "invite", "enq", "verify", "payCheck", "newPay", "vet", "vetReq", "quote", "upload", "docUp", "reset"];

  /* ---------------- Store ---------------- */
  var S;
  function load() {
    try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
    var seed = window.SV_SEED();
    if (!S || S.version !== seed.version) S = seed;
  }
  function save() { localStorage.setItem(KEY, JSON.stringify(S)); }
  function resetDemo() { S = window.SV_SEED(); save(); render(); SV.toast(t("pt.reset.ok", "Demo data reset.")); }
  function nowStamp() {
    var d = new Date();
    var p = function (n) { return String(n).padStart(2, "0"); };
    return S.today + " " + p(d.getHours()) + ":" + p(d.getMinutes());
  }
  function audit(actor, action, entity, reason) {
    S.audit.unshift({ at: nowStamp(), actor: actor, action: action, entity: entity, reason: reason || "" });
  }

  /* ---------------- Helpers ---------------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function money(a, cur) {
    try { return new Intl.NumberFormat("en-GB", { style: "currency", currency: cur || "USD", maximumFractionDigits: 0 }).format(a); }
    catch (e) { return (cur || "") + " " + a; }
  }
  function date(d) {
    if (!d || d === "—") return "—";
    var x = new Date(d.slice(0, 10) + "T12:00:00");
    if (isNaN(x)) return d;
    return x.toLocaleDateString(SV.lang() === "sn" ? "en-GB" : "en-GB", { day: "2-digit", month: "short", year: "numeric" });
  }
  var STATUS = {
    verified: ["ok", "st.verified", "Verified"], review: ["warn", "st.review", "Under review"], submitted: ["warn", "st.submitted", "Evidence submitted"],
    progress: ["info", "st.progress", "In progress"], notstarted: ["muted", "st.notstarted", "Not started"], more: ["bad", "st.more", "More evidence needed"],
    rejected: ["bad", "st.rejected", "Rejected"], pending: ["warn", "st.pending", "Pending review"], approved: ["ok", "st.approved", "Approved"],
    awaiting: ["warn", "st.awaiting", "Awaiting approval"], clarify: ["info", "st.clarify", "Clarification requested"],
    requested: ["muted", "st.requested", "Requested"], approvedpay: ["info", "st.approvedpay", "Approved for your action"], reported: ["info", "st.reported", "Reported paid"], checked: ["ok", "st.checked", "Evidence checked"], disputed: ["bad", "st.disputed", "Disputed"],
    open: ["warn", "st.open", "Open"], assigned: ["info", "st.assigned", "Assigned"], investigating: ["info", "st.investigating", "Investigating"], resolved: ["ok", "st.resolved", "Resolved"], closed: ["muted", "st.closed", "Closed"],
    "new": ["warn", "st.new", "New"], assessment: ["info", "st.assessment", "Accepted for assessment"], declined: ["muted", "st.declined", "Declined"],
    invited: ["warn", "st.invited", "Invited"], subq: ["info", "st.subq", "Submitted"], accepted: ["ok", "st.accepted", "Accepted"], expired: ["bad", "st.expired", "Expired"], active: ["ok", "st.active", "Active"], invitedm: ["warn", "st.invitedm", "Invitation sent"]
  };
  function chip(s) {
    var k = STATUS[s] || ["muted", "", s];
    return '<span class="chip chip--' + k[0] + '">' + esc(t(k[1], k[2])) + "</span>";
  }
  function L(key, en) { return esc(t(key, en)); }
  function avatar(p, sm) { return '<span class="avatar ' + (p.color || "") + (sm ? " sm" : "") + '" title="' + esc(p.name) + '">' + esc(p.ini) + "</span>"; }
  function member(id) { return S.family.filter(function (f) { return f.id === id; })[0]; }
  function approvers() { return S.family.filter(function (f) { return f.role === "approver" && f.status === "active"; }); }
  function msTitle(id) { var m = S.milestones.filter(function (x) { return x.id === id; })[0]; return m ? m.seq + ". " + m.title : id; }

  function photo(seed, type) {
    // Generated placeholder "site photo" (no real client imagery is used in the preview)
    var skies = [["#d9c7a0", "#f2e8d2"], ["#9fb7c9", "#e3ebef"], ["#c9a46a", "#efdcb8"], ["#a9c2a0", "#e6eedf"]];
    var sky = skies[seed % skies.length];
    var g = "g" + seed + type;
    var base = '<defs><linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + sky[0] + '"/><stop offset="1" stop-color="' + sky[1] + '"/></linearGradient></defs><rect width="160" height="120" fill="url(#' + g + ')"/>';
    if (type === "doc") {
      return '<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">' + base + '<rect x="50" y="14" width="60" height="84" rx="4" fill="#fffdf6" stroke="#1e3a25" stroke-opacity=".2"/><rect x="58" y="26" width="36" height="4" rx="2" fill="#1e3a25" opacity=".5"/><rect x="58" y="36" width="44" height="3" rx="1.5" fill="#1e3a25" opacity=".25"/><rect x="58" y="44" width="40" height="3" rx="1.5" fill="#1e3a25" opacity=".25"/><rect x="58" y="52" width="44" height="3" rx="1.5" fill="#1e3a25" opacity=".25"/><rect x="58" y="60" width="30" height="3" rx="1.5" fill="#1e3a25" opacity=".25"/><circle cx="96" cy="84" r="7" fill="none" stroke="#9a6d22" stroke-width="2"/></svg>';
    }
    var h = 54 + (seed % 3) * 6;
    var roof = seed % 2 ? '<path d="M38 ' + (120 - h) + 'L80 ' + (90 - h) + 'L122 ' + (120 - h) + '" fill="none" stroke="#6b4a1e" stroke-width="3"/>' + '<path d="M50 ' + (120 - h) + 'L80 ' + (98 - h) + 'M110 ' + (120 - h) + 'L80 ' + (98 - h) + '" stroke="#6b4a1e" stroke-width="1.5"/>' : "";
    return '<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMid slice">' + base +
      '<circle cx="' + (120 + (seed % 3) * 8) + '" cy="24" r="9" fill="#f3d38f" opacity=".9"/>' +
      '<path d="M0 104c30-8 70-10 160-4v20H0z" fill="#8a7a5c" opacity=".55"/>' +
      '<rect x="40" y="' + (120 - h - 6) + '" width="80" height="' + h + '" fill="#b9775a"/>' +
      '<g stroke="#9c5f45" stroke-width=".6" opacity=".7">' + Array.from({ length: 8 }).map(function (_, i) { return '<path d="M40 ' + (120 - h - 6 + i * 7) + 'H120"/>'; }).join("") + "</g>" +
      '<rect x="56" y="' + (120 - h + 10) + '" width="14" height="14" fill="#3b3b36"/><rect x="90" y="' + (120 - h + 10) + '" width="14" height="14" fill="#3b3b36"/>' + roof +
      '<path d="M0 114c40-6 100-6 160 0v6H0z" fill="#5e6b3f" opacity=".7"/>' +
      (type === "video" ? '<circle cx="80" cy="60" r="15" fill="rgba(11,22,16,.55)"/><path d="M75 52l13 8-13 8z" fill="#fff"/>' : "") +
      "</svg>";
  }

  /* ---------------- Modal ---------------- */
  function modal(title, body, foot, wide) {
    closeModal();
    var bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = '<div class="modal' + (wide ? " wide" : "") + '" role="dialog" aria-modal="true" aria-label="' + esc(title) + '"><div class="modal-h"><h3>' + title + '</h3><button class="icon-btn" type="button" data-close aria-label="Close">' + icon("x") + '</button></div><div class="modal-b">' + body + "</div>" + (foot ? '<div class="modal-f">' + foot + "</div>" : "") + "</div>";
    document.body.appendChild(bg);
    if (SV.lenis) SV.lenis.stop();
    requestAnimationFrame(function () { bg.classList.add("show"); });
    bg.addEventListener("click", function (e) { if (e.target === bg || e.target.closest("[data-close]")) closeModal(); });
    var f = bg.querySelector("textarea, input, select, button:not([data-close])");
    if (f) setTimeout(function () { f.focus(); }, 60);
    return bg;
  }
  function closeModal() {
    var m = document.querySelector(".modal-bg");
    if (!m) return;
    m.classList.remove("show");
    if (SV.lenis) SV.lenis.start();
    setTimeout(function () { m.remove(); }, 300);
  }
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeModal(); });

  /* ---------------- Navigation per role ---------------- */
  var NAV = {
    client: [
      ["grp", "pt.g.project", "Project"],
      ["overview", "pt.overview", "Overview", "home"],
      ["milestones", "pt.milestones", "Milestones", "flag"],
      ["evidence", "pt.evidence", "Evidence", "camera"],
      ["reports", "pt.reports", "Reports", "doc"],
      ["grp", "pt.g.decide", "Decisions & money"],
      ["approvals", "pt.approvals", "Approvals", "check"],
      ["budget", "pt.budget", "Budget & records", "chart"],
      ["grp", "pt.g.more", "More"],
      ["issues", "pt.issues", "Issues", "alert"],
      ["documents", "pt.documents", "Documents", "list"],
      ["family", "pt.family", "Family access", "users"]
    ],
    admin: [
      ["grp", "pt.g.ops", "Operations"],
      ["overview", "pt.opsOverview", "Operations overview", "home"],
      ["enquiries", "pt.enquiries", "Enquiries", "mail"],
      ["review", "pt.evReview", "Evidence review", "eye"],
      ["approvals", "pt.approvals", "Approvals", "check"],
      ["payments", "pt.payments", "External payment records", "wallet"],
      ["grp", "pt.g.network", "Network & quality"],
      ["suppliers", "pt.suppliers", "Suppliers", "truck"],
      ["issues", "pt.issues", "Issues & disputes", "alert"],
      ["audit", "pt.audit", "Audit log", "list"]
    ],
    supplier: [
      ["grp", "pt.g.work", "Work"],
      ["overview", "pt.overview", "Overview", "home"],
      ["invitations", "pt.invitations", "Quote invitations", "mail"],
      ["jobs", "pt.jobs", "Assigned jobs", "hammer"],
      ["grp", "pt.g.account", "Account"],
      ["profile", "pt.profile", "Profile & documents", "shield"]
    ]
  };
  var PERSONA = {
    client: function () { var m = member(S.as) || S.family[0]; return { name: m.name + " (demo)", label: t("pt.role.client", "Client & family"), av: m }; },
    admin: function () { return { name: "K. Ncube (demo)", label: t("pt.role.admin", "Operations team"), av: { ini: "KN", color: "leaf", name: "K. Ncube" } }; },
    supplier: function () { return { name: "Highveld Roofing (demo)", label: t("pt.role.supplier", "Verified supplier"), av: { ini: "HR", color: "gold", name: "Highveld Roofing" } }; }
  };

  function badges() {
    var me = S.as;
    return {
      approvals: ROLE === "client" ? S.approvals.filter(function (a) { return a.status === "pending" && !a.responses[me] && (member(me) || {}).role === "approver"; }).length : S.approvals.filter(function (a) { return a.status === "pending"; }).length,
      review: S.evidence.filter(function (e) { return e.status === "pending"; }).length,
      enquiries: S.enquiries.filter(function (e) { return e.status === "new"; }).length,
      invitations: S.invitations.filter(function (i) { return i.status === "invited"; }).length,
      issues: S.issues.filter(function (i) { return i.status !== "closed" && i.status !== "resolved"; }).length
    };
  }

  function current() {
    var h = location.hash.replace(/^#\/?/, "");
    var ok = NAV[ROLE].some(function (n) { return n[0] === h; });
    return ok ? h : "overview";
  }

  function shell() {
    var p = PERSONA[ROLE]();
    var b = badges();
    var cur = current();
    var nav = NAV[ROLE].map(function (n) {
      if (n[0] === "grp") return '<div class="grp">' + L(n[1], n[2]) + "</div>";
      var badge = b[n[0]] ? '<span class="badge">' + b[n[0]] + "</span>" : "";
      return '<a href="#/' + n[0] + '" class="' + (cur === n[0] ? "on" : "") + '"' + (cur === n[0] ? ' aria-current="page"' : "") + ">" + icon(n[3]) + "<span>" + L(n[1], n[2]) + "</span>" + badge + "</a>";
    }).join("");

    var asSel = "";
    if (ROLE === "client" && !READONLY) {
      asSel = '<label class="sr" style="position:absolute;left:-9999px" for="as-sel">' + L("pt.viewas", "Viewing as") + '</label><select class="p-select" id="as-sel" title="' + L("pt.viewas.tip", "Demo: switch family member to test the approval threshold") + '">' +
        S.family.filter(function (f) { return f.status === "active"; }).map(function (f) { return '<option value="' + f.id + '"' + (f.id === S.as ? " selected" : "") + ">" + L("pt.viewas", "Viewing as") + ": " + esc(f.name.split(" ")[0]) + "</option>"; }).join("") + "</select>";
    }
    var unread = S.notifications.filter(function (n) { return !n.read; }).length;

    app.innerHTML =
      '<aside class="p-side" aria-label="Portal navigation">' +
      '<a class="brand" href="../index.html"><span class="brand-mark"><img src="../assets/img/logo-mark.png" alt="" width="44" height="44"></span><span class="brand-text"><span class="brand-name"><b>Shona</b> Valley</span><span class="brand-sub">' + (ROLE === "client" ? L("si.portal", "Client portal") : ROLE === "admin" ? L("pt.brand.admin", "Operations") : L("pt.brand.supplier", "Supplier portal")) + "</span></span></a>" +
      (READONLY
        ? '<div class="p-role"><small>' + esc(PERSONA[AUTH]().label) + "</small><b>" + esc(PERSONA[AUTH]().name) + '</b><span style="display:block;margin-top:.35rem;color:rgba(234,227,213,.6)">' + L("pt.viewingPortal", "Viewing") + ": " + esc(p.label) + " · " + L("pt.readonly", "read-only") + "</span></div>"
        : '<div class="p-role"><small>' + esc(p.label) + "</small><b>" + esc(p.name) + "</b></div>") +
      '<nav class="p-nav">' + nav + "</nav>" +
      '<div class="p-side-foot">' +
      (CAN_VIEW[AUTH].length > 1 ? '<div class="grp" style="font-size:.625rem;letter-spacing:.18em;text-transform:uppercase;color:rgba(234,227,213,.4);font-weight:700;padding:.25rem .75rem">' + L("pt.viewPortals", "View portals") + "</div>" +
        CAN_VIEW[AUTH].map(function (r) {
          var meta = { client: ["home", "pt.view.client", "Client portal"], supplier: ["truck", "pt.view.supplier", "Supplier dashboard"], admin: ["settings", "pt.view.admin", "Operations console"] }[r];
          return '<a href="app.html?role=' + r + '"' + (r === ROLE ? ' style="color:var(--gold)" aria-current="page"' : "") + ">" + icon(meta[0]) + "<span>" + L(meta[1], meta[2]) + (r !== AUTH ? ' <small style="opacity:.6">· ' + L("pt.readonly", "read-only") + "</small>" : "") + "</span></a>";
        }).join("") : "") +
      (!READONLY ? '<button type="button" data-act="reset">' + icon("settings") + "<span>" + L("pt.reset", "Reset demo data") + "</span></button>" : "") +
      '<a href="' + LOGIN[AUTH] + '" data-act="signout">' + icon("logout") + "<span>" + L("pt.signout", "Sign out") + "</span></a>" +
      "</div></aside>" +
      '<div class="p-scrim" data-act="side"></div>' +
      '<div class="p-main">' +
      '<header class="p-top">' +
      '<button class="icon-btn p-burger" type="button" data-act="side" aria-label="Menu">' + icon("menu") + "</button>" +
      '<span class="p-crumb">' + (ROLE === "client" ? esc(S.project.id) + " · <b>" + esc(S.project.name) + "</b>" : ROLE === "admin" ? "<b>" + L("pt.role.admin", "Operations team") + "</b>" : "<b>Highveld Roofing (demo)</b>") + "</span>" +
      '<span class="sp"></span>' +
      '<span class="demo-flag" title="' + L("si.demo", "Demo environment · sample data only") + '">' + icon("alert") + "<span>" + L("ui.demoData", "Demo data") + "</span></span>" +
      asSel +
      '<div class="lang-switch" data-lang="' + SV.lang() + '" role="group" aria-label="Language"><span class="lang-thumb"></span><button type="button" data-lang="en" aria-pressed="' + (SV.lang() === "en") + '">EN</button><button type="button" data-lang="sn" aria-pressed="' + (SV.lang() === "sn") + '">SN</button></div>' +
      '<button class="icon-btn theme-toggle" type="button" aria-label="Toggle theme">' + icon("moon", "i-moon") + icon("sun", "i-sun") + "</button>" +
      '<button class="icon-btn" type="button" data-act="notif" aria-label="Notifications" style="position:relative">' + icon("bell") + (unread ? '<span style="position:absolute;top:6px;right:7px;width:8px;height:8px;border-radius:50%;background:var(--accent-fill)"></span>' : "") + "</button>" +
      avatar(p.av) +
      "</header>" +
      '<div class="p-content"><div class="p-view" id="view"></div></div>' +
      "</div>";

    var sel = document.getElementById("as-sel");
    if (sel) sel.addEventListener("change", function () { S.as = sel.value; save(); render(); SV.toast(t("pt.nowas", "Now viewing as") + " " + member(S.as).name); });
  }

  function head(title, sub, acts) {
    return '<div class="p-head"><div><h1>' + title + "</h1>" + (sub ? "<p>" + sub + "</p>" : "") + "</div>" + (acts ? '<div class="acts">' + acts + "</div>" : "") + "</div>";
  }
  function panel(title, body, link, flush) {
    return '<section class="panel">' + (title ? '<div class="panel-h"><h3>' + title + "</h3>" + (link || "") + "</div>" : "") + '<div class="panel-b' + (flush ? " flush" : "") + '">' + body + "</div></section>";
  }
  function stat(label, val, sub, ico, pct) {
    return '<div class="panel stat"><small>' + icon(ico) + label + "</small><b>" + val + "</b>" + (sub ? '<span class="sub">' + sub + "</span>" : "") + (pct != null ? '<div class="bar"><i data-w="' + pct + '"></i></div>' : "") + "</div>";
  }
  function empty(msg, ico) { return '<div class="empty">' + icon(ico || "check") + esc(msg) + "</div>"; }
  function progressPct() {
    var v = S.milestones.filter(function (m) { return m.status === "verified"; }).length;
    return Math.round((v / S.milestones.length) * 100);
  }

  /* =========================================================
     CLIENT VIEWS
     ========================================================= */
  var CLIENT = {
    overview: function () {
      var me = member(S.as);
      var pend = S.approvals.filter(function (a) { return a.status === "pending"; });
      var openIssues = S.issues.filter(function (i) { return i.status !== "closed" && i.status !== "resolved"; });
      var next = S.milestones.filter(function (m) { return m.status !== "verified"; })[0];
      var pct = progressPct();
      var hour = new Date().getHours();
      var greet = hour < 12 ? t("pt.gm", "Good morning") : hour < 18 ? t("pt.ga", "Good afternoon") : t("pt.ge", "Good evening");
      return head(esc(greet) + ", " + esc(me.name.split(" ")[0]) + ".", esc(S.project.name) + " · " + esc(S.project.location)) +
        '<div class="p-notice gold">' + icon("alert") + "<span>" + L("pt.demoNote", "You're exploring a demo project with sample data. Nothing here is a real client, supplier or payment.") + "</span></div>" +
        '<div class="p-grid cols-4" style="margin-bottom:1.25rem">' +
        stat(L("pt.s.progress", "Verified progress"), pct + "%", S.milestones.filter(function (m) { return m.status === "verified"; }).length + " / " + S.milestones.length + " " + L("pt.milestones", "Milestones").toLowerCase(), "chart", pct) +
        stat(L("pt.s.decisions", "Pending decisions"), pend.length, L("pt.s.decisionsSub", "need family approval"), "check") +
        stat(L("pt.s.issues", "Open issues"), openIssues.length, L("pt.s.issuesSub", "being tracked"), "alert") +
        stat(L("pt.s.next", "Next milestone"), '<span style="font-size:1.35rem">' + (next ? date(next.due) : "—") + "</span>", next ? esc(next.title) : "", "flag") +
        "</div>" +
        '<div class="p-grid main-side">' +
        '<div class="p-grid">' +
        panel(L("pt.awaitingYou", "Decisions awaiting approval"), pend.length ? '<div class="rows">' + pend.map(function (a) {
          var n = Object.keys(a.responses).filter(function (k) { return a.responses[k].d === "approve"; }).length;
          return '<a class="row click" href="#/approvals"><span class="ico">' + icon(a.kind === "Payment request" ? "wallet" : "scale") + '</span><span class="grow"><span class="ttl">' + esc(a.title) + '</span><span class="meta">' + money(a.amount, a.currency) + " · " + n + " / " + S.threshold + " " + L("pt.approvalsWord", "approvals") + "</span></span>" + chip("awaiting") + "</a>";
        }).join("") + "</div>" : empty(t("pt.none.decisions", "No decisions waiting.")), '<a href="#/approvals">' + L("pt.viewAll", "View all") + "</a>", true) +
        panel(L("pt.latestEvidence", "Latest evidence"), '<div class="gallery" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">' + S.evidence.slice().sort(function (a, b) { return a.uploaded < b.uploaded ? 1 : -1; }).slice(0, 4).map(evCard).join("") + "</div>", '<a href="#/evidence">' + L("pt.viewAll", "View all") + "</a>") +
        "</div>" +
        '<div class="p-grid">' +
        panel(L("pt.latestReport", "Latest report"), (function (r) { return "<small class='muted'>" + esc(r.period) + "</small><p style='margin:.4rem 0 1rem'>" + esc(r.summary) + "</p><button class='btn btn--ghost btn--sm' data-act='report' data-id='" + r.id + "'>" + L("pt.readReport", "Read report") + "</button>"; })(S.reports[0])) +
        panel(L("pt.upcoming", "Upcoming milestones"), '<div class="rows">' + S.milestones.filter(function (m) { return m.status !== "verified"; }).slice(0, 4).map(function (m) {
          return '<a class="row click" href="#/milestones"><span class="ico">' + m.seq + '</span><span class="grow"><span class="ttl">' + esc(m.title) + '</span><span class="meta">' + L("pt.due", "Due") + " " + date(m.due) + "</span></span>" + chip(m.status) + "</a>";
        }).join("") + "</div>", "", true) +
        panel(L("pt.project", "Project"), '<dl class="kv"><dt>' + L("pt.k.owner", "Operations owner") + "</dt><dd>" + esc(S.project.owner) + " (demo)</dd><dt>" + L("pt.k.dates", "Timeline") + "</dt><dd>" + date(S.project.start) + " → " + date(S.project.end) + "</dd><dt>" + L("pt.k.budget", "Budget estimate") + "</dt><dd>" + money(S.project.budget, S.project.currency) + "</dd><dt>" + L("pt.k.cadence", "Reports") + "</dt><dd>" + esc(S.project.cadence) + "</dd></dl>") +
        "</div></div>";
    },

    milestones: function () {
      return head(L("pt.milestones", "Milestones"), L("pt.ms.sub", "Each milestone has acceptance criteria, evidence and a full decision history. Tap one to expand.")) +
        panel("", '<div class="ms">' + S.milestones.map(function (m) {
          var ev = S.evidence.filter(function (e) { return e.ms === m.id; });
          var dot = m.status === "verified" ? icon("check") : m.seq;
          return '<div class="ms-item ' + m.status + '" data-act="ms" data-id="' + m.id + '"><span class="ms-dot">' + dot + '</span><div><div class="ms-top"><h4>' + m.seq + ". " + esc(m.title) + "</h4>" + chip(m.status) + '</div><div class="ms-meta"><span>' + L("pt.due", "Due") + " " + date(m.due) + "</span><span>" + ev.length + " " + L("pt.evItems", "evidence items") + "</span></div>" +
            '<div class="ms-detail"><div class="crit"><b>' + L("pt.criteria", "Acceptance criteria") + ":</b> " + esc(m.criteria) + "</div>" +
            (ev.length ? '<div class="gallery" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));margin-bottom:.75rem">' + ev.map(evCard).join("") + "</div>" : "") +
            "<b class='small'>" + L("pt.history", "Decision history") + "</b>" + (m.history.length ? '<ul class="hist">' + m.history.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" : '<p class="small muted" style="margin:.4rem 0 0">' + L("pt.noHistory", "No activity yet.") + "</p>") +
            "</div></div></div>";
        }).join("") + "</div>", "", true);
    },

    evidence: function () {
      var f = CLIENT._f || "all";
      var list = S.evidence.filter(function (e) {
        if (f === "all") return true;
        if (f === "verified") return e.status === "verified";
        if (f === "supplier") return e.role === "supplier" && e.status !== "verified";
        return e.status === "more";
      });
      return head(L("pt.evidence", "Evidence"), L("pt.ev.sub", "Photos, videos and documents with uploader, timestamps and verification status.")) +
        '<div class="filters" data-filter="ev">' + [["all", "fq.c0", "All"], ["verified", "st.verified", "Verified"], ["supplier", "st.supplier", "Supplier-submitted"], ["more", "st.more", "More evidence needed"]].map(function (x) {
          return '<button class="pill" type="button" data-f="' + x[0] + '" aria-pressed="' + (f === x[0]) + '">' + L(x[1], x[2]) + "</button>";
        }).join("") + "</div>" +
        (list.length ? '<div class="gallery">' + list.map(evCard).join("") + "</div>" : panel("", empty(t("pt.none.ev", "No evidence in this view."), "camera")));
    },

    reports: function () {
      return head(L("pt.reports", "Reports"), L("pt.rep.sub", "Fixed-cadence progress reports.") + " " + esc(S.project.cadence)) +
        panel("", '<div class="rows">' + S.reports.map(function (r) {
          return '<div class="row click" data-act="report" data-id="' + r.id + '"><span class="ico">' + icon("doc") + '</span><span class="grow"><span class="ttl">' + esc(r.id) + " · " + esc(r.period) + '</span><span class="meta">' + esc(r.summary) + "</span></span><span class='meta'>" + date(r.published) + "</span></div>";
        }).join("") + "</div>", "", true);
    },

    approvals: function () {
      var me = member(S.as);
      var canVote = me && me.role === "approver";
      var aps = approvers();
      return head(L("pt.approvals", "Approvals"), L("pt.ap.sub", "Your rule:") + " <b>" + S.threshold + " " + L("pt.of", "of") + " " + aps.length + "</b> " + L("pt.ap.sub2", "approvers must approve. Approvals never move money — you pay suppliers directly.")) +
        (!canVote ? '<div class="p-notice">' + icon("eye") + "<span>" + esc(me.name) + " " + L("pt.viewerNote", "has view-only access and cannot vote. Switch “Viewing as” at the top to try another family member.") + "</span></div>" : '<div class="p-notice">' + icon("users") + "<span>" + L("pt.tryThreshold", "Demo tip: approve as one person, then use “Viewing as” at the top to approve as another and watch the threshold complete.") + "</span></div>") +
        panel("", S.approvals.map(function (a) {
          var votes = aps.map(function (p) { return { p: p, r: a.responses[p.id] }; });
          var ok = votes.filter(function (v) { return v.r && v.r.d === "approve"; }).length;
          var no = votes.filter(function (v) { return v.r && v.r.d === "reject"; }).length;
          var pips = aps.map(function (_, i) { return '<i class="' + (i < ok ? "on" : i < ok + no ? "no" : "") + '"></i>'; }).join("");
          var mine = a.responses[S.as];
          var st = a.status === "pending" ? (votes.some(function (v) { return v.r && v.r.d === "clarify"; }) ? "clarify" : "awaiting") : a.status;
          var comments = votes.filter(function (v) { return v.r && v.r.c; }).map(function (v) { return '<div class="comment"><b>' + esc(v.p.name) + ":</b> " + esc(v.r.c) + ' <span class="muted">· ' + esc(v.r.at) + "</span></div>"; }).join("");
          return '<div class="appr"><div class="appr-top"><div><span class="pill" style="margin-bottom:.6rem">' + esc(a.kind) + " · " + esc(a.id) + "</span><h4>" + esc(a.title) + '</h4><p class="small muted" style="margin:0;max-width:62ch">' + esc(a.purpose) + '</p></div><div style="text-align:right"><div class="amt">' + money(a.amount, a.currency) + '</div><small class="muted">' + esc(a.payee) + "</small><div style='margin-top:.4rem'>" + chip(st) + "</div></div></div>" +
            '<div class="threshold"><span class="pips">' + pips + '</span><span class="small"><b>' + ok + " / " + S.threshold + "</b> " + L("pt.needed", "approvals needed") + "</span></div>" +
            '<div class="voters">' + votes.map(function (v) {
              var cls = !v.r ? "wait" : v.r.d === "approve" ? "ok" : v.r.d === "reject" ? "bad" : "q";
              var lbl = !v.r ? t("pt.v.wait", "Waiting") : v.r.d === "approve" ? t("st.approved", "Approved") : v.r.d === "reject" ? t("st.rejected", "Rejected") : t("pt.v.q", "Asked a question");
              return '<span class="voter ' + cls + '">' + avatar(v.p, true) + esc(v.p.name.split(" ")[0]) + ' · <span class="st">' + esc(lbl) + "</span></span>";
            }).join("") + "</div>" +
            (comments ? '<div class="comments">' + comments + "</div>" : "") +
            (a.status === "pending" && canVote ? '<div class="appr-acts">' +
              (mine ? '<span class="small muted" style="align-self:center">' + L("pt.youVoted", "You responded") + ": " + esc(mine.d === "approve" ? t("st.approved", "Approved") : mine.d === "reject" ? t("st.rejected", "Rejected") : t("pt.v.q", "Asked a question")) + " · " + esc(mine.at) + "</span>" : "") +
              '<button class="btn btn--ok btn--sm" data-act="vote" data-d="approve" data-id="' + a.id + '">' + icon("check") + L("pt.approve", "Approve") + "</button>" +
              '<button class="btn btn--ghost btn--sm" data-act="vote" data-d="clarify" data-id="' + a.id + '">' + L("pt.clarify", "Ask a question") + "</button>" +
              '<button class="btn btn--bad btn--sm" data-act="vote" data-d="reject" data-id="' + a.id + '">' + L("pt.reject", "Reject") + "</button></div>" : "") +
            "</div>";
        }).join(""), "", true);
    },

    budget: function () {
      var conf = S.payments.filter(function (p) { return p.status === "checked"; }).reduce(function (s, p) { return s + toUSD(p); }, 0);
      var rep = S.payments.filter(function (p) { return p.status === "reported"; }).reduce(function (s, p) { return s + toUSD(p); }, 0);
      var B = S.project.budget;
      function bar(label, v, color) { return '<div class="bud-row"><small><span>' + label + "</span><b>" + money(v, "USD") + '</b></small><div class="bud-track"><i data-w="' + Math.min(100, (v / B) * 100).toFixed(1) + '" style="background:' + color + '"></i></div></div>'; }
      return head(L("pt.budget", "Budget & records"), L("pt.bud.sub", "Approved estimate, commitments and externally confirmed transactions — in original currency, with conversions shown.")) +
        '<div class="p-notice">' + icon("ban") + "<span>" + L("pt.noBalance", "Shona Valley never holds your money. There is no balance here — only records of payments you made directly to suppliers.") + "</span></div>" +
        '<div class="p-grid main-side">' +
        panel(L("pt.paymentRegister", "Payment request register"), '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + L("pt.th.ref", "Ref") + "</th><th>" + L("pt.th.payee", "Payee / purpose") + '</th><th class="num">' + L("pt.th.amount", "Amount") + "</th><th>" + L("pt.th.status", "Status") + "</th><th>" + L("pt.th.extref", "External ref.") + "</th></tr></thead><tbody>" +
          S.payments.map(function (p) {
            var conv = p.currency !== "USD" ? '<br><small class="muted">≈ ' + money(toUSD(p), "USD") + " @ " + p.rate + " · " + esc(p.rateSrc) + ", " + date(p.rateDate) + "</small>" : "";
            return "<tr><td><b>" + esc(p.id) + '</b><br><small class="muted">' + date(p.date) + "</small></td><td>" + esc(p.payee) + '<br><small class="muted">' + esc(p.purpose) + '</small></td><td class="num">' + money(p.amount, p.currency) + conv + "</td><td>" + chip(p.status) + "</td><td>" + (p.ref ? "<code style='font-size:.75rem'>" + esc(p.ref) + "</code>" : "—") + "</td></tr>";
          }).join("") + "</tbody></table></div>", "", true) +
        panel(L("pt.budgetVs", "Budget overview"), '<div class="bud">' + bar(L("pt.b.est", "Approved estimate"), B, "var(--line-strong)") + bar(L("pt.b.com", "Recorded commitments"), S.committed, "var(--accent-fill)") + bar(L("pt.b.conf", "Externally confirmed"), conf, "var(--leaf)") + bar(L("pt.b.rep", "Reported, awaiting proof"), rep, "var(--info)") + "</div>") +
        "</div>";
    },

    issues: function () {
      return head(L("pt.issues", "Issues"), L("pt.is.sub", "Concerns, defects, delays and change requests — each with an owner, status and resolution."), '<button class="btn btn--sm" data-act="newIssue">' + icon("plus") + L("pt.logIssue", "Log an issue") + "</button>") +
        panel("", '<div class="rows">' + S.issues.map(issueRow).join("") + "</div>", "", true);
    },

    documents: function () {
      return head(L("pt.documents", "Documents"), L("pt.doc.sub", "Agreements, drawings, reports, receipts and closeout records.")) +
        panel("", '<div class="rows">' + S.documents.map(function (d) {
          return '<div class="row"><span class="ico">' + icon("doc") + '</span><span class="grow"><span class="ttl">' + esc(d.name) + '</span><span class="meta">' + esc(d.type) + " · " + date(d.date) + '</span></span><button class="btn btn--ghost btn--sm" data-act="dl">' + L("pt.download", "Download") + "</button></div>";
        }).join("") + "</div>", "", true);
    },

    family: function () {
      var aps = approvers();
      return head(L("pt.family", "Family access"), L("pt.fam.sub", "Invite named contributors and decide who can approve."), '<button class="btn btn--sm" data-act="invite">' + icon("plus") + L("pt.invite", "Invite member") + "</button>") +
        '<div class="p-grid main-side">' +
        panel(L("pt.members", "Members"), '<div class="rows">' + S.family.map(function (f) {
          return '<div class="row">' + avatar(f) + '<span class="grow"><span class="ttl">' + esc(f.name) + (f.primary ? ' <span class="pill pill--gold" style="margin-left:.3rem">' + L("pt.primary", "Primary") + "</span>" : "") + '</span><span class="meta">' + esc(f.loc || f.email || "") + '</span></span><select class="p-select" data-act="role" data-id="' + f.id + '"' + (f.primary ? " disabled" : "") + '><option value="approver"' + (f.role === "approver" ? " selected" : "") + ">" + L("pt.r.approver", "Approver") + '</option><option value="viewer"' + (f.role === "viewer" ? " selected" : "") + ">" + L("pt.r.viewer", "Viewer") + "</option></select>" + chip(f.status === "invited" ? "invitedm" : "active") + "</div>";
        }).join("") + "</div>", "", true) +
        panel(L("pt.rule", "Approval rule"), '<p class="small muted">' + L("pt.rule.d", "How many approvers must say yes before a decision is final?") + '</p><div style="display:flex;align-items:center;gap:.75rem;flex-wrap:wrap"><select class="p-select" data-act="threshold">' + aps.map(function (_, i) { return '<option value="' + (i + 1) + '"' + (S.threshold === i + 1 ? " selected" : "") + ">" + (i + 1) + "</option>"; }).join("") + "</select><span>" + L("pt.of", "of") + " " + aps.length + " " + L("pt.r.approvers", "approvers") + '</span></div><p class="small muted" style="margin-top:1rem">' + L("pt.rule.note", "Changes to the rule are recorded in the audit log and apply to new requests.") + "</p>") +
        "</div>";
    }
  };

  function toUSD(p) { return p.currency === "USD" ? p.amount : Math.round(p.amount * (p.rate || 1)); }

  function evCard(e) {
    var st = e.status === "pending" ? "pending" : e.status;
    return '<button class="ev" type="button" data-act="ev" data-id="' + e.id + '"><div class="ph">' + photo(e.seed, e.type) + chip(st) + '<span class="kind">' + icon(e.type === "video" ? "camera" : e.type === "doc" ? "doc" : "eye") + '</span></div><div class="cap"><b>' + esc(e.title) + "</b><small>" + esc(e.role === "supplier" ? t("st.supplier", "Supplier-submitted") : t("pt.inspector", "Inspector")) + " · " + esc(e.captured.slice(5, 16)) + "</small></div></button>";
  }
  function issueRow(i) {
    return '<div class="row click" data-act="issue" data-id="' + i.id + '"><span class="ico" style="color:' + (i.sev === "High" ? "var(--bad)" : "var(--accent)") + '">' + icon("alert") + '</span><span class="grow"><span class="ttl">' + esc(i.id) + " · " + esc(i.title) + '</span><span class="meta">' + esc(i.cat) + " · " + esc(i.sev) + " · " + L("pt.owner", "Owner") + ": " + esc(i.owner) + " · " + L("pt.due", "Due") + " " + date(i.due) + "</span></span>" + chip(i.status) + "</div>";
  }

  /* =========================================================
     ADMIN VIEWS
     ========================================================= */
  var ADMIN = {
    overview: function () {
      var b = badges();
      var overdue = S.milestones.filter(function (m) { return m.status !== "verified" && m.due < S.today; });
      return head(L("pt.opsOverview", "Operations overview"), L("pt.ops.sub", "Queues that need attention today.")) +
        '<div class="p-grid cols-4" style="margin-bottom:1.25rem">' +
        stat(L("pt.q.enq", "New enquiries"), b.enquiries, "", "mail") +
        stat(L("pt.q.ev", "Evidence to review"), b.review, "", "eye") +
        stat(L("pt.q.ap", "Pending client approvals"), b.approvals, "", "check") +
        stat(L("pt.q.od", "Overdue milestones"), overdue.length, overdue.map(function (m) { return esc(m.title); }).join(", "), "clock") +
        "</div>" +
        '<div class="p-grid main-side">' +
        panel(L("pt.evReview", "Evidence review"), S.evidence.filter(function (e) { return e.status === "pending"; }).length ? '<div class="rows">' + S.evidence.filter(function (e) { return e.status === "pending"; }).map(function (e) {
          return '<a class="row click" href="#/review"><span class="ico">' + icon(e.type === "doc" ? "doc" : "camera") + '</span><span class="grow"><span class="ttl">' + esc(e.title) + '</span><span class="meta">' + esc(e.by) + " · " + esc(msTitle(e.ms)) + "</span></span>" + chip("pending") + "</a>";
        }).join("") + "</div>" : empty(t("pt.none.review", "Nothing waiting for review.")), '<a href="#/review">' + L("pt.open", "Open") + "</a>", true) +
        panel(L("pt.audit", "Audit log"), '<div class="rows">' + S.audit.slice(0, 5).map(auditRow).join("") + "</div>", '<a href="#/audit">' + L("pt.viewAll", "View all") + "</a>", true) +
        "</div>";
    },
    enquiries: function () {
      return head(L("pt.enquiries", "Enquiries"), L("pt.enq.sub", "Triage new requests: accept for assessment or decline with a reason.")) +
        panel("", '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + L("pt.th.ref", "Ref") + "</th><th>" + L("pt.th.who", "Requester") + "</th><th>" + L("pt.th.service", "Service") + "</th><th>" + L("pt.th.brief", "Brief") + "</th><th>" + L("pt.th.status", "Status") + "</th><th></th></tr></thead><tbody>" +
          S.enquiries.map(function (e) {
            return "<tr><td><b>" + esc(e.id) + '</b><br><small class="muted">' + date(e.received) + "</small></td><td>" + esc(e.name) + '<br><small class="muted">' + esc(e.country) + " → " + esc(e.loc) + "</small></td><td>" + esc(e.service) + '</td><td style="max-width:280px"><small>' + esc(e.brief) + (e.reason ? '<br><span class="muted">' + L("pt.reason", "Reason") + ": " + esc(e.reason) + "</span>" : "") + "</small></td><td>" + chip(e.status) + "</td><td style='white-space:nowrap'>" +
              (e.status === "new" ? '<button class="btn btn--ok btn--sm" data-act="enq" data-d="assessment" data-id="' + e.id + '">' + L("pt.accept", "Accept") + '</button> <button class="btn btn--bad btn--sm" data-act="enq" data-d="declined" data-id="' + e.id + '">' + L("pt.decline", "Decline") + "</button>" : "") + "</td></tr>";
          }).join("") + "</tbody></table></div>", "", true);
    },
    review: function () {
      var list = S.evidence.filter(function (e) { return e.status === "pending" || e.status === "more"; });
      return head(L("pt.evReview", "Evidence review"), L("pt.rev.sub", "Verify, reject or request more evidence. A reason is required and kept in the decision history.")) +
        (list.length ? '<div class="gallery">' + list.map(function (e) {
          return '<div class="panel" style="overflow:hidden"><div class="ev" style="border:0;border-radius:0;cursor:default"><div class="ph">' + photo(e.seed, e.type) + chip(e.status) + '</div></div><div class="panel-b"><b>' + esc(e.title) + '</b><p class="small muted" style="margin:.25rem 0 .75rem">' + esc(e.by) + "<br>" + esc(msTitle(e.ms)) + "<br>" + L("pt.captured", "Captured") + " " + esc(e.captured) + "</p>" + (e.note ? '<div class="comment" style="margin-bottom:.75rem">' + esc(e.note) + "</div>" : "") +
            '<div style="display:flex;flex-wrap:wrap;gap:.4rem"><button class="btn btn--ok btn--sm" data-act="verify" data-d="verified" data-id="' + e.id + '">' + L("pt.verify", "Verify") + '</button><button class="btn btn--ghost btn--sm" data-act="verify" data-d="more" data-id="' + e.id + '">' + L("pt.more", "Request more") + '</button><button class="btn btn--bad btn--sm" data-act="verify" data-d="rejected" data-id="' + e.id + '">' + L("pt.reject", "Reject") + "</button></div></div></div>";
        }).join("") + "</div>" : panel("", empty(t("pt.none.review", "Nothing waiting for review."))));
    },
    approvals: function () {
      return head(L("pt.approvals", "Approvals"), L("pt.adm.ap.sub", "Read-only view of client approval requests and threshold state. Staff cannot vote on behalf of clients.")) +
        panel("", '<div class="rows">' + S.approvals.map(function (a) {
          var ok = Object.keys(a.responses).filter(function (k) { return a.responses[k].d === "approve"; }).length;
          return '<div class="row"><span class="ico">' + icon(a.kind === "Payment request" ? "wallet" : "scale") + '</span><span class="grow"><span class="ttl">' + esc(a.id) + " · " + esc(a.title) + '</span><span class="meta">' + money(a.amount, a.currency) + " · " + ok + " / " + S.threshold + "</span></span>" + chip(a.status === "pending" ? "awaiting" : a.status) + "</div>";
        }).join("") + "</div>", "", true);
    },
    payments: function () {
      return head(L("pt.payments", "External payment records"), L("pt.pay.sub", "Record payments clients made directly to suppliers. Distinguish reported from verified."), '<button class="btn btn--sm" data-act="newPay">' + icon("plus") + L("pt.recordPay", "Record payment") + "</button>") +
        '<div class="p-notice">' + icon("ban") + "<span>" + L("pt.noExec", "This register never executes or holds payments. It records external transactions only.") + "</span></div>" +
        panel("", '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + L("pt.th.ref", "Ref") + "</th><th>" + L("pt.th.payee", "Payee / purpose") + '</th><th class="num">' + L("pt.th.amount", "Amount") + "</th><th>" + L("pt.th.extref", "External ref.") + "</th><th>" + L("pt.th.status", "Status") + "</th><th></th></tr></thead><tbody>" +
          S.payments.map(function (p) {
            return "<tr><td><b>" + esc(p.id) + '</b><br><small class="muted">' + date(p.date) + "</small></td><td>" + esc(p.payee) + '<br><small class="muted">' + esc(p.purpose) + '</small></td><td class="num">' + money(p.amount, p.currency) + "</td><td>" + (p.ref ? "<code style='font-size:.75rem'>" + esc(p.ref) + "</code>" : "—") + "</td><td>" + chip(p.status) + "</td><td>" +
              (p.status === "reported" ? '<button class="btn btn--ok btn--sm" data-act="payCheck" data-id="' + p.id + '">' + L("pt.markChecked", "Mark evidence checked") + "</button>" : "") + "</td></tr>";
          }).join("") + "</tbody></table></div>", "", true);
    },
    suppliers: function () {
      return head(L("pt.suppliers", "Suppliers"), L("pt.sup.sub", "Vetting state, review dates and scorecards. Private documents are never public.")) +
        panel("", '<div class="tbl-wrap"><table class="tbl"><thead><tr><th>' + L("pt.th.supplier", "Supplier") + "</th><th>" + L("pt.th.cat", "Category / area") + "</th><th>" + L("pt.th.status", "Status") + "</th><th>" + L("pt.th.reviewDate", "Review date") + '</th><th class="num">' + L("pt.th.score", "Score") + "</th><th></th></tr></thead><tbody>" +
          S.suppliers.map(function (s) {
            return "<tr><td><b>" + esc(s.name) + "</b></td><td>" + esc(s.cat) + '<br><small class="muted">' + esc(s.area) + "</small></td><td>" + chip(s.status) + "</td><td>" + date(s.review) + '</td><td class="num">' + esc(s.score) + "</td><td>" + (s.status === "review" ? '<button class="btn btn--ok btn--sm" data-act="vet" data-id="' + s.id + '">' + L("pt.verify", "Verify") + "</button>" : s.status === "expired" ? '<button class="btn btn--ghost btn--sm" data-act="vetReq" data-id="' + s.id + '">' + L("pt.requestDocs", "Request renewal") + "</button>" : "") + "</td></tr>";
          }).join("") + "</tbody></table></div>", "", true);
    },
    issues: function () {
      return head(L("pt.issues", "Issues & disputes"), L("pt.is.adm", "Severity, owner, due date and resolution for every issue.")) +
        panel("", '<div class="rows">' + S.issues.map(issueRow).join("") + "</div>", "", true);
    },
    audit: function () {
      return head(L("pt.audit", "Audit log"), L("pt.aud.sub", "Append-only record of key actions and state changes.")) +
        panel("", '<div class="rows">' + S.audit.map(auditRow).join("") + "</div>", "", true);
    }
  };
  function auditRow(a) {
    return '<div class="row"><span class="ico">' + icon("list") + '</span><span class="grow"><span class="ttl">' + esc(a.action) + " — " + esc(a.entity) + '</span><span class="meta">' + esc(a.actor) + (a.reason ? " · “" + esc(a.reason) + "”" : "") + '</span></span><span class="meta" style="white-space:nowrap">' + esc(a.at) + "</span></div>";
  }

  /* =========================================================
     SUPPLIER VIEWS
     ========================================================= */
  var SUPPLIER = {
    overview: function () {
      var inv = S.invitations.filter(function (i) { return i.status === "invited"; });
      var jobs = S.milestones.filter(function (m) { return m.id === "M5" || m.id === "M6"; });
      return head(L("pt.sup.hello", "Welcome back, Highveld Roofing"), L("pt.sup.hsub", "Your invitations and assigned work. You only see jobs assigned to you.")) +
        '<div class="p-grid cols-3" style="margin-bottom:1.25rem">' +
        stat(L("pt.invitations", "Quote invitations"), inv.length, L("pt.s.open", "open"), "mail") +
        stat(L("pt.jobs", "Assigned jobs"), jobs.length, "P-1042", "hammer") +
        stat(L("pt.s.verif", "Verification"), '<span style="font-size:1.35rem">' + t("st.verified", "Verified") + "</span>", L("pt.s.review", "Review due") + " " + date("2027-03-31"), "shield") +
        "</div>" +
        '<div class="p-grid cols-2">' +
        panel(L("pt.invitations", "Quote invitations"), '<div class="rows">' + S.invitations.map(invRow).join("") + "</div>", '<a href="#/invitations">' + L("pt.open", "Open") + "</a>", true) +
        panel(L("pt.jobs", "Assigned jobs"), '<div class="rows">' + jobs.map(function (m) { return '<a class="row click" href="#/jobs"><span class="ico">' + m.seq + '</span><span class="grow"><span class="ttl">' + esc(m.title) + '</span><span class="meta">' + L("pt.due", "Due") + " " + date(m.due) + "</span></span>" + chip(m.status) + "</a>"; }).join("") + "</div>", "", true) +
        "</div>";
    },
    invitations: function () {
      return head(L("pt.invitations", "Quote invitations"), L("pt.inv.sub", "Submit line items, unit prices, currency, validity and lead time. Other suppliers never see your quote.")) +
        panel("", '<div class="rows">' + S.invitations.map(invRow).join("") + "</div>", "", true);
    },
    jobs: function () {
      var jobs = S.milestones.filter(function (m) { return m.id === "M5" || m.id === "M6"; });
      return head(L("pt.jobs", "Assigned jobs"), L("pt.jobs.sub", "Upload progress against your milestones. Uploads are labelled supplier-submitted until our inspector reviews them.")) +
        '<div class="p-grid">' + jobs.map(function (m) {
          var ev = S.evidence.filter(function (e) { return e.ms === m.id; });
          return panel(m.seq + ". " + esc(m.title) + " " + chip(m.status), '<p class="small"><b>' + L("pt.criteria", "Acceptance criteria") + ":</b> " + esc(m.criteria) + "</p>" + (ev.length ? '<div class="gallery" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr));margin:1rem 0">' + ev.map(evCard).join("") + "</div>" : "") +
            '<button class="btn btn--sm" data-act="upload" data-id="' + m.id + '">' + icon("upload") + L("pt.uploadProgress", "Upload progress") + "</button>");
        }).join("") + "</div>";
    },
    profile: function () {
      return head(L("pt.profile", "Profile & documents"), L("pt.prof.sub", "Public profile fields are controlled by Shona Valley administrators.")) +
        '<div class="p-grid main-side">' +
        panel(L("pt.docs", "Verification documents"), '<div class="rows">' + S.supplierDocs.map(function (d) {
          return '<div class="row"><span class="ico">' + icon("doc") + '</span><span class="grow"><span class="ttl">' + esc(d.name) + '</span><span class="meta">' + L("pt.expires", "Expires") + " " + date(d.expiry) + "</span></span>" + chip(d.status) + "</div>";
        }).join("") + "</div>", '<button class="lnk" data-act="docUp">' + L("pt.uploadDoc", "Upload document") + "</button>", true) +
        panel(L("pt.business", "Business profile"), '<dl class="kv"><dt>' + L("pt.k.name", "Business name") + "</dt><dd>Highveld Roofing (demo)</dd><dt>" + L("pt.k.cat", "Categories") + "</dt><dd>Roofing, carpentry, gutters</dd><dt>" + L("pt.k.area", "Coverage") + "</dt><dd>Harare, Mashonaland East</dd><dt>" + L("pt.k.state", "Verification") + "</dt><dd>" + chip("verified") + "</dd><dt>" + L("pt.k.score", "Scorecard") + "</dt><dd>4.2 / 5 · 3 jobs</dd></dl>") +
        "</div>";
    }
  };
  function invRow(i) {
    return '<div class="row' + (i.status === "invited" ? " click" : "") + '"' + (i.status === "invited" ? ' data-act="quote" data-id="' + i.id + '"' : "") + '><span class="ico">' + icon("mail") + '</span><span class="grow"><span class="ttl">' + esc(i.id) + " · " + esc(i.scope) + '</span><span class="meta">' + esc(i.project) + " · " + L("pt.deadline", "Deadline") + " " + date(i.deadline) + (i.total ? " · " + money(i.total, i.currency) : "") + "</span></span>" + chip(i.status === "submitted" ? "subq" : "invited") + "</div>";
  }

  var VIEWS = { client: CLIENT, admin: ADMIN, supplier: SUPPLIER };

  /* ---------------- Actions ---------------- */
  function find(arr, id) { return arr.filter(function (x) { return x.id === id; })[0]; }

  function reasonModal(title, label, required, onOk, okLabel) {
    var m = modal(esc(title), '<div class="field"><label for="rsn">' + esc(label) + (required ? " *" : "") + '</label><textarea class="textarea" id="rsn" style="min-height:110px"></textarea><span class="msg">' + L("pt.reasonReq", "A reason is required.") + "</span></div>", '<button class="btn btn--ghost" data-close>' + L("pt.cancel", "Cancel") + '</button><button class="btn" data-ok>' + esc(okLabel || t("pt.confirm", "Confirm")) + "</button>");
    m.querySelector("[data-ok]").addEventListener("click", function () {
      var v = m.querySelector("#rsn").value.trim();
      if (required && v.length < 3) { m.querySelector(".field").classList.add("err"); return; }
      onOk(v);
      closeModal();
    });
  }

  function act(el) {
    var a = el.dataset.act, id = el.dataset.id;
    if (a === "signout") { sessionStorage.removeItem("sv-auth"); return; }
    if (READONLY && MUTATING.indexOf(a) > -1) { SV.toast(t("pt.roToast", "Read-only preview — changes can only be made by the account owner.")); return; }
    if (a === "reset") return resetDemo();
    if (a === "side") return document.body.classList.toggle("side-open");
    if (a === "ms") { el.classList.toggle("open"); return; }
    if (a === "notif") {
      var body = '<div class="rows">' + S.notifications.map(function (n) { return '<div class="row"><span class="ico">' + icon("bell") + '</span><span class="grow"><span class="ttl">' + esc(n.t) + '</span><span class="meta">' + date(n.at) + "</span></span>" + (n.read ? "" : chip("new")) + "</div>"; }).join("") + "</div>";
      modal(L("pt.notifications", "Notifications"), body);
      S.notifications.forEach(function (n) { n.read = true; }); save();
      return;
    }
    if (a === "ev") {
      var e = find(S.evidence, id);
      modal(esc(e.title), '<div style="border-radius:12px;overflow:hidden;margin-bottom:1.25rem;aspect-ratio:4/3">' + photo(e.seed, e.type) + '</div><dl class="kv"><dt>' + L("pt.k.status", "Status") + "</dt><dd>" + chip(e.status) + "</dd><dt>" + L("pt.k.uploader", "Uploaded by") + "</dt><dd>" + esc(e.by) + "</dd><dt>" + L("pt.captured", "Captured") + "</dt><dd>" + esc(e.captured) + ' <small class="muted">(' + L("pt.devTime", "device time, not independently verified") + ")</small></dd><dt>" + L("pt.uploaded", "Uploaded") + "</dt><dd>" + esc(e.uploaded) + "</dd><dt>" + L("pt.k.ms", "Milestone") + "</dt><dd>" + esc(msTitle(e.ms)) + "</dd>" + (e.note ? "<dt>" + L("pt.k.note", "Reviewer note") + "</dt><dd>" + esc(e.note) + "</dd>" : "") + "</dl>", "", false);
      return;
    }
    if (a === "report") {
      var r = find(S.reports, id);
      var li = function (arr) { return arr.length ? '<ul class="check-list">' + arr.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>" : '<p class="small muted">—</p>'; };
      modal(esc(r.id) + " · " + esc(r.period), "<p>" + esc(r.summary) + "</p><h4 style='font-size:1rem;margin-top:1.25rem'>" + L("pt.r.done", "Completed") + "</h4>" + li(r.done) + "<h4 style='font-size:1rem;margin-top:1.25rem'>" + L("pt.r.next", "Next steps") + "</h4>" + li(r.next) + "<h4 style='font-size:1rem;margin-top:1.25rem'>" + L("pt.r.blockers", "Blockers") + "</h4>" + li(r.blockers) + '<div class="comment" style="margin-top:1.25rem"><b>' + L("pt.inspector", "Inspector") + ":</b> " + esc(r.inspector) + "</div>", '<button class="btn btn--ghost" data-act="dl">' + L("pt.download", "Download") + " PDF</button>", true);
      return;
    }
    if (a === "dl") return SV.toast(t("pt.dlDemo", "Downloads are disabled in the demo."));
    if (a === "vote") {
      var ap = find(S.approvals, id);
      var d = el.dataset.d;
      var me = member(S.as);
      var finish = function (c) {
        ap.responses[S.as] = { d: d, c: c || "", at: nowStamp() };
        var aps = approvers();
        var ok = aps.filter(function (p) { return ap.responses[p.id] && ap.responses[p.id].d === "approve"; }).length;
        var no = aps.filter(function (p) { return ap.responses[p.id] && ap.responses[p.id].d === "reject"; }).length;
        if (ok >= S.threshold) ap.status = "approved";
        else if (aps.length - no < S.threshold) ap.status = "rejected";
        audit(me.name + " (demo)", d === "approve" ? "Approved" : d === "reject" ? "Rejected" : "Requested clarification", ap.id, c);
        if (ap.status === "approved") {
          var pr = S.payments.filter(function (p) { return p.approval === ap.id; })[0];
          if (pr) pr.status = "approvedpay";
          audit("System", "Threshold met (" + ok + "/" + S.threshold + ")", ap.id, "");
          SV.toast(t("pt.thresholdMet", "Threshold met — decision approved."));
        } else if (ap.status === "rejected") SV.toast(t("pt.rejectedFinal", "Decision rejected — threshold can no longer be met."));
        else SV.toast(t("pt.recorded", "Your response was recorded."));
        save(); render();
      };
      if (d === "approve") finish("");
      else reasonModal(d === "reject" ? t("pt.rejectT", "Reject request") : t("pt.clarifyT", "Ask a question"), d === "reject" ? t("pt.rejectL", "Why are you rejecting this?") : t("pt.clarifyL", "What would you like clarified?"), true, finish, d === "reject" ? t("pt.reject", "Reject") : t("pt.send", "Send"));
      return;
    }
    if (a === "newIssue") {
      var m = modal(L("pt.logIssue", "Log an issue"),
        '<div class="form"><div class="field"><label for="is-t">' + L("pt.f.title", "What's the issue?") + ' *</label><input class="input" id="is-t"><span class="msg">' + L("ct.e.req", "This field is required.") + '</span></div><div class="form-row"><div class="field"><label for="is-c">' + L("pt.f.cat", "Category") + '</label><select class="select" id="is-c"><option>Concern</option><option>Defect</option><option>Delay</option><option>Scope change</option></select></div><div class="field"><label for="is-s">' + L("pt.f.sev", "Severity") + '</label><select class="select" id="is-s"><option>Low</option><option selected>Medium</option><option>High</option></select></div></div><div class="field"><label for="is-d">' + L("pt.f.details", "Details") + '</label><textarea class="textarea" id="is-d" style="min-height:100px"></textarea></div><p class="small muted" style="margin:0">' + L("pt.f.attach", "In the live portal you can attach photos or video here.") + "</p></div>",
        '<button class="btn btn--ghost" data-close>' + L("pt.cancel", "Cancel") + '</button><button class="btn" data-ok>' + L("pt.submit", "Submit") + "</button>");
      m.querySelector("[data-ok]").addEventListener("click", function () {
        var title = m.querySelector("#is-t").value.trim();
        if (!title) { m.querySelector("#is-t").closest(".field").classList.add("err"); return; }
        var nid = "I-" + String(S.issues.length + 4).padStart(2, "0");
        var who = member(S.as).name;
        S.issues.unshift({ id: nid, title: title, cat: m.querySelector("#is-c").value, sev: m.querySelector("#is-s").value, owner: "Unassigned", due: "—", status: "open", opened: S.today, by: who, log: [date(S.today) + " · Logged by " + who + (m.querySelector("#is-d").value ? ": " + m.querySelector("#is-d").value : "")] });
        audit(who + " (demo)", "Issue logged", nid, title);
        save(); closeModal(); render(); SV.toast(t("pt.issueOk", "Issue logged. Operations will assign an owner."));
      });
      return;
    }
    if (a === "issue") {
      var is = find(S.issues, id);
      var foot = READONLY ? "" : ROLE === "admin" && is.status !== "closed" ? '<button class="btn btn--ghost" data-step="assigned">' + L("pt.assignMe", "Assign to me") + '</button><button class="btn btn--ghost" data-step="investigating">' + L("st.investigating", "Investigating") + '</button><button class="btn btn--ok" data-step="resolved">' + L("pt.resolve", "Resolve") + "</button>" : ROLE === "client" && is.status === "resolved" ? '<button class="btn btn--ok" data-step="closed">' + L("pt.confirmClose", "Confirm resolved") + "</button>" : "";
      var im = modal(esc(is.id) + " · " + esc(is.title), '<dl class="kv"><dt>' + L("pt.k.status", "Status") + "</dt><dd>" + chip(is.status) + "</dd><dt>" + L("pt.f.cat", "Category") + "</dt><dd>" + esc(is.cat) + "</dd><dt>" + L("pt.f.sev", "Severity") + "</dt><dd>" + esc(is.sev) + "</dd><dt>" + L("pt.owner", "Owner") + "</dt><dd>" + esc(is.owner) + "</dd><dt>" + L("pt.due", "Due") + "</dt><dd>" + date(is.due) + '</dd></dl><h4 style="font-size:1rem;margin-top:1.5rem">' + L("pt.commLog", "Communication log") + '</h4><ul class="hist">' + is.log.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>", foot);
      im.querySelectorAll("[data-step]").forEach(function (b) {
        b.addEventListener("click", function () {
          var stp = b.dataset.step;
          var apply = function (reason) {
            is.status = stp;
            if (stp === "assigned") { is.owner = "K. Ncube (Operations)"; if (is.due === "—") is.due = "2026-12-15"; }
            is.log.push(date(S.today) + " · " + (STATUS[stp] ? STATUS[stp][2] : stp) + (reason ? ": " + reason : ""));
            audit(ROLE === "admin" ? "K. Ncube (demo)" : member(S.as).name + " (demo)", "Issue → " + stp, is.id, reason || "");
            save(); closeModal(); render();
          };
          if (stp === "resolved") reasonModal(t("pt.resolve", "Resolve"), t("pt.resolution", "Resolution summary"), true, apply);
          else apply("");
        });
      });
      return;
    }
    if (a === "invite") {
      var iv = modal(L("pt.invite", "Invite member"), '<div class="form"><div class="field"><label for="iv-n">' + L("ct.f.name", "Full name") + ' *</label><input class="input" id="iv-n"></div><div class="field"><label for="iv-e">' + L("ct.f.email", "Email") + ' *</label><input class="input" id="iv-e" type="email"></div><div class="field"><label for="iv-r">' + L("pt.f.role", "Role") + '</label><select class="select" id="iv-r"><option value="viewer">' + L("pt.r.viewer", "Viewer") + '</option><option value="approver">' + L("pt.r.approver", "Approver") + "</option></select></div></div>", '<button class="btn btn--ghost" data-close>' + L("pt.cancel", "Cancel") + '</button><button class="btn" data-ok>' + L("pt.sendInvite", "Send invitation") + "</button>");
      iv.querySelector("[data-ok]").addEventListener("click", function () {
        var n = iv.querySelector("#iv-n").value.trim(), em = iv.querySelector("#iv-e").value.trim();
        if (!n || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { SV.toast(t("form.fix", "Please check the highlighted fields.")); return; }
        S.family.push({ id: "u" + (S.family.length + 1) + Date.now() % 1000, name: n, ini: n.split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2).toUpperCase(), role: iv.querySelector("#iv-r").value, email: em, status: "invited", color: "" });
        audit(member(S.as).name + " (demo)", "Invited family member", n, "");
        save(); closeModal(); render(); SV.toast(t("pt.inviteOk", "Invitation recorded (demo — no email sent)."));
      });
      return;
    }
    if (a === "enq") {
      var en = find(S.enquiries, id);
      var apply2 = function (reason) { en.status = el.dataset.d; if (reason) en.reason = reason; audit("K. Ncube (demo)", en.status === "declined" ? "Declined enquiry" : "Accepted for assessment", en.id, reason); save(); render(); };
      if (el.dataset.d === "declined") reasonModal(t("pt.decline", "Decline"), t("pt.declineL", "Reason for declining (shared with the requester)"), true, apply2);
      else apply2("");
      return;
    }
    if (a === "verify") {
      var ev = find(S.evidence, id);
      var d2 = el.dataset.d;
      reasonModal(d2 === "verified" ? t("pt.verify", "Verify") : d2 === "more" ? t("pt.more", "Request more") : t("pt.reject", "Reject"), t("pt.reasonL", "Reason / inspector note"), true, function (reason) {
        ev.status = d2;
        ev.note = d2 === "verified" ? "" : reason;
        var ms = find(S.milestones, ev.ms);
        ms.history.unshift(date(S.today) + " · " + (d2 === "verified" ? "Evidence verified" : d2 === "more" ? "More evidence requested" : "Evidence rejected") + ": " + ev.title + " — " + reason);
        var all = S.evidence.filter(function (x) { return x.ms === ms.id; });
        if (all.length && all.every(function (x) { return x.status === "verified"; })) { ms.status = "verified"; ms.history.unshift(date(S.today) + " · Milestone verified by K. Ncube (demo)"); }
        else if (all.some(function (x) { return x.status === "more"; })) ms.status = "more";
        audit("K. Ncube (demo)", d2 === "verified" ? "Verified evidence" : d2 === "more" ? "Requested more evidence" : "Rejected evidence", ev.id, reason);
        save(); render(); SV.toast(t("pt.saved", "Saved and added to the audit log."));
      }, t("pt.confirm", "Confirm"));
      return;
    }
    if (a === "payCheck") {
      var p = find(S.payments, id);
      p.status = "checked"; audit("K. Ncube (demo)", "Payment evidence checked", p.id, p.ref); save(); render(); return;
    }
    if (a === "newPay") {
      var pm = modal(L("pt.recordPay", "Record payment"), '<div class="form"><div class="form-row"><div class="field"><label>' + L("pt.th.payee", "Payee / purpose") + '</label><select class="select" id="pp-a">' + S.payments.filter(function (x) { return x.status === "approvedpay" || x.status === "requested"; }).map(function (x) { return '<option value="' + x.id + '">' + esc(x.id + " · " + x.payee + " · " + money(x.amount, x.currency)) + "</option>"; }).join("") + '</select></div><div class="field"><label>' + L("pt.th.extref", "External ref.") + ' *</label><input class="input" id="pp-r" placeholder="e.g. bank reference"></div></div><p class="small muted" style="margin:0">' + L("pt.payNote", "Recorded as “Reported paid” until proof is checked.") + "</p></div>", '<button class="btn btn--ghost" data-close>' + L("pt.cancel", "Cancel") + '</button><button class="btn" data-ok>' + L("pt.save", "Save") + "</button>");
      pm.querySelector("[data-ok]").addEventListener("click", function () {
        var sel = pm.querySelector("#pp-a"), ref = pm.querySelector("#pp-r").value.trim();
        if (!sel || !sel.value || !ref) { SV.toast(t("form.fix", "Please check the highlighted fields.")); return; }
        var px = find(S.payments, sel.value); px.ref = ref; px.status = "reported"; px.date = S.today;
        audit("K. Ncube (demo)", "Recorded external payment", px.id, ref); save(); closeModal(); render();
      });
      return;
    }
    if (a === "vet") { var s = find(S.suppliers, id); s.status = "verified"; s.review = "2027-12-08"; audit("K. Ncube (demo)", "Supplier verified", s.name, "Documents reviewed"); save(); render(); return; }
    if (a === "vetReq") { audit("K. Ncube (demo)", "Requested document renewal", find(S.suppliers, id).name, ""); save(); SV.toast(t("pt.renewReq", "Renewal request recorded.")); return; }
    if (a === "quote") {
      var inv = find(S.invitations, id);
      var rowsHtml = function () { return '<tr><td><input placeholder="' + esc(t("pt.li.desc", "Description")) + '"></td><td style="width:80px"><input type="number" min="0" value="1"></td><td style="width:110px"><input type="number" min="0" step="0.01" placeholder="0.00"></td><td class="num lt" style="width:90px">0</td><td style="width:36px"><button class="rm" type="button" aria-label="Remove">' + icon("x") + "</button></td></tr>"; };
      var qm = modal(esc(inv.id) + " · " + L("pt.submitQuote", "Submit quote"),
        '<p class="small"><b>' + L("pt.scope", "Scope") + ":</b> " + esc(inv.scope) + '<br><span class="muted">' + esc(inv.breakdown) + '</span></p><div class="tbl-wrap"><table class="tbl li-tbl"><thead><tr><th>' + L("pt.li.desc", "Description") + "</th><th>" + L("pt.li.qty", "Qty") + "</th><th>" + L("pt.li.unit", "Unit price") + '</th><th class="num">' + L("pt.th.amount", "Amount") + "</th><th></th></tr></thead><tbody>" + rowsHtml() + rowsHtml() + '</tbody></table></div><button class="btn btn--ghost btn--sm" type="button" data-add style="margin:.75rem 0 1.25rem">' + icon("plus") + L("pt.li.add", "Add line") + '</button><div class="form-row"><div class="field"><label>' + L("pt.cur", "Currency") + '</label><select class="select" id="q-cur"><option>USD</option><option>ZWG</option><option>ZAR</option></select></div><div class="field"><label>' + L("pt.lead", "Lead time (days)") + '</label><input class="input" id="q-lead" type="number" min="0" value="10"></div></div><div class="form-row" style="margin-top:1rem"><div class="field"><label>' + L("pt.valid", "Valid until") + '</label><input class="input" id="q-val" type="date" value="2027-01-15"></div><div class="field"><label>' + L("pt.excl", "Exclusions") + '</label><input class="input" id="q-ex" placeholder="e.g. scaffolding"></div></div><p style="margin-top:1.25rem;font-size:1.1rem">' + L("pt.total", "Total") + ': <b id="q-total">0</b></p>',
        '<button class="btn btn--ghost" data-close>' + L("pt.cancel", "Cancel") + '</button><button class="btn" data-ok>' + L("pt.submitQuote", "Submit quote") + "</button>", true);
      var tb = qm.querySelector("tbody");
      var recalc = function () {
        var tot = 0;
        tb.querySelectorAll("tr").forEach(function (tr) { var ins = tr.querySelectorAll("input"); var v = (+ins[1].value || 0) * (+ins[2].value || 0); tot += v; tr.querySelector(".lt").textContent = v.toFixed(2); });
        qm.querySelector("#q-total").textContent = money(tot, qm.querySelector("#q-cur").value);
        return tot;
      };
      qm.addEventListener("input", recalc);
      qm.addEventListener("change", recalc);
      qm.querySelector("[data-add]").addEventListener("click", function () { tb.insertAdjacentHTML("beforeend", rowsHtml()); });
      tb.addEventListener("click", function (e) { var rm = e.target.closest(".rm"); if (rm && tb.children.length > 1) { rm.closest("tr").remove(); recalc(); } });
      qm.querySelector("[data-ok]").addEventListener("click", function () {
        var tot = recalc();
        var filled = Array.prototype.some.call(tb.querySelectorAll("tr"), function (tr) { return tr.querySelector("input").value.trim(); });
        if (!filled || tot <= 0) { SV.toast(t("pt.quoteFix", "Add at least one line item with a price.")); return; }
        inv.status = "submitted"; inv.total = Math.round(tot); inv.currency = qm.querySelector("#q-cur").value; inv.submitted = S.today;
        audit("Highveld Roofing (demo)", "Quote submitted", inv.id, money(tot, inv.currency));
        save(); closeModal(); render(); SV.toast(t("pt.quoteOk", "Quote submitted for comparison."));
      });
      return;
    }
    if (a === "upload") {
      var ms2 = find(S.milestones, id);
      var um = modal(L("pt.uploadProgress", "Upload progress") + " · " + esc(ms2.title), '<div class="form"><div class="field"><label for="u-t">' + L("pt.f.caption", "Caption") + ' *</label><input class="input" id="u-t" placeholder="e.g. Sheeting fixed — north side"></div><div class="field"><label for="u-k">' + L("pt.f.type", "Type") + '</label><select class="select" id="u-k"><option value="photo">Photo</option><option value="video">Video</option><option value="doc">Invoice / document</option></select></div><div class="metrics-empty" style="padding:1.5rem">' + icon("upload") + '<p class="small" style="margin:.5rem 0 0">' + L("pt.dropDemo", "File picker disabled in the demo — a sample image will be used.") + "</p></div></div>", '<button class="btn btn--ghost" data-close>' + L("pt.cancel", "Cancel") + '</button><button class="btn" data-ok>' + L("pt.submit", "Submit") + "</button>");
      um.querySelector("[data-ok]").addEventListener("click", function () {
        var cap = um.querySelector("#u-t").value.trim();
        if (!cap) { um.querySelector("#u-t").closest(".field").classList.add("err"); return; }
        var stamp = nowStamp();
        var nid2 = "EV-" + (110 + S.evidence.length);
        S.evidence.unshift({ id: nid2, ms: ms2.id, title: cap, type: um.querySelector("#u-k").value, by: "Highveld Roofing (demo)", role: "supplier", captured: stamp, uploaded: stamp, status: "pending", seed: Math.floor(Math.random() * 20) });
        if (ms2.status === "progress" || ms2.status === "notstarted") ms2.status = "review";
        ms2.history.unshift(date(S.today) + " · Supplier submitted: " + cap);
        audit("Highveld Roofing (demo)", "Evidence submitted", nid2, cap);
        save(); closeModal(); render(); SV.toast(t("pt.uploadOk", "Uploaded — labelled supplier-submitted until reviewed."));
      });
      return;
    }
    if (a === "docUp") return SV.toast(t("pt.dlDemo", "Downloads are disabled in the demo."));
  }

  app.addEventListener("click", function (e) {
    var el = e.target.closest("[data-act]");
    if (el && el.tagName !== "SELECT") { act(el); }
    var fb = e.target.closest(".filters button");
    if (fb) { CLIENT._f = fb.dataset.f; renderView(); }
    if (e.target.closest(".p-nav a")) document.body.classList.remove("side-open");
  });
  document.addEventListener("click", function (e) {
    // actions inside modals (e.g. download) live outside #app
    var el = e.target.closest(".modal [data-act]");
    if (el) act(el);
  });
  app.addEventListener("change", function (e) {
    var el = e.target;
    if (READONLY && (el.dataset.act === "role" || el.dataset.act === "threshold")) { render(); return; }
    if (el.dataset.act === "role") { var f = member(el.dataset.id); f.role = el.value; if (S.threshold > approvers().length) S.threshold = approvers().length; audit(member(S.as).name + " (demo)", "Changed role", f.name, el.value); save(); render(); }
    if (el.dataset.act === "threshold") { S.threshold = +el.value; audit(member(S.as).name + " (demo)", "Changed approval rule", S.threshold + " of " + approvers().length, ""); save(); render(); SV.toast(t("pt.ruleOk", "Approval rule updated.")); }
  });

  /* ---------------- Render ---------------- */
  function renderView() {
    var v = document.getElementById("view");
    var cur = current();
    v.innerHTML = (READONLY ? '<div class="p-notice gold">' + icon("eye") + "<span><b>" + L("pt.roTitle", "Read-only preview.") + "</b> " + L("pt.roText", "You're viewing this portal with your own account's permissions. Actions are hidden and nothing you do here changes the record.") + "</span></div>" : "") + VIEWS[ROLE][cur]();
    app.classList.toggle("ro", READONLY);
    if (READONLY) v.querySelectorAll("select[data-act]").forEach(function (s) { s.disabled = true; });
    v.style.animation = "none"; void v.offsetWidth; v.style.animation = "";
    requestAnimationFrame(function () {
      v.querySelectorAll("[data-w]").forEach(function (i) { i.style.width = i.dataset.w + "%"; });
    });
    SV.applyLang(app);
  }
  function render() {
    shell();
    renderView();
    var titles = { client: "Client portal", admin: "Operations console", supplier: "Supplier dashboard" };
    document.title = titles[ROLE] + " — Shona Valley (demo)";
  }

  window.addEventListener("hashchange", function () { render(); window.scrollTo(0, 0); });
  document.addEventListener("sv:lang", render);

  load();
  save();
  render();
  document.documentElement.classList.remove("preload");
})();
