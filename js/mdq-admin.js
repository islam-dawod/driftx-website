/* DRIFTX MDQ — admin dashboard (trilingual).
   Password-gated list of all submissions (served by the Worker, data in KV).
   Clicking a row opens its full report. The password is held only in
   sessionStorage for this tab and sent as a Bearer token to the Worker. */
(function () {
  "use strict";
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var el = function (t, cls, html) { var e = document.createElement(t); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  var LANGS = ["en", "he", "ar"];
  var L = function () { var l = document.documentElement.lang; return LANGS.indexOf(l) > -1 ? l : "en"; };
  var P = function (o) { return o && (o[L()] != null ? o[L()] : o.en) || ""; };
  var root = $("#mdqAdmin");
  if (!root || !window.MDQ) return;
  var M = window.MDQ, U = M.ui;

  var T = {
    title: { en: "MDQ submissions", he: "פניות מהשאלון", ar: "إرسالات الاستبيان" },
    sub: { en: "Every client who completed the questionnaire.", he: "כל מי שהשלים את השאלון.", ar: "كل من أكمل الاستبيان." },
    login: { en: "Admin access", he: "כניסת מנהל", ar: "دخول المشرف" },
    loginSub: { en: "Enter the admin password to view submissions.", he: "הזן/י סיסמת מנהל לצפייה בפניות.", ar: "أدخل كلمة سر المشرف لعرض الإرسالات." },
    pw: { en: "Password", he: "סיסמה", ar: "كلمة السر" },
    enter: { en: "Enter", he: "כניסה", ar: "دخول" },
    wrong: { en: "Wrong password.", he: "סיסמה שגויה.", ar: "كلمة سر خاطئة." },
    err: { en: "Could not load. Is the API deployed?", he: "טעינה נכשלה. ה-API פרוס?", ar: "تعذّر التحميل. هل الـ API منشور؟" },
    empty: { en: "No submissions yet.", he: "אין פניות עדיין.", ar: "لا توجد إرسالات بعد." },
    refresh: { en: "Refresh", he: "רענון", ar: "تحديث" },
    logout: { en: "Log out", he: "התנתק", ar: "خروج" },
    count: { en: "{n} submissions", he: "{n} פניות", ar: "{n} إرسال" },
    cDate: { en: "Date", he: "תאריך", ar: "التاريخ" },
    cBiz: { en: "Business", he: "עסק", ar: "العمل" },
    cContact: { en: "Contact", he: "איש קשר", ar: "التواصل" },
    cAudience: { en: "Primary audience", he: "קהל ראשי", ar: "الجمهور الرئيسي" },
    cScore: { en: "Score", he: "ציון", ar: "الدرجة" },
    open: { en: "Open report ↗", he: "פתח דוח ↗", ar: "فتح التقرير ↗" },
  };
  var tok = function () { try { return sessionStorage.getItem("mdq_admin_key") || ""; } catch (e) { return ""; } };
  var setTok = function (v) { try { v ? sessionStorage.setItem("mdq_admin_key", v) : sessionStorage.removeItem("mdq_admin_key"); } catch (e) {} };

  function render() {
    root.innerHTML = "";
    if (!tok()) return renderLogin();
    renderList();
  }

  function renderLogin(msg) {
    var w = el("div", "mdq-screen");
    w.innerHTML =
      '<h2 class="mdq-h">' + P(T.login) + '</h2><p class="mdq-sub">' + P(T.loginSub) + '</p>' +
      '<label class="mdq-field" style="max-width:320px"><span>' + P(T.pw) + '</span><input id="admPw" type="password" autocomplete="current-password"></label>' +
      (msg ? '<div class="mdq-err" style="margin-top:14px">' + msg + '</div>' : '') +
      '<div class="mdq-actions"><button class="btn btn--primary" id="admGo">' + P(T.enter) + '</button></div>';
    root.appendChild(w);
    var inp = $("#admPw", w), go = $("#admGo", w);
    function tryLogin() {
      var pw = inp.value; if (!pw) return;
      go.disabled = true; go.textContent = "…";
      api("/api/mdq/list", pw).then(function (r) {
        if (r && r.ok) { setTok(pw); render(); }
        else if (r && r.status === 401) { renderLogin(P(T.wrong)); }
        else { renderLogin(P(T.err)); }
      });
    }
    go.addEventListener("click", tryLogin);
    inp.addEventListener("keydown", function (e) { if (e.key === "Enter") tryLogin(); });
    inp.focus();
  }

  function renderList() {
    var w = el("div", "mdq-report");
    w.innerHTML =
      '<div class="mdqr-adminbar"><div><h2 class="mdq-h" style="margin:0">' + P(T.title) + '</h2>' +
      '<p class="mdq-sub" style="margin:4px 0 0" id="admCount">' + P(T.sub) + '</p></div>' +
      '<div class="mdq-actions" style="margin:0"><button class="btn btn--ghost" id="admRefresh">' + P(T.refresh) + '</button>' +
      '<button class="btn btn--ghost" id="admLogout">' + P(T.logout) + '</button></div></div>' +
      '<div id="admBody"><div class="mdq-sub">…</div></div>';
    root.appendChild(w);
    $("#admRefresh", w).addEventListener("click", load);
    $("#admLogout", w).addEventListener("click", function () { setTok(""); render(); });
    load();
  }

  function load() {
    var body = $("#admBody"); if (!body) return;
    body.innerHTML = '<div class="mdq-sub">…</div>';
    api("/api/mdq/list", tok()).then(function (r) {
      if (!r || !r.ok) {
        if (r && r.status === 401) { setTok(""); render(); return; }
        body.innerHTML = '<div class="mdq-err">' + P(T.err) + '</div>'; return;
      }
      var items = r.items || [];
      var cnt = $("#admCount"); if (cnt) cnt.textContent = P(T.count).replace("{n}", items.length);
      if (!items.length) { body.innerHTML = '<div class="mdqr-none" style="color:var(--ink-3)">' + P(T.empty) + '</div>'; return; }
      body.innerHTML = tableHTML(items);
      body.querySelectorAll("[data-id]").forEach(function (rowEl) {
        rowEl.addEventListener("click", function () { openReport(rowEl.getAttribute("data-id")); });
      });
    });
  }

  function tableHTML(items) {
    var head = '<div class="mdqr-tbl"><div class="mdqr-tbl__head">' +
      '<span>' + P(T.cDate) + '</span><span>' + P(T.cBiz) + '</span><span>' + P(T.cContact) + '</span>' +
      '<span>' + P(T.cAudience) + '</span><span>' + P(T.cScore) + '</span><span></span></div>';
    var rows = items.map(function (it) {
      var vcls = it.verdict === "high" ? "good" : it.verdict === "mid" ? "mid" : "low";
      var aud = it.primary && U.audienceNames[it.primary] ? P(U.audienceNames[it.primary]) : (it.primary || "—");
      return '<div class="mdqr-tbl__row" data-id="' + esc(it.id) + '" role="button" tabindex="0">' +
        '<span class="muted">' + fmtDate(it.date) + '</span>' +
        '<span class="strong">' + esc(it.biz || "—") + '</span>' +
        '<span class="muted">' + esc(it.name || "") + (it.phone ? '<br>' + esc(it.phone) : '') + '</span>' +
        '<span>' + esc(aud) + '</span>' +
        '<span><span class="mdq-band ' + vcls + '">' + (it.score != null ? it.score : "—") + '</span></span>' +
        '<span class="mdqr-tbl__open">' + P(T.open) + '</span></div>';
    }).join("");
    return head + rows + '</div>';
  }

  function openReport(id) {
    // open the tab synchronously (within the click gesture) so it isn't popup-blocked,
    // then point it at the report once the data arrives.
    var win = window.open("", "_blank");
    api("/api/mdq/get?id=" + encodeURIComponent(id), tok()).then(function (r) {
      if (!r || !r.ok || !r.data) { if (win) win.close(); return; }
      var o = r.data;
      var json = JSON.stringify({ d: o.d || {}, a: o.a || {}, t: o.t });
      var b64 = btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      var url = "../report/?r=" + b64 + "&lang=" + L();
      if (win) win.location.href = url; else window.location.href = url;
    });
  }

  // fetch helper → { ok, status, items?/data? }
  function api(path, pw) {
    return fetch(path, { headers: { authorization: "Bearer " + pw } })
      .then(function (res) {
        return res.json().then(function (j) {
          if (path.indexOf("/get") > -1) return { ok: res.ok && (j.ok !== false), status: res.status, data: j };
          return { ok: res.ok && j.ok, status: res.status, items: j.items };
        }).catch(function () { return { ok: false, status: res.status }; });
      })
      .catch(function () { return { ok: false, status: 0 }; });
  }

  function fmtDate(iso) { if (!iso) return "—"; var d = new Date(iso); if (isNaN(d)) return esc(iso); return d.toLocaleDateString() + " " + d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  new MutationObserver(function () { render(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  render();
})();
