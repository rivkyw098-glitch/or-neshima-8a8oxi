/* ==========================================================================
   באנר עוגיות + Google Tag Manager (23/12/2026)
   להפעלה: לכתוב את המזהה של אור ב-GTM_ID, למשל "GTM-ABC1234".
   כל עוד הוא ריק: אין באנר, אין קישורי פרטיות בפוטר, ושום דבר לא נטען.
   לצפייה מקדימה בלי מזהה: index.html?consent=preview

   GTM נטען רק אחרי שהגולש אישר. בלי אישור לא נטען כלום ולא נשלח כלום.
   אירועים ל-dataLayer: whatsapp_click, whatsapp_group_click, phone_click, form_submit.
   לעולם לא לשלוח לכאן שם, טלפון או תוכן מהטופס.
   ========================================================================== */
(function () {
  "use strict";
  var GTM_ID = "";

  var KEY = "or-consent", YEAR = 365 * 24 * 60 * 60 * 1000;
  var preview = /[?&]consent=preview\b/.test(location.search);
  var valid = /^GTM-[A-Z0-9]+$/.test(GTM_ID);
  var allowed = false;

  window.orTrack = function (name) {
    if (allowed) { window.dataLayer.push({ event: name }); }
  };
  if (!valid && !preview) return;

  function read() {
    try {
      var c = JSON.parse(localStorage.getItem(KEY));
      if (c && Date.now() - c.at < YEAR) return c.v;
    } catch (e) {}
    return null;
  }
  function save(v) {
    try { localStorage.setItem(KEY, JSON.stringify({ v: v, at: Date.now() })); } catch (e) {}
  }

  function start() {
    if (allowed) return;
    allowed = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag("consent", "default", {
      ad_storage: "granted", ad_user_data: "granted",
      ad_personalization: "granted", analytics_storage: "granted"
    });
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    if (!valid) return;
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
    document.head.appendChild(s);
  }

  /* ביטול אישור: מוחקים את עוגיות המדידה של האתר */
  function clearCookies() {
    var host = location.hostname.replace(/^www\./, "");
    document.cookie.split(";").forEach(function (c) {
      var n = c.split("=")[0].trim();
      if (!/^(_ga|_gid|_gat|_gcl|_fbp|_fbc)/.test(n)) return;
      ["", "; domain=" + host, "; domain=." + host].forEach(function (d) {
        document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/" + d;
      });
    });
  }

  var css =
    ".ck{position:fixed;inset-inline:12px;bottom:12px;z-index:60;max-width:560px;margin-inline:auto;" +
      "background:#fffaf2;color:#3d2b20;border:1px solid rgba(110,80,55,.2);border-radius:24px;padding:18px 20px;" +
      "box-shadow:0 22px 50px -20px rgba(40,26,18,.6);font-size:.95rem;line-height:1.6;text-align:start}" +
    ".ck[hidden]{display:none}" +
    ".ck a{color:#84462a;text-underline-offset:3px}" +
    ".ck-row{display:flex;gap:10px;margin-top:14px}" +
    ".ck-row button{flex:1;min-height:46px;border-radius:100px;font:inherit;font-weight:600;cursor:pointer;" +
      "color:#fff;background:#9c5531;border:1px solid #9c5531}" +
    ".ck-row button:hover{background:#84462a}" +
    ".ck-open .wa-float{display:none}" +
    "footer .ck-links{margin:18px 0 0;padding-bottom:56px;font-size:.85rem;display:flex;gap:18px;justify-content:center}" +
    ".ck-links a,.ck-links button{color:inherit;font:inherit;background:none;border:0;padding:6px 0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}";

  function ready(fn) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  if (read() === "yes") start();

  ready(function () {
    var st = document.createElement("style");
    st.textContent = css;
    document.head.appendChild(st);

    var privacy = "privacy.html" + (preview ? "?consent=preview" : "");
    var box = document.createElement("div");
    box.className = "ck";
    box.hidden = true;
    box.setAttribute("role", "region");
    box.setAttribute("aria-label", "הסכמה לעוגיות");
    box.innerHTML =
      '<p>באישור שלכם נשתמש בעוגיות של גוגל ומטא, כדי להבין איך משתמשים באתר ולהציג לכם פרסומות שלנו באינסטגרם ובפייסבוק. ' +
      '<a href="' + privacy + '">מדיניות פרטיות</a></p>' +
      '<div class="ck-row"><button type="button" data-v="yes">אישור</button>' +
      '<button type="button" data-v="no">לא תודה</button></div>';
    document.body.appendChild(box);

    function show(open) {
      box.hidden = !open;
      document.documentElement.classList.toggle("ck-open", open);
    }
    box.addEventListener("click", function (e) {
      var v = e.target.getAttribute && e.target.getAttribute("data-v");
      if (!v) return;
      save(v);
      show(false);
      if (v === "yes") start();
      else {
        clearCookies();
        if (allowed) location.reload(); /* כבר נטען קודם: טעינה מחדש עוצרת אותו */
      }
    });

    var foot = document.querySelector("footer .wrap");
    if (foot) {
      var links = document.createElement("p");
      links.className = "ck-links";
      links.innerHTML = '<a href="' + privacy + '">מדיניות פרטיות</a><button type="button">הגדרות עוגיות</button>';
      links.querySelector("button").addEventListener("click", function () {
        show(true);
        box.querySelector("button").focus();
      });
      foot.appendChild(links);
    }

    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (!a) return;
      if (a.href.indexOf("https://wa.me/") === 0) window.orTrack("whatsapp_click");
      else if (a.href.indexOf("https://chat.whatsapp.com/") === 0) window.orTrack("whatsapp_group_click");
      else if (a.href.indexOf("tel:") === 0) window.orTrack("phone_click");
    });

    if (read() === null) show(true);
  });
})();
