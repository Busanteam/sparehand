(function () {
  var cfg = window.RITUAL_CONFIG || {};

  function qs(sel, root) {
    return (root || document).querySelector(sel);
  }

  function qsa(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function setText(el, text) {
    if (el && text != null) el.textContent = text;
  }

  function initTopbar() {
    var bar = qs("#ritual-topbar");
    if (!bar) return;
    if (!cfg.topbarText) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    setText(bar, cfg.topbarText);
  }

  function initHeaderStick() {
    var header = qs(".ritual-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initHero() {
    var hero = qs(".ritual-hero");
    if (!hero || !cfg.hero) return;
    setText(qs(".ritual-hero__brand", hero), cfg.hero.brand || cfg.brandName);
    setText(qs(".ritual-hero__lead", hero), cfg.hero.lead);
    var cta = qs(".ritual-hero__cta", hero);
    if (cta) {
      setText(cta, cfg.hero.ctaLabel || "Shop");
      if (cfg.hero.ctaHref) cta.setAttribute("href", cfg.hero.ctaHref);
    }

    var slides = cfg.hero.slides || [];
    var media = qs(".ritual-hero__media", hero);
    if (!media || !slides.length) return;

    media.innerHTML = "";
    slides.forEach(function (src, i) {
      var img = document.createElement("img");
      img.src = src;
      img.alt = "";
      img.className = "ritual-hero__slide" + (i === 0 ? " is-active" : "");
      media.appendChild(img);
    });

    if (slides.length < 2) return;
    var idx = 0;
    setInterval(function () {
      var nodes = qsa(".ritual-hero__slide", media);
      if (!nodes.length) return;
      nodes[idx].classList.remove("is-active");
      idx = (idx + 1) % nodes.length;
      nodes[idx].classList.add("is-active");
    }, 5200);
  }

  function initConcerns() {
    var root = qs("#ritual-concerns");
    if (!root || !cfg.concerns) return;
    root.innerHTML = "";
    cfg.concerns.forEach(function (item) {
      var a = document.createElement("a");
      a.className = "ritual-chip";
      a.href = item.href || "#";
      a.textContent = item.label;
      root.appendChild(a);
    });
  }

  function initSteps() {
    var root = qs("#ritual-steps-grid");
    if (!root || !cfg.ritualSteps) return;
    root.innerHTML = "";
    cfg.ritualSteps.forEach(function (step) {
      var a = document.createElement("a");
      a.className = "ritual-step";
      a.href = step.href || "#";
      a.innerHTML =
        '<div class="ritual-step__num">' +
        (step.num || "") +
        "</div><h3>" +
        (step.title || "") +
        "</h3><p>" +
        (step.desc || "") +
        "</p>";
      root.appendChild(a);
    });
  }

  function initStory() {
    if (!cfg.story) return;
    setText(qs("#ritual-story-title"), cfg.story.title);
    setText(qs("#ritual-story-body"), cfg.story.body);
    var link = qs("#ritual-story-link");
    if (link && cfg.story.href) link.setAttribute("href", cfg.story.href);
    var img = qs("#ritual-story-image");
    if (img && cfg.story.image) img.setAttribute("src", cfg.story.image);
  }

  function initTabs() {
    qsa("[data-ritual-tabs]").forEach(function (wrap) {
      var tabs = qsa(".ritual-tab", wrap);
      var panels = qsa(".ritual-panel", wrap.parentElement || document);
      tabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          var id = tab.getAttribute("data-tab");
          tabs.forEach(function (t) {
            t.classList.toggle("is-active", t === tab);
          });
          panels.forEach(function (p) {
            var show = p.id === id;
            if (show) p.removeAttribute("hidden");
            else p.setAttribute("hidden", "");
          });
        });
      });
    });
  }

  function initReveal() {
    var nodes = qsa(".ritual-step");
    if (!nodes.length || !("IntersectionObserver" in window)) {
      nodes.forEach(function (n) {
        n.classList.add("is-in");
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    nodes.forEach(function (n) {
      io.observe(n);
    });
  }

  function initDetailCommonImages() {
    var top = qs("#ritual-detail-common-top");
    var bottom = qs("#ritual-detail-common-bottom");
    var images = cfg.detailCommonImages || {};
    if (top) {
      if (images.top) {
        top.innerHTML = '<img src="' + images.top + '" alt="">';
        top.hidden = false;
      } else top.hidden = true;
    }
    if (bottom) {
      if (images.bottom) {
        bottom.innerHTML = '<img src="' + images.bottom + '" alt="">';
        bottom.hidden = false;
      } else bottom.hidden = true;
    }
  }

  function initConsult() {
    var btn = qs("#ritual-consult");
    if (!btn) return;
    if (!cfg.consult || !cfg.consult.href) {
      btn.hidden = true;
      return;
    }
    btn.hidden = false;
    setText(btn, cfg.consult.label || "상담");
    btn.setAttribute("href", cfg.consult.href);
  }

  function initMobileNav() {
    var btn = qs(".ritual-menu-btn");
    var nav = qs(".ritual-nav");
    if (!btn || !nav) return;
    btn.addEventListener("click", function () {
      var open = nav.style.display === "flex";
      nav.style.display = open ? "none" : "flex";
      nav.style.flexDirection = "column";
      nav.style.position = "absolute";
      nav.style.top = "100%";
      nav.style.left = "0";
      nav.style.right = "0";
      nav.style.background = "var(--bg)";
      nav.style.padding = "16px";
      nav.style.borderBottom = "1px solid var(--line)";
      nav.style.zIndex = "40";
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initTopbar();
    initHeaderStick();
    initHero();
    initConcerns();
    initSteps();
    initStory();
    initTabs();
    initReveal();
    initDetailCommonImages();
    initConsult();
    initMobileNav();
  });
})();
