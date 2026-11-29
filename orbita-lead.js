/* Orbita Group — форма заявки на сайте.
 * Заявка уходит на /api/lead на нашем же сервере (сервис orbita-lead), а он пересылает её в Telegram-бот.
 * ВАЖНО: токен бота здесь НЕ хранится (иначе его мог бы скопировать любой посетитель):
 * он лежит только на сервере, в /etc/orbita-lead.env.
 * Если ENDPOINT пустой, форма на сайте не показывается.
 */
(function () {
  "use strict";

  var ENDPOINT = "https://orbitagroup.uz/api/lead";
  var CONVERSION = "AW-18395049728/wOLXCJLVu-0cEIDeuMNE"; // та же конверсия «Website lead», что и у звонков/Telegram

  if (!ENDPOINT || ENDPOINT.indexOf("https://") !== 0) return;
  if (window.__orbitaLead) return;
  window.__orbitaLead = true;

  var lang = (document.documentElement.lang || "ru").slice(0, 2).toLowerCase();
  if (lang !== "uz" && lang !== "en") lang = "ru";

  var TXT = {
    ru: {
      title: "Или оставьте заявку — перезвоним в рабочее время",
      standaloneTitle: "Оставьте заявку",
      standaloneText: "Напишите, что нужно, — перезвоним в рабочее время (Пн–Пт 09:00–18:00).",
      name: "Ваше имя",
      phone: "Телефон",
      message: "Расскажите о компании: число сотрудников и оборот",
      send: "Перезвоните мне",
      sending: "Отправляем…",
      ok: "Спасибо! Заявка отправлена — перезвоним в рабочее время (Пн–Пт 09:00–18:00).",
      bad: "Проверьте номер телефона.",
      err: "Не удалось отправить. Позвоните +998 87 941 91 38 или напишите в Telegram: @orbitagroupuz.",
      note: "Нажимая кнопку, вы соглашаетесь на обработку контактных данных для связи с вами."
    },
    uz: {
      title: "Yoki ariza qoldiring — ish vaqtida qo'ng'iroq qilamiz",
      standaloneTitle: "Ariza qoldiring",
      standaloneText: "Nima kerakligini yozing — ish vaqtida qo'ng'iroq qilamiz (Du–Ju 09:00–18:00).",
      name: "Ismingiz",
      phone: "Telefon",
      message: "Kompaniya haqida yozing: xodimlar soni va aylanma",
      send: "Menga qo'ng'iroq qiling",
      sending: "Yuborilmoqda…",
      ok: "Rahmat! Ariza yuborildi — ish vaqtida qo'ng'iroq qilamiz (Du–Ju 09:00–18:00).",
      bad: "Telefon raqamini tekshiring.",
      err: "Yuborib bo'lmadi. +998 87 941 91 38 raqamiga qo'ng'iroq qiling yoki Telegramga yozing: @orbitagroupuz.",
      note: "Tugmani bosish orqali siz bog'lanish uchun kontakt ma'lumotlaringizni qayta ishlashga rozilik bildirasiz."
    },
    en: {
      title: "Or leave a request — we'll call you back in business hours",
      standaloneTitle: "Leave a request",
      standaloneText: "Tell us what you need — we'll call you back in business hours (Mon–Fri 09:00–18:00).",
      name: "Your name",
      phone: "Phone",
      message: "Tell us about your company: number of employees and turnover",
      send: "Call me back",
      sending: "Sending…",
      ok: "Thank you! Your request was sent — we'll call you in business hours (Mon–Fri 09:00–18:00).",
      bad: "Please check your phone number.",
      err: "Could not send. Call +998 87 941 91 38 or message us on Telegram: @orbitagroupuz.",
      note: "By clicking the button you agree to the processing of your contact details so that we can reach you."
    }
  };
  var t = TXT[lang];

  var CSS =
    ".cta-band .lead-box{max-width:760px;margin:38px auto 0;text-align:left}" +
    ".cta-band .lead-box .lead-title{max-width:none;margin:0 0 14px;color:#fff;font-size:15px;font-weight:600;text-align:center}" +
    ".lead-form{display:grid;grid-template-columns:1fr 1fr;gap:12px}" +
    ".lead-form input[type=text],.lead-form input[type=tel]{width:100%;padding:15px 22px;font:inherit;font-size:15px;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.3);border-radius:999px;outline:none;transition:border-color .2s,background .2s}" +
    ".lead-form textarea{width:100%;padding:15px 22px;font:inherit;font-size:15px;line-height:1.45;color:#fff;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.3);border-radius:22px;outline:none;resize:vertical;min-height:88px;transition:border-color .2s,background .2s}" +
    ".lead-form input::placeholder,.lead-form textarea::placeholder{color:#B9BFCB}" +
    ".lead-form input:focus,.lead-form textarea:focus{border-color:#2BAF7D;background:rgba(255,255,255,.13)}" +
    ".lead-form textarea[name=message]{grid-column:1/-1}" +
    ".lead-form .lead-btn{grid-column:1/-1;justify-self:center;min-width:250px;cursor:pointer;font-family:inherit}" +
    ".lead-form .lead-btn[disabled]{opacity:.6;cursor:default}" +
    ".lead-hp{position:absolute!important;left:-9999px!important;top:auto!important;width:1px!important;height:1px!important;opacity:0!important;overflow:hidden!important}" +
    ".lead-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}" +
    ".cta-band .lead-box .lead-note{max-width:560px;margin:14px auto 0;font-size:12px;line-height:1.5;color:#8E97A3;text-align:center}" +
    ".cta-band .lead-box .lead-status{max-width:560px;min-height:22px;margin:12px auto 0;font-size:15px;line-height:1.5;text-align:center}" +
    ".lead-status.ok{color:#7BE0B0}.lead-status.err{color:#FFB4A8}" +
    "@media(max-width:600px){.lead-form{grid-template-columns:1fr}.lead-form .lead-btn{width:100%;min-width:0}}";

  function readAttrib() {
    var keys = ["gclid", "gbraid", "wbraid", "utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"];
    var cur = {};
    try {
      var qs = new URLSearchParams(location.search);
      keys.forEach(function (k) { var v = qs.get(k); if (v) cur[k] = v.slice(0, 120); });
    } catch (e) {}
    var saved = {};
    try { saved = JSON.parse(sessionStorage.getItem("orbita_attrib") || "{}") || {}; } catch (e) {}
    if (Object.keys(cur).length) {
      saved = cur;
      try { sessionStorage.setItem("orbita_attrib", JSON.stringify(saved)); } catch (e) {}
    }
    return saved;
  }

  // Откуда пришёл посетитель: запоминаем внешний сайт с первой страницы визита,
  // иначе после перехода по страницам источником считался бы сам orbitagroup.uz.
  function readRef() {
    var ref = "";
    try {
      var host = document.referrer ? new URL(document.referrer).hostname : "";
      if (host && host.replace(/^www\./, "") !== location.hostname.replace(/^www\./, "")) ref = host;
    } catch (e) {}
    try {
      if (ref) sessionStorage.setItem("orbita_ref", ref);
      else ref = sessionStorage.getItem("orbita_ref") || "";
    } catch (e) {}
    return ref;
  }

  var attrib = readAttrib(); // запоминаем источник на первой странице визита
  var entryRef = readRef();
  var started = Date.now();

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }

  function buildForm(standalone) {
    var box = el("div", { "class": "lead-box" });
    if (!standalone) box.appendChild(el("p", { "class": "lead-title" }, t.title));
    var form = el("form", { "class": "lead-form", novalidate: "novalidate" });
    form.innerHTML =
      '<label class="lead-sr" for="lf-name">' + t.name + "</label>" +
      '<input id="lf-name" name="name" type="text" autocomplete="name" maxlength="80" placeholder="' + t.name + '">' +
      '<label class="lead-sr" for="lf-phone">' + t.phone + "</label>" +
      '<input id="lf-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="+998 __ ___ __ __" required>' +
      '<label class="lead-sr" for="lf-msg">' + t.message + "</label>" +
      '<textarea id="lf-msg" name="message" rows="3" maxlength="300" placeholder="' + t.message + '"></textarea>' +
      '<input class="lead-hp" type="text" name="company_site" tabindex="-1" autocomplete="off" aria-hidden="true">' +
      '<button class="btn-primary lead-btn" type="submit">' + t.send + "</button>";
    box.appendChild(form);
    box.appendChild(el("p", { "class": "lead-note" }, t.note));
    var status = el("p", { "class": "lead-status", role: "status", "aria-live": "polite" });
    box.appendChild(status);

    function setStatus(text, cls) {
      status.className = "lead-status" + (cls ? " " + cls : "");
      status.textContent = text;
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = form.elements;
      var phone = (f.phone.value || "").trim();
      var digits = phone.replace(/\D/g, "");
      if (digits.length < 9 || digits.length > 15) {
        setStatus(t.bad, "err");
        f.phone.focus();
        return;
      }
      var btn = form.querySelector(".lead-btn");
      btn.disabled = true;
      btn.textContent = t.sending;
      setStatus("", "");

      var payload = {
        name: (f.name.value || "").trim(),
        phone: phone,
        message: (f.message.value || "").trim(),
        company_site: f.company_site.value || "",
        elapsed: Date.now() - started,
        page: location.pathname,
        lang: lang,
        attrib: attrib,
        ref: entryRef
      };

      function fail() {
        btn.disabled = false;
        btn.textContent = t.send;
        setStatus(t.err, "err");
      }

      fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })
        .then(function (r) {
          return r.json().catch(function () { return {}; }).then(function (j) { return r.ok && j && j.ok; });
        })
        .then(function (ok) {
          if (!ok) { fail(); return; }
          form.style.display = "none";
          setStatus(t.ok, "ok");
          try {
            if (window.gtag) {
              window.gtag("event", "generate_lead", { method: "form", page_path: location.pathname });
              window.gtag("event", "conversion", { send_to: CONVERSION });
            }
          } catch (e3) {}
        })
        .catch(fail);
    });

    return box;
  }

  function mount() {
    if (document.querySelector(".lead-box")) return;
    var st = el("style");
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);

    var band = document.querySelector(".cta-band .wrap");
    if (band) {
      band.appendChild(buildForm());
      return;
    }
    var footer = document.querySelector("footer.site");
    if (!footer) return;
    var sec = el("section", { "class": "cta-band" });
    var wrap = el("div", { "class": "wrap" });
    wrap.appendChild(el("h2", { "class": "serif" }, t.standaloneTitle));
    wrap.appendChild(el("p", null, t.standaloneText));
    wrap.appendChild(buildForm(true));
    sec.appendChild(wrap);
    footer.parentNode.insertBefore(sec, footer);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
