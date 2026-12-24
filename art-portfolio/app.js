(function () {
  "use strict";

  // 命名规则：<作品名称>-YYYY-MM-DD.jpg|jpeg|png|webp|gif
  // 不符合规则的文件名 -> 默认名称「未命名作品 NN」，日期留空
  var NAME_PATTERN = /^(.+)-(\d{4}-\d{2}-\d{2})\.(jpe?g|png|webp|gif)$/i;
  var DEFAULT_CATEGORY = "未分类";
  var raw = window.ARTWORKS || [];

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function basename(src) {
    return String(src).split("/").pop();
  }

  function parseFilename(src, index) {
    var match = NAME_PATTERN.exec(basename(src));
    if (match) {
      return { title: match[1].trim(), date: match[2] };
    }
    return {
      title: "未命名作品 " + String(index + 1).padStart(2, "0"),
      date: ""
    };
  }

  var works = raw.map(function (item, index) {
    var parsed = parseFilename(item.src, index);
    return {
      src: item.src,
      title: item.title || parsed.title,
      date: item.date || parsed.date,
      category: item.category || DEFAULT_CATEGORY,
      note: item.note || "",
      width: item.width || 0,
      height: item.height || 0,
      originalName: basename(item.src)
    };
  });

  var categories = ["全部"];
  works.forEach(function (w) {
    if (categories.indexOf(w.category) === -1) categories.push(w.category);
  });

  var activeCategory = "全部";
  var visibleWorks = [];
  var currentIndex = -1;

  var grid = document.getElementById("galleryGrid");
  var filtersEl = document.getElementById("filters");
  var emptyState = document.getElementById("emptyState");
  var heroStats = document.getElementById("heroStats");
  var timelineEl = document.getElementById("timeline");

  var lightbox = document.getElementById("lightbox");
  var lbImage = document.getElementById("lbImage");
  var lbTitle = document.getElementById("lbTitle");
  var lbMeta = document.getElementById("lbMeta");
  var lbCounter = document.getElementById("lbCounter");

  function formatDate(date) {
    return date ? date.replace(/-/g, ".") : "未标注日期";
  }

  function renderStats() {
    var dated = works.filter(function (w) { return w.date; })
      .map(function (w) { return w.date; }).sort().reverse();
    var latest = dated.length ? formatDate(dated[0]) : "—";
    var items = [
      { label: "WORKS", value: works.length + " 幅" },
      { label: "CATEGORIES", value: (categories.length - 1) + " 类" },
      { label: "LATEST", value: latest }
    ];
    heroStats.innerHTML = items.map(function (it) {
      return '<div class="stat"><span class="stat-label">' + it.label +
        '</span><span class="stat-value">' + escapeHtml(it.value) + "</span></div>";
    }).join("");
  }

  function renderFilters() {
    filtersEl.innerHTML = categories.map(function (cat) {
      var count = cat === "全部"
        ? works.length
        : works.filter(function (w) { return w.category === cat; }).length;
      return '<button type="button" class="filter-btn' +
        (cat === activeCategory ? " active" : "") +
        '" data-category="' + escapeHtml(cat) + '" aria-pressed="' +
        (cat === activeCategory ? "true" : "false") + '">' +
        escapeHtml(cat) + '<span class="filter-count">' + count + "</span></button>";
    }).join("");
  }

  function renderGallery() {
    visibleWorks = works.filter(function (w) {
      return activeCategory === "全部" || w.category === activeCategory;
    });

    emptyState.hidden = visibleWorks.length > 0;

    grid.innerHTML = visibleWorks.map(function (w, i) {
      var ratio = w.width && w.height ? (w.width + " / " + w.height) : "4 / 3";
      var meta = [formatDate(w.date), w.originalName].filter(Boolean).join(" · ");
      return '<button type="button" class="art-card" data-index="' + i + '" ' +
        'aria-label="查看大图：' + escapeHtml(w.title) + '">' +
        '<span class="art-media" style="aspect-ratio:' + ratio + '">' +
        '<img src="' + escapeHtml(w.src) + '" alt="' + escapeHtml(w.title) + '" loading="' +
        (i < 2 ? "eager" : "lazy") + '">' +
        '<span class="art-index">' + String(i + 1).padStart(2, "0") + "</span>" +
        '<span class="art-zoom" aria-hidden="true">⤢</span>' +
        "</span>" +
        '<span class="art-info">' +
        '<span><span class="art-title">' + escapeHtml(w.title) + "</span>" +
        '<span class="art-meta">' + escapeHtml(meta) + "</span></span>" +
        '<span class="art-category">' + escapeHtml(w.category) + "</span>" +
        "</span></button>";
    }).join("");

    // 若配置里未填尺寸，加载后按真实比例自适应，避免裁切
    Array.prototype.forEach.call(grid.querySelectorAll(".art-media"), function (media) {
      var img = media.querySelector("img");
      if (img && !img.complete) {
        img.addEventListener("load", function () {
          if (img.naturalWidth && img.naturalHeight) {
            media.style.aspectRatio = img.naturalWidth + " / " + img.naturalHeight;
          }
        }, { once: true });
      } else if (img && img.naturalWidth && img.naturalHeight) {
        media.style.aspectRatio = img.naturalWidth + " / " + img.naturalHeight;
      }
    });
  }

  function renderTimeline() {
    var ordered = works.slice().sort(function (a, b) {
      if (a.date && b.date) return b.date.localeCompare(a.date);
      if (a.date) return -1;
      if (b.date) return 1;
      return 0;
    });

    timelineEl.innerHTML = ordered.map(function (w) {
      return '<li class="timeline-item">' +
        '<div class="timeline-date">' + escapeHtml(formatDate(w.date)) + "</div>" +
        '<div class="timeline-title">' + escapeHtml(w.title) + "</div>" +
        (w.note ? '<div class="timeline-note">' + escapeHtml(w.note) + "</div>" : "") +
        "</li>";
    }).join("");
  }

  function showLightbox(index) {
    if (!visibleWorks.length) return;
    currentIndex = (index + visibleWorks.length) % visibleWorks.length;
    var w = visibleWorks[currentIndex];
    lbImage.src = w.src;
    lbImage.alt = w.title;
    lbTitle.textContent = w.title;
    lbMeta.textContent = formatDate(w.date) + " · " + w.category + " · " + w.originalName;
    lbCounter.textContent = (currentIndex + 1) + " / " + visibleWorks.length;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lbClose").focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
    currentIndex = -1;
  }

  filtersEl.addEventListener("click", function (e) {
    var btn = e.target.closest(".filter-btn");
    if (!btn) return;
    activeCategory = btn.getAttribute("data-category");
    renderFilters();
    renderGallery();
  });

  grid.addEventListener("click", function (e) {
    var card = e.target.closest(".art-card");
    if (!card) return;
    showLightbox(Number(card.getAttribute("data-index")));
  });

  document.getElementById("lbClose").addEventListener("click", closeLightbox);
  document.getElementById("lbPrev").addEventListener("click", function () {
    showLightbox(currentIndex - 1);
  });
  document.getElementById("lbNext").addEventListener("click", function () {
    showLightbox(currentIndex + 1);
  });

  lightbox.addEventListener("click", function (e) {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft") showLightbox(currentIndex - 1);
    else if (e.key === "ArrowRight") showLightbox(currentIndex + 1);
  });

  var touchStartX = null;
  lightbox.addEventListener("touchstart", function (e) {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });
  lightbox.addEventListener("touchend", function (e) {
    if (touchStartX === null) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) showLightbox(currentIndex + (dx < 0 ? 1 : -1));
    touchStartX = null;
  }, { passive: true });

  document.getElementById("year").textContent = String(new Date().getFullYear());

  renderStats();
  renderFilters();
  renderGallery();
  renderTimeline();
})();
