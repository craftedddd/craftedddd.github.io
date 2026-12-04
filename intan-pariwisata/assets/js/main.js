(function () {
  "use strict";

  /* Nomor WhatsApp admin (format internasional tanpa +). */
  var WA_NUMBER = "628517320657";

  /* Link sosial media. */
  var SOCIALS = { instagram: "", tiktok: "", youtube: "" };

  /* ---------- WhatsApp & social links ---------- */
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var text = encodeURIComponent(el.getAttribute("data-wa"));
    el.href = WA_NUMBER ? "https://wa.me/" + WA_NUMBER + "?text=" + text : "https://wa.me/?text=" + text;
  });
  document.querySelectorAll("[data-social]").forEach(function (el) {
    var url = SOCIALS[el.getAttribute("data-social")];
    if (url) el.href = url;
  });

  /* ---------- Header background on scroll ---------- */
  var header = document.querySelector(".site-header");
  var hero = document.querySelector(".hero");
  function onScroll() {
    var limit = hero ? hero.offsetHeight - header.offsetHeight : 8;
    header.classList.toggle("scrolled", window.scrollY > limit);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menu = document.querySelector(".mobile-menu");
  var openBtn = document.querySelector(".menu-toggle");
  var closeBtn = document.querySelector(".menu-close");
  function setMenu(open) {
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) closeBtn.focus(); else openBtn.focus({ preventScroll: true });
  }
  openBtn.addEventListener("click", function () { setMenu(true); });
  closeBtn.addEventListener("click", function () { setMenu(false); });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu.classList.contains("open")) setMenu(false);
  });

  /* ---------- Hero slider ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll(".hero-slide"));
  var current = document.querySelector("[data-slide-current]");
  var total = document.querySelector("[data-slide-total]");
  var dotsWrap = document.querySelector(".hero-dots");
  var index = 0, timer = null;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (total) total.textContent = slides.length;
  var dots = slides.map(function (_, i) {
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role", "tab");
    b.setAttribute("aria-label", "Slide " + (i + 1));
    b.addEventListener("click", function () { go(i); restart(); });
    dotsWrap.appendChild(b);
    return b;
  });
  function go(i) {
    index = (i + slides.length) % slides.length;
    slides.forEach(function (s, n) { s.classList.toggle("is-active", n === index); });
    dots.forEach(function (d, n) { d.setAttribute("aria-selected", n === index ? "true" : "false"); });
    if (current) current.textContent = index + 1;
  }
  function restart() {
    if (reduceMotion) return;
    clearInterval(timer);
    timer = setInterval(function () { go(index + 1); }, 6000);
  }
  document.querySelector("[data-hero-prev]").addEventListener("click", function () { go(index - 1); restart(); });
  document.querySelector("[data-hero-next]").addEventListener("click", function () { go(index + 1); restart(); });
  go(0);
  restart();

  /* ---------- Gallery thumbnails ---------- */
  var mainImg = document.querySelector("[data-gallery-main]");
  var thumbs = document.querySelectorAll(".browser-thumbs button");
  thumbs.forEach(function (btn) {
    btn.addEventListener("click", function () {
      if (btn.classList.contains("is-active")) return;
      thumbs.forEach(function (t) { t.classList.remove("is-active"); t.setAttribute("aria-pressed", "false"); });
      btn.classList.add("is-active");
      btn.setAttribute("aria-pressed", "true");
      mainImg.classList.add("is-swapping");
      setTimeout(function () {
        mainImg.src = btn.getAttribute("data-src");
        mainImg.alt = btn.querySelector("img").alt;
        mainImg.classList.remove("is-swapping");
      }, 180);
    });
  });

  /* ---------- Testimonials ---------- */
  var track = document.querySelector(".testi-track");
  var cards = track ? track.querySelectorAll(".testi-card") : [];
  var tDots = document.querySelector(".testi-dots");
  if (track && cards.length) {
    var step = function () {
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return cards[0].getBoundingClientRect().width + gap;
    };
    var pages = function () {
      var max = track.scrollWidth - track.clientWidth;
      return max <= 4 ? 1 : Math.min(4, Math.ceil(max / step()) + 1);
    };
    var controls = document.querySelector(".testi-controls");
    var renderDots = function () {
      controls.hidden = pages() === 1;
      tDots.innerHTML = "";
      for (var i = 0; i < pages(); i++) tDots.appendChild(document.createElement("span"));
      syncDots();
    };
    var syncDots = function () {
      var max = track.scrollWidth - track.clientWidth;
      var n = tDots.children.length;
      var active = max <= 0 ? 0 : Math.round((track.scrollLeft / max) * (n - 1));
      Array.prototype.forEach.call(tDots.children, function (d, i) { d.classList.toggle("is-active", i === active); });
    };
    document.querySelector("[data-testi-prev]").addEventListener("click", function () { track.scrollBy({ left: -step(), behavior: "smooth" }); });
    document.querySelector("[data-testi-next]").addEventListener("click", function () { track.scrollBy({ left: step(), behavior: "smooth" }); });
    track.addEventListener("scroll", syncDots, { passive: true });
    window.addEventListener("resize", renderDots);
    renderDots();
  }

  /* ---------- FAQ: one open at a time ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });
})();
