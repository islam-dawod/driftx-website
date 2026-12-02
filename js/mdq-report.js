/* DRIFTX MDQ — agency report renderer (trilingual).
   Reads payload from ?r= (base64url JSON) or sessionStorage, recomputes
   via mdq-data.js, renders the 6 report blocks. Agency-only view. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var el = function (t, cls, html) { var e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var LANGS = ["en", "he", "ar"];
  var L = function () { var l = document.documentElement.lang; return LANGS.indexOf(l) > -1 ? l : "en"; };
  var P = function (o) { return o && (o[L()] != null ? o[L()] : o.en) || ""; };
  var root = $("#mdqReport");
  if (!root || !window.MDQ) return;
  var M = window.MDQ, U = M.ui;

  function loadPayload() {
    var r = new URLSearchParams(location.search).get("r");
    if (r) {
      try {
        var b64 = r.replace(/-/g, "+").replace(/_/g, "/"); while (b64.length % 4) b64 += "=";
        var json = decodeURIComponent(escape(atob(b64)));
        var o = JSON.parse(json); return { details: o.d || {}, answers: o.a || {}, submittedAt: o.t };
      } catch (e) {}
    }
    try { var s = sessionStorage.getItem("mdq_last"); if (s) return JSON.parse(s); } catch (e) {}
    return null;
  }

  var payload = loadPayload();

  function render() {
    root.innerHTML = "";
    if (!payload) {
      root.appendChild(el("div", "mdq-screen", '<h2 class="mdq-h">' + P(U.rTitle) + '</h2><p class="mdq-sub">' +
        (L() === "he" ? "אין נתונים להצגה. פתח/י את הדוח מתוך הקישור שבמייל." : L() === "ar" ? "لا توجد بيانات. افتح التقرير من الرابط في البريد." : "No data to display. Open the report from the link in the email.") + '</p>'));
      return;
    }
    var a = payload.answers, d = payload.details, r = M.compute(a);
    var w = el("div", "mdq-report");

    w.appendChild(el("div", "mdq-agencytag", P(U.agencyOnly)));

    // Block 1 — summary
    var vk = r.verdict.key, vcls = vk === "high" ? "good" : vk === "mid" ? "mid" : "low";
    var head = el("div", "mdqr-head");
    head.innerHTML =
      '<div class="mdqr-score ' + vcls + '"><span class="n">' + r.potential + '</span><span class="of">/ 100</span></div>' +
      '<div class="mdqr-headmeta"><div class="mdqr-biz">' + esc(d.biz || "—") + '</div>' +
      '<div class="mdqr-label">' + P(U.rPotential) + '</div>' +
      '<span class="mdq-band ' + vcls + '">' + P(U.verdictWord[vk]) + '</span>' +
      '<p class="mdqr-verdict">' + P(r.verdict.sentence) + '</p>' +
      '<div class="mdqr-contact">' + esc(d.name || "") + (d.phone ? " · " + esc(d.phone) : "") + (d.email ? " · " + esc(d.email) : "") + '</div></div>';
    w.appendChild(head);

    // Block 2 — who to target
    var aud = block(P(U.rAudience));
    ["C", "S", "B"].forEach(function (k) {
      aud.appendChild(bar(P(U.audienceNames[k]), r.audienceScores[k], k === r.primary ? "var(--brand)" : k === r.secondary ? "var(--blue)" : "var(--ink-4)"));
    });
    var tags = '<div class="mdqr-tags"><span class="mdqr-pill primary">' + P(U.rPrimary) + ': ' + P(U.audienceNames[r.primary]) + '</span>' +
      '<span class="mdqr-pill">' + P(U.rSecondary) + ': ' + P(U.audienceNames[r.secondary]) + '</span></div>';
    if (r.recommendSecondary) tags += '<p class="mdqr-hint">' + P(U.rSecRec) + '</p>';
    aud.insertAdjacentHTML("beforeend", tags);
    // platform rec
    aud.insertAdjacentHTML("beforeend",
      '<div class="mdqr-sub2">' + P(U.rPlatforms) + '</div>' +
      '<div class="mdqr-plat"><div class="mdqr-plat__row"><span class="k">Meta</span><p>' + P(r.platform.meta) + '</p></div>' +
      '<div class="mdqr-plat__row"><span class="k">Google</span><p>' + P(r.platform.google) + '</p></div></div>');
    w.appendChild(aud);

    // Block 3 — readiness
    var rd = block(P(U.rReadiness));
    Object.keys(M.dims).forEach(function (k) {
      var v = r.dims[k], col = v >= 70 ? "var(--lime)" : v >= 45 ? "var(--yellow)" : "var(--coral)";
      rd.appendChild(bar(P(M.dims[k].name) + ' · ' + M.dims[k].w + '%', v, col));
    });
    w.appendChild(rd);

    // Block 4 — improvements
    var im = block(P(U.rImprove));
    if (!r.improvements.length) im.appendChild(el("p", "mdqr-none", P(U.rNoImprove)));
    else {
      var list = el("div", "mdqr-imp");
      r.improvements.forEach(function (it) {
        var pcls = it.p === 1 ? "p1" : it.p === 2 ? "p2" : "p3";
        list.appendChild(el("div", "mdqr-imp__item " + pcls,
          '<span class="mdqr-imp__tag">' + P(U.priorities[it.p]) + '</span><p>' + esc(M.impText(it, L(), a, r)) + '</p>'));
      });
      im.appendChild(list);
    }
    w.appendChild(im);

    // Block 5 — 5-year vision (Q29-35)
    var vi = block(P(U.rVision));
    var vt = el("div", "mdqr-vision");
    M.questions.filter(function (q) { return q.part === 5; }).forEach(function (q) {
      vt.appendChild(el("div", "mdqr-va", '<div class="q">' + P(q.text) + '</div><div class="v">' + esc(answerText(q, a[q.id])) + '</div>'));
    });
    vi.appendChild(vt); w.appendChild(vi);

    // Block 6 — all answers (parts 1-5)
    var al = block(P(U.rAllAnswers));
    var tbl = el("div", "mdqr-table");
    M.questions.filter(function (q) { return q.part < 5 && q.type !== "text"; }).forEach(function (q) {
      tbl.appendChild(el("div", "mdqr-row", '<div class="q">' + P(q.text) + '</div><div class="v">' + esc(answerText(q, a[q.id])) + '</div>'));
    });
    al.appendChild(tbl); w.appendChild(al);

    w.appendChild(el("p", "mdq-note", P(U.rFooter)));
    root.appendChild(w);
  }

  function answerText(q, v) {
    if (v == null || v === "") return "—";
    if (q.type === "text") return v;
    var ids = Array.isArray(v) ? v : [v];
    return ids.map(function (oid) { var o = q.opts.filter(function (x) { return x.id === oid; })[0]; return o ? P(o) : oid; }).join(" · ");
  }
  function block(title) { var b = el("div", "mdqr-block"); b.appendChild(el("h3", null, title)); return b; }
  function bar(label, pct, col) {
    return el("div", "mdqr-bar", '<span class="l">' + label + '</span><span class="t"><i style="width:' + pct + '%;background:' + col + '"></i></span><span class="p">' + pct + '%</span>');
  }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  var ql = new URLSearchParams(location.search).get("lang");
  var langBtn = function (l) { return document.querySelector('.lang button[data-lang="' + l + '"]'); };
  if (ql && LANGS.indexOf(ql) > -1 && langBtn(ql) && document.documentElement.lang !== ql) { langBtn(ql).click(); }
  else { render(); }
})();
