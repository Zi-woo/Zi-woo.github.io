(() => {
  /* 1. Header dark/light adaptation over dark hero sections */
  const header = document.querySelector(".site-header");
  const darkTop = document.querySelector("[data-dark-top]");

  if (header && darkTop) {
    const syncHeaderTheme = () => {
      const rect = darkTop.getBoundingClientRect();
      header.classList.toggle("over-dark", rect.bottom > (header.offsetHeight || 68));
    };
    syncHeaderTheme();
    window.addEventListener("scroll", syncHeaderTheme, { passive: true });
    window.addEventListener("resize", syncHeaderTheme);
  }

  /* 2. Active section indicator on homepage */
  const sectionLinks = Array.from(document.querySelectorAll(".site-nav a[data-section]"));
  if (sectionLinks.length > 0) {
    const sections = sectionLinks
      .map((link) => ({
        link,
        el: document.getElementById(link.dataset.section),
      }))
      .filter((item) => item.el);

    const updateActiveNav = () => {
      const marker = window.scrollY + 140;
      let activeId = null;
      for (const item of sections) {
        if (item.el.offsetTop <= marker) {
          activeId = item.el.id;
        }
      }
      for (const item of sections) {
        item.link.classList.toggle("is-active", item.el.id === activeId);
      }
    };

    updateActiveNav();
    window.addEventListener("scroll", updateActiveNav, { passive: true });
  }

  /* 3. Homepage featured preview switchers (scoped per .featured-media) */
  document.querySelectorAll(".featured-media").forEach((media) => {
    const stageImg = media.querySelector(".preview-stage img");
    const previewTabs = Array.from(media.querySelectorAll(".preview-tab[data-src]"));
    if (!stageImg || previewTabs.length === 0) return;

    previewTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const nextSrc = tab.dataset.src;
        const nextAlt = tab.dataset.alt || stageImg.alt;
        if (stageImg.getAttribute("src") !== nextSrc) {
          stageImg.style.opacity = "0.25";
          window.setTimeout(() => {
            stageImg.setAttribute("src", nextSrc);
            stageImg.setAttribute("alt", nextAlt);
            stageImg.style.opacity = "1";
          }, 110);
        }
        previewTabs.forEach((btn) => {
          const selected = btn === tab;
          btn.classList.toggle("is-selected", selected);
          btn.setAttribute("aria-pressed", String(selected));
        });
      });
    });
  });

  /* 4. Masquerader 3D Double-Sided Card Flip */
  const flipCard = document.getElementById("double-sided-card");
  const flipBtn = document.getElementById("flip-card-btn");
  const flipStateBadge = document.getElementById("flip-state-badge");
  const flipCountEl = document.getElementById("flip-count");
  const stepFront = document.getElementById("flip-step-front");
  const stepMid = document.getElementById("flip-step-mid");
  const stepBack = document.getElementById("flip-step-back");

  if (flipCard) {
    let isFlipped = false;
    let useCount = 0;

    const renderFlipState = () => {
      flipCard.classList.toggle("is-flipped", isFlipped);
      flipCard.setAttribute("aria-pressed", String(isFlipped));

      if (flipStateBadge) {
        flipStateBadge.textContent = isFlipped
          ? "현재 면: 뒷면 스킬 · 방어도 9"
          : "현재 면: 앞면 공격 · 피해 10";
        flipStateBadge.classList.toggle("is-back", isFlipped);
      }

      if (flipCountEl) {
        flipCountEl.textContent =
          useCount === 0 ? "카드를 눌러 사용해 보세요" : `카드 사용 ${useCount}회`;
      }

      if (flipBtn) {
        flipBtn.textContent = isFlipped
          ? "뒷면 사용해 앞면으로 뒤집기 ↻"
          : "앞면 사용해 뒷면으로 뒤집기 ↻";
      }

      if (stepFront && stepMid && stepBack) {
        stepFront.classList.toggle("is-current-front", !isFlipped);
        stepBack.classList.toggle("is-current-back", isFlipped);
        stepMid.querySelector("span").textContent = isFlipped
          ? "사용 후 앞면으로 뒤집힘"
          : "사용 후 뒷면으로 뒤집힘";
      }
    };

    const triggerFlip = () => {
      isFlipped = !isFlipped;
      useCount += 1;
      flipCard.classList.remove("is-flipping");
      void flipCard.offsetWidth;
      flipCard.classList.add("is-flipping");
      renderFlipState();
      window.setTimeout(() => flipCard.classList.remove("is-flipping"), 720);
    };

    flipCard.addEventListener("click", triggerFlip);
    if (flipBtn) {
      flipBtn.addEventListener("click", triggerFlip);
    }
    renderFlipState();
  }

  /* 5. In-page Lightbox for excerpt slides */
  const slideTriggers = Array.from(document.querySelectorAll("[data-lightbox-src]"));
  if (slideTriggers.length > 0) {
    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.hidden = true;
    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute("aria-label", "기획서 발췌 크게 보기");
    lightbox.innerHTML = `
      <div class="lightbox-dialog">
        <div class="lightbox-bar">
          <div class="lightbox-title" id="lb-title"></div>
          <div class="lightbox-controls">
            <button type="button" class="lightbox-btn" id="lb-prev" aria-label="이전 발췌">← 이전</button>
            <button type="button" class="lightbox-btn" id="lb-next" aria-label="다음 발췌">다음 →</button>
            <button type="button" class="lightbox-btn" id="lb-close" aria-label="닫기">닫기 ✕</button>
          </div>
        </div>
        <div class="lightbox-stage">
          <img id="lb-img" src="" alt="">
        </div>
        <div class="lightbox-foot">
          <span id="lb-counter"></span>
          <a id="lb-pdf" href="#" target="_blank" rel="noopener">해당 페이지 PDF로 열기 ↗</a>
        </div>
      </div>
    `;
    document.body.appendChild(lightbox);

    const lbTitle = lightbox.querySelector("#lb-title");
    const lbImg = lightbox.querySelector("#lb-img");
    const lbCounter = lightbox.querySelector("#lb-counter");
    const lbPdf = lightbox.querySelector("#lb-pdf");
    const lbPrev = lightbox.querySelector("#lb-prev");
    const lbNext = lightbox.querySelector("#lb-next");
    const lbClose = lightbox.querySelector("#lb-close");

    let currentIdx = 0;
    let lastFocused = null;

    const showSlide = (idx) => {
      currentIdx = (idx + slideTriggers.length) % slideTriggers.length;
      const trigger = slideTriggers[currentIdx];
      lbImg.src = trigger.dataset.lightboxSrc;
      lbImg.alt = trigger.dataset.lightboxTitle || "기획서 발췌";
      lbTitle.textContent = trigger.dataset.lightboxTitle || "";
      lbCounter.textContent = `${currentIdx + 1} / ${slideTriggers.length}`;
      if (trigger.dataset.lightboxPdf) {
        lbPdf.href = trigger.dataset.lightboxPdf;
        lbPdf.style.display = "inline";
      } else {
        lbPdf.style.display = "none";
      }
      lbPrev.style.display = slideTriggers.length > 1 ? "inline-flex" : "none";
      lbNext.style.display = slideTriggers.length > 1 ? "inline-flex" : "none";
    };

    const openLightbox = (idx) => {
      lastFocused = document.activeElement;
      showSlide(idx);
      lightbox.hidden = false;
      requestAnimationFrame(() => lightbox.classList.add("is-open"));
      document.body.style.overflow = "hidden";
      lbClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove("is-open");
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    slideTriggers.forEach((btn, idx) => {
      btn.addEventListener("click", () => openLightbox(idx));
    });

    lbPrev.addEventListener("click", () => showSlide(currentIdx - 1));
    lbNext.addEventListener("click", () => showSlide(currentIdx + 1));
    lbClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showSlide(currentIdx - 1);
      if (e.key === "ArrowRight") showSlide(currentIdx + 1);
    });
  }

  /* 6. Masquerader 50-Card Interactive 3D Flip Gallery & Filter */
  const filterBtns = Array.from(document.querySelectorAll(".webdoc-filter-btn[data-filter]"));
  const gallerySlots = Array.from(document.querySelectorAll(".gcard-slot[data-rarity]"));
  const flipCards = Array.from(document.querySelectorAll(".gcard-flip"));
  const flipAllBtn = document.getElementById("flip-all-cards-btn");

  if (flipCards.length > 0) {
    flipCards.forEach((card) => {
      card.addEventListener("click", () => {
        const next = !card.classList.contains("is-flipped");
        card.classList.toggle("is-flipped", next);
        card.setAttribute("aria-pressed", String(next));
      });
    });
  }

  if (flipAllBtn && flipCards.length > 0) {
    let allBack = false;
    flipAllBtn.addEventListener("click", () => {
      allBack = !allBack;
      flipCards.forEach((card) => {
        card.classList.toggle("is-flipped", allBack);
        card.setAttribute("aria-pressed", String(allBack));
      });
      flipAllBtn.textContent = allBack
        ? "모든 양면 카드 앞면으로 ↻"
        : "모든 양면 카드 뒷면으로 ↻";
    });
  }

  if (filterBtns.length > 0 && gallerySlots.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.filter;
        filterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        gallerySlots.forEach((slot) => {
          if (target === "all") {
            slot.hidden = false;
          } else if (target === "power") {
            slot.hidden = slot.dataset.power !== "true";
          } else {
            slot.hidden = slot.dataset.rarity !== target;
          }
        });
      });
    });
  }

  /* 7. Homepage Full Document Archive Filter */
  const docFilterBtns = Array.from(document.querySelectorAll(".archive-filter-btn[data-doc-filter]"));
  const docRows = Array.from(document.querySelectorAll(".doc-row[data-doc-group]"));
  if (docFilterBtns.length > 0 && docRows.length > 0) {
    docFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const group = btn.dataset.docFilter;
        docFilterBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", String(active));
        });
        docRows.forEach((row) => {
          row.hidden = group !== "all" && row.dataset.docGroup !== group;
        });
      });
    });
  }
})();
