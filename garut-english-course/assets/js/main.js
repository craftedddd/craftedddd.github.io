(function () {
  "use strict";

  var WA_NUMBER = "6285942080131";

  /* ---------- Header shadow on scroll ---------- */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var menu = document.querySelector(".mobile-menu");
  var openBtn = document.querySelector(".menu-toggle");
  var closeBtn = document.querySelector(".menu-close");
  function setMenu(open) {
    if (!menu) return;
    menu.classList.toggle("open", open);
    menu.setAttribute("aria-hidden", open ? "false" : "true");
    if (openBtn) openBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
    if (open && closeBtn) closeBtn.focus();
  }
  if (openBtn) openBtn.addEventListener("click", function () { setMenu(true); });
  if (closeBtn) closeBtn.addEventListener("click", function () { setMenu(false); });
  if (menu) {
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && menu && menu.classList.contains("open")) setMenu(false);
  });

  /* ---------- FAQ: one open at a time ---------- */
  var faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      faqItems.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  /* ---------- Gallery carousel ---------- */
  var viewport = document.querySelector(".carousel-viewport");
  if (viewport) {
    var step = function () {
      var img = viewport.querySelector("img");
      return img ? img.getBoundingClientRect().width + 16 : 300;
    };
    var prev = document.querySelector("[data-gallery-prev]");
    var next = document.querySelector("[data-gallery-next]");
    if (prev) prev.addEventListener("click", function () { viewport.scrollBy({ left: -step() * 2, behavior: "smooth" }); });
    if (next) next.addEventListener("click", function () { viewport.scrollBy({ left: step() * 2, behavior: "smooth" }); });
  }

  /* ---------- Testimonial slider ---------- */
  var testimonials = [
    {
      quote: "“Saya merasa di Garut English Course, benar-benar dibimbing untuk bisa ngomong bahasa inggris dengan lancar.”",
      body: "“Awalnya saya cukup gugup untuk berkomunikasi dengan client dari luar negeri. Tapi dengan bimbingan tutor disini, saya jadi lebih percaya diri dengan kemampuan speaking saya. Sekarang saya bekerja di startup dari Francis dan Dubai, i say thank u so much for all tutors and Garut English Course.”",
      name: "Farhan Insan",
      role: "UI/UX Designer, French",
      avatar: "assets/img/testimonial-avatar@3x.png"
    }
  ];
  var testiCard = document.querySelector(".testi-card");
  if (testiCard) {
    var tIndex = 0;
    var renderTesti = function () {
      var t = testimonials[tIndex];
      testiCard.querySelector(".testi-quote").textContent = t.quote;
      testiCard.querySelector(".testi-body").textContent = t.body;
      testiCard.querySelector(".testi-person strong").textContent = t.name;
      testiCard.querySelector(".testi-person span").textContent = t.role;
      testiCard.querySelector(".testi-person img").src = t.avatar;
    };
    document.querySelectorAll("[data-testi]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        if (testimonials.length < 2) return;
        var dir = btn.getAttribute("data-testi") === "next" ? 1 : -1;
        tIndex = (tIndex + dir + testimonials.length) % testimonials.length;
        renderTesti();
      });
    });
  }

  /* ---------- Contact form -> WhatsApp ---------- */
  document.querySelectorAll("[data-wa-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = [
        "Halo Garut English Course, saya ingin konsultasi.",
        "Nama: " + (data.get("name") || "-"),
        "Usia: " + (data.get("age") || "-"),
        "Status: " + (data.get("status") || "-"),
        "Level bahasa Inggris: " + (data.get("level") || "-")
      ];
      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      window.open(url, "_blank", "noopener");
    });
  });

  /* ---------- Blog data ---------- */
  var CATEGORIES = {
    speaking: { chip: "Speaking", label: "Speaking & Conversation", icon: "topic-speaking.svg" },
    grammar: { chip: "Grammar", label: "Grammar Praktis", side: "Grammar", icon: "topic-grammar.svg" },
    vocab: { chip: "Vocabulary", label: "Vocabulary Sehari-hari", side: "Vocabulary", icon: "topic-vocab.svg" },
    tips: { chip: "Tips Belajar", label: "Tips Belajar", icon: "topic-tips.svg" },
    kerja: { chip: "Persiapan Kerja", label: "Persiapan Kerja", icon: "topic-kerja.svg" },
    cerita: { chip: "Cerita & Pengalaman", label: "Cerita & Pengalaman", icon: "topic-cerita.svg" }
  };
  var ARTICLES = [
    { slug: "kenapa-takut-speaking", cat: "speaking", img: "speaking-takut.jpg", title: "Kenapa Kamu Masih Takut Speaking? Ini Penyebab Utamanya", excerpt: "Banyak yang sebenarnya sudah punya basic, tapi tetap ragu untuk ngomong. Masalahnya bukan di kemampuan, tapi di kebiasaan dan mindset saat belajar." },
    { slug: "kalimat-dunia-kerja", cat: "kerja", img: "kerja-kalimat.jpg", title: "Kalimat Bahasa Inggris yang Sering Dipakai di Dunia Kerja", excerpt: "Beberapa kalimat ini sering muncul di lingkungan kerja dan penting untuk kamu kuasai." },
    { slug: "belajar-nggak-ngaruh", cat: "tips", img: "tips-ngaruh.jpg", title: "Kenapa Belajar Bahasa Inggris Kamu Nggak Ngaruh?", excerpt: "Sudah belajar lama tapi belum terasa hasilnya? Bisa jadi ada kesalahan dalam cara kamu belajar." },
    { slug: "grammar-sering-salah", cat: "grammar", img: "grammar-salah.jpg", title: "Grammar Sering Salah Tapi Jarang Disadari", excerpt: "Beberapa kesalahan grammar ini sering banget terjadi, bahkan oleh yang sudah cukup lama belajar bahasa Inggris." },
    { slug: "ngomong-lebih-natural", cat: "speaking", img: "speaking-natural.jpg", title: "5 Cara Biar Ngomong Inggris Nggak Kaku dan Lebih Natural", excerpt: "Kalau kamu sering merasa seperti “menghafal” saat speaking, mungkin cara belajarmu kurang tepat. Coba ubah pendekatannya dengan cara ini." },
    { slug: "interview-bahasa-inggris", cat: "kerja", img: "kerja-interview.jpg", title: "Interview Pakai Bahasa Inggris? Ini yang Harus Kamu Siapin", excerpt: "Banyak yang gagal bukan karena nggak bisa, tapi karena kurang persiapan di bagian ini." },
    { slug: "kosakata-sehari-hari", cat: "vocab", img: "vocab-sehari.jpg", title: "Kosakata yang Sering Dipakai Saat Ngobrol Sehari-hari", excerpt: "Belajar vocabulary nggak harus ribet. Mulai dari kata-kata yang sering dipakai dalam percakapan harian." },
    { slug: "grammar-tanpa-hafal-rumus", cat: "grammar", img: "grammar-rumus.jpg", title: "Belajar Grammar Tanpa Harus Hafal Rumus", excerpt: "Kalau kamu capek dengan teori, ada cara belajar grammar yang lebih ringan dan langsung bisa dipakai dalam percakapan." },
    { slug: "latihan-speaking-di-rumah", cat: "speaking", img: "speaking-rumah.jpg", title: "Latihan Speaking Sendiri di Rumah, Emang Bisa?", excerpt: "Nggak selalu butuh partner buat mulai. Ada beberapa cara sederhana yang bisa kamu lakukan sendiri untuk melatih kelancaran berbicara." },
    { slug: "sedikit-tapi-konsisten", cat: "tips", img: "tips-konsisten.jpg", title: "Belajar Sedikit Tapi Konsisten vs Sekali Banyak", excerpt: "Mana yang lebih efektif? Jawabannya bukan soal waktu, tapi bagaimana kamu membangun kebiasaan." },
    { slug: "cara-nambah-vocabulary", cat: "vocab", img: "vocab-variatif.jpg", title: "Biar Nggak Itu-Itu Aja, Ini Cara Nambah Vocabulary", excerpt: "Kalau kamu sering stuck dengan kata yang sama, berarti kamu butuh cara belajar yang lebih variatif." },
    { slug: "tenses-paling-sering", cat: "grammar", img: "grammar-tenses.jpg", title: "Tenses yang Paling Sering Dipakai di Kehidupan Sehari-hari", excerpt: "Nggak semua tenses harus kamu kuasai di awal. Fokus ke yang sering dipakai bisa bikin progresmu jauh lebih cepat." }
  ];
  var FULL_ARTICLE = "grammar-tanpa-hafal-rumus";
  var DATE = "17 April 2026";

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function postUrl(a) { return "blog-detail.html?slug=" + encodeURIComponent(a.slug); }

  /* ---------- Blog list + filter ---------- */
  var grid = document.querySelector("[data-article-grid]");
  if (grid) {
    grid.innerHTML = ARTICLES.map(function (a) {
      return '<article class="article-card reveal" data-cat="' + a.cat + '">' +
        '<a class="article-thumb" href="' + postUrl(a) + '" aria-label="' + esc(a.title) + '">' +
        '<img src="assets/img/blog/' + a.img + '" alt="" loading="lazy" width="400" height="240">' +
        '<span class="chip">' + esc(CATEGORIES[a.cat].chip) + "</span></a>" +
        "<div>" +
        '<div class="article-meta"><span class="logo-dot"><img src="assets/img/logo-avatar.png" alt="" width="24" height="24"></span>' +
        "<b>Garut English Course</b><span>- " + DATE + "</span></div>" +
        '<h3><a href="' + postUrl(a) + '">' + esc(a.title) + "</a></h3>" +
        "<p>" + esc(a.excerpt) + "</p></div></article>";
    }).join("") + '<p class="empty-state" hidden>Belum ada artikel di topik ini. Nantikan tulisan berikutnya ya!</p>';

    var topicBtns = document.querySelectorAll("[data-topic]");
    var empty = grid.querySelector(".empty-state");
    var applyFilter = function (topic) {
      var shown = 0;
      grid.querySelectorAll(".article-card").forEach(function (card) {
        var match = !topic || card.getAttribute("data-cat") === topic;
        card.hidden = !match;
        if (match) shown++;
      });
      empty.hidden = shown > 0;
      topicBtns.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-topic") === topic ? "true" : "false"); });
      var url = new URL(window.location.href);
      if (topic) url.searchParams.set("topic", topic); else url.searchParams.delete("topic");
      history.replaceState(null, "", url);
    };
    topicBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        var t = b.getAttribute("data-topic");
        applyFilter(b.getAttribute("aria-pressed") === "true" ? null : t);
      });
    });
    var initial = new URLSearchParams(window.location.search).get("topic");
    applyFilter(CATEGORIES[initial] ? initial : null);
  }

  /* ---------- Blog detail ---------- */
  var postEl = document.querySelector("[data-post]");
  if (postEl) {
    var slug = new URLSearchParams(window.location.search).get("slug") || FULL_ARTICLE;
    var article = ARTICLES.filter(function (a) { return a.slug === slug; })[0] || ARTICLES.filter(function (a) { return a.slug === FULL_ARTICLE; })[0];
    document.title = article.title + " | Garut English Course";
    postEl.querySelector("[data-post-chip]").textContent = CATEGORIES[article.cat].chip;
    postEl.querySelector("[data-post-title]").textContent = article.title;
    var cover = postEl.querySelector("[data-post-cover]");
    cover.src = "assets/img/blog/" + article.img;
    if (article.slug !== FULL_ARTICLE) {
      postEl.querySelector("[data-post-body]").innerHTML =
        "<p>" + esc(article.excerpt) + "</p>" +
        '<p class="post-soon">Artikel lengkap sedang disiapkan. Sambil menunggu, baca artikel lain di <a href="blog.html"><u>halaman Blog</u></a>.</p>';
    }

    var cats = document.querySelector("[data-side-cats]");
    if (cats) {
      cats.innerHTML = Object.keys(CATEGORIES).map(function (k) {
        var count = ARTICLES.filter(function (a) { return a.cat === k; }).length;
        var label = CATEGORIES[k].side || CATEGORIES[k].label;
        return '<a href="blog.html?topic=' + k + '"><span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>' + esc(label) + "</span><small>(" + count + ")</small></a>";
      }).join("");
    }
    var pop = document.querySelector("[data-side-pop]");
    if (pop) {
      pop.innerHTML = ["kosakata-sehari-hari", "latihan-speaking-di-rumah"].map(function (s) {
        var a = ARTICLES.filter(function (x) { return x.slug === s; })[0];
        return '<a href="' + postUrl(a) + '"><img src="assets/img/blog/' + a.img + '" alt="" loading="lazy" width="100" height="100"><div><span class="post-chip">' + esc(CATEGORIES[a.cat].chip) + "</span><h4>" + esc(a.title) + "</h4></div></a>";
      }).join("");
    }
  }

  /* ---------- Reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }
})();
