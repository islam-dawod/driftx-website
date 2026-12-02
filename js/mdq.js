/* DRIFTX MDQ — questionnaire engine (trilingual, client-side).
   Screens: intro → business details → parts 1-6 → thank-you.
   On submit: compute (mdq-data.js), email agency via Web3Forms,
   and produce an agency report link (payload encoded in URL). */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var el = function (t, cls, html) { var e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var LANGS = ["en", "he", "ar"];
  var L = function () { var l = document.documentElement.lang; return LANGS.indexOf(l) > -1 ? l : "en"; };
  var P = function (o) { return o && (o[L()] != null ? o[L()] : o.en) || ""; };
  var WEB3_KEY = "477df105-458a-4096-a515-b7b62b763065";

  var root = $("#mdqApp");
  if (!root || !window.MDQ) return;
  var M = window.MDQ, U = M.ui;

  // screens: 0 intro, 1 business, 2..7 parts(0..5), 8 thankyou
  var S = { screen: 0, details: {}, answers: {}, sending: false, done: false };

  function partQuestions(pi) { return M.questions.filter(function (q) { return q.part === pi; }); }

  function render() {
    root.innerHTML = "";
    if (S.screen === 0) return renderIntro();
    if (S.screen === 1) return renderBusiness();
    if (S.screen === 8) return renderThanks();
    renderPart(S.screen - 2);
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  /* ---------- intro ---------- */
  function renderIntro() {
    var w = el("div", "mdq-hero");
    w.innerHTML =
      '<div class="mdq-eyebrow">' + P(U.brand) + '</div>' +
      '<h1 class="mdq-kicker">' + P(U.introH) + '</h1>' +
      '<p class="mdq-lead">' + P(U.introP) + '</p>' +
      '<div class="mdq-meta"><span class="mdq-chip">35 ' + (L() === "he" ? "שאלות" : L() === "ar" ? "سؤالاً" : "questions") + '</span>' +
      '<span class="mdq-chip">' + P(U.time) + '</span></div>' +
      '<div class="mdq-actions"><button class="btn btn--primary" id="mdqStart">' + P(U.start) + ' →</button></div>' +
      '<p class="mdq-note">' + P(U.privacy) + '</p>';
    root.appendChild(w);
    $("#mdqStart", w).addEventListener("click", function () { S.screen = 1; render(); });
  }

  /* ---------- business details ---------- */
  function renderBusiness() {
    var w = el("div", "mdq-screen");
    w.innerHTML =
      progressHTML(0) +
      '<h2 class="mdq-h">' + P(U.bizH) + '</h2><p class="mdq-sub">' + P(U.bizSub) + '</p>' +
      '<div class="mdq-fields">' +
      field("biz", U.fBiz, "text") + field("name", U.fName, "text") +
      field("phone", U.fPhone, "tel") + field("email", U.fEmail, "email") +
      '</div>' +
      '<div class="mdq-err" id="mdqErr" hidden></div>' +
      actionsHTML(true);
    root.appendChild(w);
    bindNav(w, function () {
      var ok = true; S.details = {};
      ["biz", "name", "phone", "email"].forEach(function (k) {
        var inp = $('[data-f="' + k + '"]', w); var v = inp.value.trim();
        if (!v) { inp.classList.add("miss"); ok = false; } else { inp.classList.remove("miss"); S.details[k] = v; }
      });
      var em = $('[data-f="email"]', w);
      if (em.value.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em.value.trim())) { em.classList.add("miss"); ok = false; }
      if (!ok) { var e = $("#mdqErr", w); e.hidden = false; e.textContent = P(U.required); return false; }
      return true;
    }, function () { S.screen = 0; render(); });
    function field(k, lab, type) {
      return '<label class="mdq-field"><span>' + P(lab) + '</span>' +
        '<input data-f="' + k + '" type="' + type + '" value="' + (S.details[k] || "") + '" autocomplete="off"></label>';
    }
  }

  /* ---------- a part screen (all its questions) ---------- */
  function renderPart(pi) {
    var part = M.parts[pi], qs = partQuestions(pi);
    var w = el("div", "mdq-screen");
    w.innerHTML =
      progressHTML(pi + 1) +
      '<h2 class="mdq-h">' + P(part.title) + '</h2><p class="mdq-sub">' + P(part.sub) + '</p>' +
      '<div class="mdq-qs" id="mdqQs"></div>' +
      '<div class="mdq-err" id="mdqErr" hidden></div>' +
      actionsHTML(pi < 5, pi === 5);
    root.appendChild(w);
    var holder = $("#mdqQs", w);
    qs.forEach(function (q, idx) { holder.appendChild(questionCard(q, idx + 1)); });

    bindNav(w, function () {
      // validate: every non-text question answered
      var firstMiss = null;
      qs.forEach(function (q) {
        var card = $('[data-q="' + q.id + '"]', w);
        if (q.type === "text") { var ta = $("textarea", card); if (ta) S.answers[q.id] = ta.value.trim(); return; }
        var v = S.answers[q.id];
        var empty = v == null || (Array.isArray(v) && v.length === 0);
        if (empty) { card.classList.add("miss"); if (!firstMiss) firstMiss = card; } else { card.classList.remove("miss"); }
      });
      if (firstMiss) {
        var e = $("#mdqErr", w); e.hidden = false; e.textContent = P(U.required);
        firstMiss.scrollIntoView({ behavior: "smooth", block: "center" });
        return false;
      }
      if (pi === 5) { submit(); return false; }
      return true;
    }, function () { S.screen = pi + 1; render(); }); // back
  }

  function questionCard(q, num) {
    var card = el("div", "mdq-q"); card.setAttribute("data-q", q.id);
    var head = '<div class="mdq-q__text"><span class="mdq-q__n">' + num + '</span>' + P(q.text) +
      (q.type === "multi" ? ' <em class="mdq-multi">(' + (q.maxSel ? P(U.max2) : (L() === "he" ? "ניתן לבחור כמה" : L() === "ar" ? "اختيار متعدّد" : "multiple")) + ')</em>' : "") +
      (q.type === "text" ? ' <em class="mdq-multi">(' + P(U.optional) + ')</em>' : "") + '</div>';
    card.innerHTML = head;
    if (q.type === "text") {
      var ta = el("textarea", "mdq-text"); ta.maxLength = 400; ta.rows = 3;
      ta.placeholder = P(U.openPlaceholderMax); ta.value = S.answers[q.id] || "";
      card.appendChild(ta); return card;
    }
    var opts = el("div", "mdq-opts");
    q.opts.forEach(function (o) {
      var b = el("button", "mdq-opt"); b.type = "button"; b.setAttribute("data-o", o.id);
      if (isSel(q, o.id)) b.classList.add("sel");
      b.innerHTML = '<span class="mdq-mark ' + (q.type === "multi" ? "box" : "radio") + '"></span><span>' + P(o) + '</span>';
      b.addEventListener("click", function () { toggle(q, o.id, card); });
      opts.appendChild(b);
    });
    card.appendChild(opts); return card;
  }

  function isSel(q, oid) { var v = S.answers[q.id]; return Array.isArray(v) ? v.indexOf(oid) > -1 : v === oid; }

  function toggle(q, oid, card) {
    if (q.type === "single") { S.answers[q.id] = oid; }
    else {
      var arr = Array.isArray(S.answers[q.id]) ? S.answers[q.id].slice() : [];
      var at = arr.indexOf(oid);
      if (at > -1) arr.splice(at, 1);
      else {
        // Q7 special: "none" cancels others, others cancel "none"
        if (q.rule === "q7") {
          if (oid === "none") arr = [];
          else arr = arr.filter(function (x) { return x !== "none"; });
        }
        if (q.maxSel && arr.length >= q.maxSel) {
          flashMax(card); return;
        }
        arr.push(oid);
      }
      S.answers[q.id] = arr;
    }
    // re-render just this card's option states
    card.querySelectorAll(".mdq-opt").forEach(function (b) {
      b.classList.toggle("sel", isSel(q, b.getAttribute("data-o")));
    });
    card.classList.remove("miss");
  }

  function flashMax(card) {
    var tag = card.querySelector(".mdq-maxmsg");
    if (!tag) { tag = el("div", "mdq-maxmsg", P(U.max2)); card.querySelector(".mdq-q__text").appendChild(tag); }
    tag.classList.add("show"); setTimeout(function () { tag.classList.remove("show"); }, 1400);
  }

  /* ---------- shared UI ---------- */
  function progressHTML(step) { // step 0..6 (business=0, parts 1..6)
    var pct = Math.round((step / 6) * 100);
    var label = step === 0 ? P(U.bizH) : P(U.partOf).replace("{n}", step);
    return '<div class="mdq-prog"><span class="mdq-prog__label">' + label + '</span>' +
      '<span class="mdq-prog__bar"><i style="width:' + pct + '%"></i></span></div>';
  }
  function actionsHTML(hasNext, isLast) {
    return '<div class="mdq-actions mdq-actions--nav">' +
      '<button class="btn btn--ghost" data-back>' + P(U.back) + '</button>' +
      '<button class="btn btn--primary" data-next>' + (isLast ? P(U.submit) : P(U.next)) + ' →</button></div>';
  }
  function bindNav(w, validate, onBack) {
    var next = $("[data-next]", w), back = $("[data-back]", w);
    if (next) next.addEventListener("click", function () {
      if (S.sending) return;
      var ok = validate(); if (ok) { S.screen++; render(); }
    });
    if (back) back.addEventListener("click", function () { if (onBack) onBack(); });
  }

  /* ---------- submit ---------- */
  function submit() {
    if (S.sending) return;
    S.sending = true;
    var next = $("[data-next]"); if (next) { next.textContent = P(U.sending); next.disabled = true; }

    var result = M.compute(S.answers);
    var payload = { details: S.details, answers: S.answers, submittedAt: new Date().toISOString() };
    var reportUrl = buildReportUrl(payload);

    try { sessionStorage.setItem("mdq_last", JSON.stringify(payload)); } catch (e) {}

    // 1) store in the DriftX admin dashboard (Cloudflare Worker + KV)
    var store = fetch("/api/mdq/submit", {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({
        details: S.details, answers: S.answers, submittedAt: payload.submittedAt, botcheck: "",
        summary: { biz: S.details.biz, name: S.details.name, phone: S.details.phone, email: S.details.email,
          score: result.potential, verdict: result.verdict.key, primary: result.primary, secondary: result.secondary },
      }),
    }).catch(function () { return null; });

    // 2) email the agency a copy with the report link (notification)
    var fd = new FormData();
    fd.append("access_key", WEB3_KEY);
    fd.append("subject", "MDQ · " + (S.details.biz || "—") + " · " + P(U.verdictWord[result.verdict.key]) + " (" + result.potential + "/100)");
    fd.append("from_name", "DriftX MDQ");
    fd.append("botcheck", "");
    fd.append("message", emailText(result, payload, reportUrl));
    var mail = fetch("https://api.web3forms.com/submit", { method: "POST", body: fd }).catch(function () { return null; });

    Promise.all([store, mail]).then(function () {
      S.sending = false; S.done = true; S.reportUrl = reportUrl;
      S.screen = 8; render();
    });
  }

  function buildReportUrl(payload) {
    var json = JSON.stringify({ d: payload.details, a: payload.answers, t: payload.submittedAt });
    var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    var base = location.href.replace(/\/mdq\/.*$/, "/mdq/") ;
    if (!/\/mdq\/$/.test(base)) base = location.origin + "/mdq/";
    return base + "report/?r=" + b64 + "&lang=" + L();
  }

  function emailText(r, payload, reportUrl) {
    var d = payload.details, lines = [];
    var en = { // email is for the agency — keep it in Hebrew+English labels, readable
    };
    lines.push("── DriftX MDQ — new submission ──");
    lines.push("Business: " + (d.biz || "—"));
    lines.push("Contact: " + (d.name || "—") + " · " + (d.phone || "—") + " · " + (d.email || "—"));
    lines.push("Submitted: " + payload.submittedAt);
    lines.push("");
    lines.push("Potential score: " + r.potential + "/100  (" + M.label(U.verdictWord[r.verdict.key], "en") + ")");
    lines.push("Audience: C " + r.audienceScores.C + "% / S " + r.audienceScores.S + "% / B " + r.audienceScores.B + "%");
    lines.push("Primary: " + r.primary + (r.recommendSecondary ? "  + Secondary: " + r.secondary + " (small gap)" : "  (Secondary: " + r.secondary + ")"));
    lines.push("Readiness:  site " + r.dims.site + "% · content " + r.dims.content + "% · budget " + r.dims.budget + "% · ops " + r.dims.ops + "% · product " + r.dims.product + "%");
    lines.push("");
    lines.push("Top improvements:");
    if (!r.improvements.length) lines.push("  (none — can proceed)");
    r.improvements.forEach(function (it) { lines.push("  [P" + it.p + "] " + M.impText(it, "en", payload.answers, r)); });
    lines.push("");
    lines.push("Answers:");
    M.questions.forEach(function (q) {
      var v = payload.answers[q.id]; if (v == null || v === "") { lines.push("  " + q.id + ". " + M.label(q.text, "en") + " → —"); return; }
      var ans;
      if (q.type === "text") ans = v;
      else { var ids = Array.isArray(v) ? v : [v]; ans = ids.map(function (oid) { var o = q.opts.filter(function (x) { return x.id === oid; })[0]; return o ? M.label(o, "en") : oid; }).join(", "); }
      lines.push("  " + q.id + ". " + M.label(q.text, "en") + " → " + ans);
    });
    lines.push("");
    lines.push("Full report: " + reportUrl);
    return lines.join("\n");
  }

  /* ---------- thank you ---------- */
  function renderThanks() {
    var w = el("div", "mdq-hero mdq-thanks");
    w.innerHTML =
      '<div class="mdq-check" aria-hidden="true"><svg viewBox="0 0 48 48"><path d="M14 25l7 7 14-15"/></svg></div>' +
      '<h1 class="mdq-kicker">' + P(U.thankH) + '</h1>' +
      '<p class="mdq-lead">' + P(U.thankP) + '</p>' +
      '<div class="mdq-actions"><a class="btn btn--ghost" href="../">' + (L() === "he" ? "חזרה לאתר" : L() === "ar" ? "العودة للموقع" : "Back to site") + '</a></div>';
    root.appendChild(w);
  }

  /* ---------- language: persist, URL, live switch (preserve answers) ---------- */
  var langBtn = function (l) { return document.querySelector('.lang button[data-lang="' + l + '"]'); };
  new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  var ql = new URLSearchParams(location.search).get("lang");
  if (ql && LANGS.indexOf(ql) > -1 && langBtn(ql) && document.documentElement.lang !== ql) {
    langBtn(ql).click();
  } else {
    render();
  }
})();
