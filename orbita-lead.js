/* Orbita Group — форма заявки на сайте.
 * Заявка уходит на /api/lead на нашем же сервере (сервис orbita-lead), а он пересылает её в Telegram-бот.
 * ВАЖНО: токен бота здесь НЕ хранится (иначе его мог бы скопировать любой посетитель):
 * он лежит только на сервере, в /etc/orbita-lead.env.
 * Если ENDPOINT пустой, форма на сайте не показывается.
 * Форма стоит внизу страницы и открывается окном с любой кнопки data-lead. На компьютере так же
 * открываются ссылки «Позвонить»: набрать номер с ПК нельзя, поэтому показываем номер и форму.
 */
(function () {
  "use strict";

  var ENDPOINT = "https://orbitagroup.uz/api/lead";
  // Конверсия Google Ads «Website lead»: только за отправленную заявку.
  var CONVERSION = "AW-18395049728/wOLXCJLVu-0cEIDeuMNE";
  var PHONE = "+998 87 941 91 38";
  var TEL = "tel:+998879419138";
  var TG = "https://t.me/orbitagroupuz";

  if (!ENDPOINT || ENDPOINT.indexOf("https://") !== 0) return;
  if (window.__orbitaLead) return;
  window.__orbitaLead = true;

  var lang = (document.documentElement.lang || "ru").slice(0, 2).toLowerCase();
  if (lang !== "uz" && lang !== "en") lang = "ru";
  var CONTACT = (lang === "ru" ? "" : "/" + lang) + "/contact.html";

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
      note: "Нажимая кнопку, вы соглашаетесь на обработку контактных данных для связи с вами.",
      modalTitle: "Оставьте номер — перезвоним",
      modalText: "Первая консультация бесплатно. Или позвоните сами: {phone} (Пн–Пт 9:00–18:00), напишите в {tg}.",
      close: "Закрыть",
      heroLink: "Или оставьте номер — перезвоним",
      inlineTitle: "Нужна помощь с этим?",
      inlineText: "Разберём вашу ситуацию. Первая консультация бесплатно.",
      inlineBtn: "Оставить заявку",
      tariff: "Интересует тариф: "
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
      note: "Tugmani bosish orqali siz bog'lanish uchun kontakt ma'lumotlaringizni qayta ishlashga rozilik bildirasiz.",
      modalTitle: "Raqamingizni qoldiring — qo'ng'iroq qilamiz",
      modalText: "Birinchi konsultatsiya bepul. Yoki o'zingiz qo'ng'iroq qiling: {phone} (Du–Ju 9:00–18:00), {tg}ga yozing.",
      close: "Yopish",
      heroLink: "Yoki raqamingizni qoldiring — qo'ng'iroq qilamiz",
      inlineTitle: "Bu masalada yordam kerakmi?",
      inlineText: "Vaziyatingizni ko'rib chiqamiz. Birinchi konsultatsiya bepul.",
      inlineBtn: "Ariza qoldirish",
      tariff: "Qiziqtirgan tarif: "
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
      note: "By clicking the button you agree to the processing of your contact details so that we can reach you.",
      modalTitle: "Leave your number — we'll call you back",
      modalText: "The first consultation is free. Or call us: {phone} (Mon–Fri 9:00–18:00), or message us on {tg}.",
      close: "Close",
      heroLink: "Or leave your number — we'll call you back",
      inlineTitle: "Need help with this?",
      inlineText: "We'll look at your case. The first consultation is free.",
      inlineBtn: "Request a call back",
      tariff: "Interested in plan: "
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
    "@media(max-width:600px){.lead-form{grid-template-columns:1fr}.lead-form .lead-btn{width:100%;min-width:0}}" +
    // окно с формой
    ".lead-modal{position:fixed;inset:0;z-index:3000;display:none;align-items:center;justify-content:center;padding:16px;background:rgba(10,14,20,.66)}" +
    ".lead-modal.open{display:flex}" +
    ".lead-dialog{position:relative;box-sizing:border-box;width:100%;max-width:500px;max-height:calc(100vh - 32px);overflow:auto;padding:28px 24px 22px;background:#141A24;color:#fff;border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.45);text-align:left}" +
    ".lead-dialog h2{margin:0 36px 8px 0;font-size:22px;line-height:1.3;color:#fff}" +
    ".lead-dialog .lead-call{margin:0 0 18px;font-size:14px;line-height:1.6;color:#C9CFDA}" +
    ".lead-dialog .lead-call a{color:#7BE0B0;font-weight:700;white-space:nowrap}" +
    ".lead-dialog .lead-form{grid-template-columns:1fr}" +
    ".lead-dialog .lead-form .lead-btn{width:100%;min-width:0}" +
    ".lead-dialog .lead-note{margin:12px 0 0;font-size:12px;line-height:1.5;color:#8E97A3}" +
    ".lead-dialog .lead-status{min-height:20px;margin:10px 0 0;font-size:15px;line-height:1.5}" +
    ".lead-close{position:absolute;top:12px;right:12px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.1);color:#fff;font-size:22px;line-height:1;cursor:pointer}" +
    // ссылка под кнопками в шапке страницы (на телефоне) и приглашение внутри статьи
    ".lead-link{display:none;flex-basis:100%;margin-top:2px;font-size:14px;color:inherit;text-decoration:underline;text-underline-offset:3px}" +
    "@media(hover:none){.lead-link{display:block}}" +
    ".lead-inline{margin:28px 0;padding:20px 22px;border:1px solid rgba(43,175,125,.3);border-left:4px solid #1F8F67;border-radius:14px;background:rgba(43,175,125,.07)}" +
    ".lead-inline strong{display:block;font-size:17px}" +
    ".lead-inline p{margin:6px 0 14px}" +
    ".lead-inline a.btn-primary{display:inline-block;color:#fff;text-decoration:none}";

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
  var seq = 0;

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }

  function track(name, params) {
    try { if (window.gtag) window.gtag("event", name, params); } catch (e) {}
  }

  function buildForm(standalone, place) {
    var id = ++seq;
    var box = el("div", { "class": "lead-box" });
    if (!standalone) box.appendChild(el("p", { "class": "lead-title" }, t.title));
    var form = el("form", { "class": "lead-form", novalidate: "novalidate" });
    form.innerHTML =
      '<label class="lead-sr" for="lf-name-' + id + '">' + t.name + "</label>" +
      '<input id="lf-name-' + id + '" name="name" type="text" autocomplete="name" maxlength="80" placeholder="' + t.name + '">' +
      '<label class="lead-sr" for="lf-phone-' + id + '">' + t.phone + "</label>" +
      '<input id="lf-phone-' + id + '" name="phone" type="tel" inputmode="tel" autocomplete="tel" maxlength="30" placeholder="+998 __ ___ __ __" required>' +
      '<label class="lead-sr" for="lf-msg-' + id + '">' + t.message + "</label>" +
      '<textarea id="lf-msg-' + id + '" name="message" rows="3" maxlength="300" placeholder="' + t.message + '"></textarea>' +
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
          track("generate_lead", { method: "form", form_place: place || "page", page_path: location.pathname });
          track("conversion", { send_to: CONVERSION });
        })
        .catch(fail);
    });

    return box;
  }

  // На компьютере «позвонить» по ссылке tel: нельзя — вместо этого показываем номер и форму.
  var desktop = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  var modal = null;
  var lastFocus = null;
  var autoNote = "";

  function closeLead() {
    if (!modal || !modal.classList.contains("open")) return;
    modal.classList.remove("open");
    document.documentElement.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function openLead(note, from) {
    lastFocus = from || null;
    if (!modal) {
      modal = el("div", { "class": "lead-modal" });
      var dialog = el("div", { "class": "lead-dialog", role: "dialog", "aria-modal": "true", "aria-label": t.modalTitle });
      var close = el("button", { type: "button", "class": "lead-close", "aria-label": t.close }, "&times;");
      dialog.appendChild(close);
      dialog.appendChild(el("h2", { "class": "serif" }, t.modalTitle));
      dialog.appendChild(el("p", { "class": "lead-call" }, t.modalText
        .replace("{phone}", '<a href="' + TEL + '">' + PHONE + "</a>")
        .replace("{tg}", '<a href="' + TG + '" target="_blank" rel="noopener">Telegram</a>')));
      dialog.appendChild(buildForm(true, "window"));
      modal.appendChild(dialog);
      document.body.appendChild(modal);
      close.addEventListener("click", closeLead);
      modal.addEventListener("click", function (e) { if (e.target === modal) closeLead(); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLead(); });
    }
    var message = modal.querySelector("textarea[name=message]");
    // подставляем выбранный тариф, не затирая то, что человек написал сам
    if (message && (!message.value || message.value === autoNote)) message.value = note || "";
    autoNote = note || "";
    modal.classList.add("open");
    document.documentElement.style.overflow = "hidden";
    var phone = modal.querySelector("input[name=phone]");
    if (phone && desktop && phone.offsetParent) phone.focus(); // на телефоне клавиатуру сразу не открываем
    track("lead_form_open", { page_path: location.pathname });
  }

  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("[data-lead], a[href^='tel:']") : null;
    if (!a || a.closest(".lead-modal")) return;
    var isTel = (a.getAttribute("href") || "").indexOf("tel:") === 0;
    if (!a.hasAttribute("data-lead") && !(isTel && desktop)) return;
    e.preventDefault();
    if (isTel && desktop) e.stopPropagation(); // на ПК это не звонок — не считаем его звонком в GA4
    var card = a.closest(".price-card");
    var plan = card && card.querySelector(".price-name");
    openLead(plan ? t.tariff + plan.textContent.trim() : "", a);
  }, true);

  function mountBottomForm() {
    if (document.querySelector(".cta-band .lead-box")) return;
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

  function mountExtras() {
    // на телефоне под кнопками в начале страницы — «оставьте номер»
    var row = document.querySelector(".page-hero .btn-row");
    if (row && row.querySelector("a[href^='tel:']")) {
      row.appendChild(el("a", { "class": "lead-link", href: CONTACT, "data-lead": "" }, t.heroLink));
    }
    // в статьях блога — приглашение перед вторым разделом
    var heads = document.querySelectorAll("article.article-body h2");
    if (heads.length > 1) {
      var box = el("aside", { "class": "lead-inline" });
      box.appendChild(el("strong", null, t.inlineTitle));
      box.appendChild(el("p", null, t.inlineText));
      box.appendChild(el("a", { "class": "btn-primary", href: CONTACT, "data-lead": "" }, t.inlineBtn));
      heads[1].parentNode.insertBefore(box, heads[1]);
    }
  }

  function mount() {
    var st = el("style");
    st.appendChild(document.createTextNode(CSS));
    document.head.appendChild(st);
    mountBottomForm();
    mountExtras();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
