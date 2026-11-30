"use client";
import { useEffect } from "react";
import site from "../lib/site.json";

const PAUSE = { ja: ["Ⅱ 一時停止", "▶ 再生"], en: ["Ⅱ Pause", "▶ Play"], zh: ["Ⅱ 暂停", "▶ 播放"] };

// Re-attaches the draft's small interactions (hero reel, reveal animations, tour details, form posting).
export default function Effects({ locale, slug }) {
  useEffect(() => {
    const cleanups = [];
    const body = document.body;
    body.classList.toggle("service-information-active", slug === "service-information");
    body.classList.toggle("pricing-view-active", slug === "service-japan");
    body.classList.toggle("about-view-active", slug === "why-foundation" || slug === "our-team");
    cleanups.push(() => body.classList.remove("service-information-active", "pricing-view-active", "about-view-active"));

    // Reveal the Japan service pricing panel as it enters the viewport.
    const pricingPanels = [...document.querySelectorAll(".pricing-motion-panel")];
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (pricingPanels.length) {
      if (reduceMotion || !("IntersectionObserver" in window)) {
        pricingPanels.forEach((panel) => panel.classList.add("pricing-motion-in"));
      } else {
        const pricingObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("pricing-motion-in");
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.16, rootMargin: "0px 0px -4% 0px" });
        pricingPanels.forEach((panel) => pricingObserver.observe(panel));
        cleanups.push(() => pricingObserver.disconnect());
      }
    }

    // hero reel (home): cycles slides + chapter text every 6s
    const slides = [...document.querySelectorAll("[data-slide]")];
    const btns = [...document.querySelectorAll("[data-chapter]")];
    const chapters = site.chapters[locale] || [];
    // Only rotate chapter text when chapter buttons exist; otherwise keep the static hero text.
    if (btns.length && slides.length && chapters.length) {
      let cur = 0, paused = false;
      const sub = document.getElementById("hero-chapter-sub"), title = document.getElementById("hero-dynamic-title"), desc = document.getElementById("hero-dynamic-desc");
      const on = ["bg-white", "text-zap-red", "font-bold", "shadow-sm"], off = ["text-white/90", "font-medium"];
      const set = (i) => {
        cur = i;
        // Single background video: keep it always active and only cycle chapter text.
        if (slides.length > 1) {
          const exact = slides.find((s) => parseInt(s.dataset.slide, 10) === i);
          const targetSlide = exact || slides[i % Math.min(2, slides.length)];
          slides.forEach((s) => {
            const isActive = s === targetSlide;
            s.classList.toggle("active", isActive);
            const v = s.querySelector("video");
            if (v) { if (isActive) v.play().catch(() => {}); else v.pause(); }
          });
        }
        else slides.forEach((s) => s.classList.add("active"));
        btns.forEach((b, k) => { on.forEach((c) => b.classList.toggle(c, k === i)); off.forEach((c) => b.classList.toggle(c, k !== i)); });
        const c = chapters[i]; if (!c) return;
        if (sub && c.sub) sub.textContent = c.sub; if (title) title.innerHTML = c.titleHtml; if (desc) desc.textContent = c.desc;
      };
      let timer = setInterval(() => { if (!paused) set((cur + 1) % chapters.length); }, 6000);
      btns.forEach((b) => b.addEventListener("click", () => { set(parseInt(b.dataset.chapter, 10) || 0); clearInterval(timer); timer = setInterval(() => { if (!paused) set((cur + 1) % chapters.length); }, 6000); }));
      const pb = document.getElementById("reel-pause-btn");
      if (pb) pb.textContent = PAUSE[locale][0];
      if (pb) pb.addEventListener("click", () => { paused = !paused; pb.textContent = PAUSE[locale][paused ? 1 : 0]; });
      cleanups.push(() => clearInterval(timer));
    }

    // reveal-on-scroll (team page)
    const targets = document.querySelectorAll(".team-member-card, .team-section-header, .team-value-item");
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); o.unobserve(e.target); } }), { threshold: 0.18 });
      targets.forEach((t) => io.observe(t)); cleanups.push(() => io.disconnect());
    } else targets.forEach((t) => t.classList.add("is-visible"));


    // scroll-in motion (v3): sections and grid items rise in as they enter the screen; big numbers count up
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && "IntersectionObserver" in window) {
      const items = [];
      document.querySelectorAll(".page-view > *").forEach((el, i) => {
        if (el.querySelector("[data-slide]") || (slug === "home" && i === 0)) return;
        items.push(el);
        el.querySelectorAll(":scope .grid > *").forEach((c, k) => { c.style.transitionDelay = Math.min(k, 5) * 80 + "ms"; items.push(c); });
      });
      const io2 = new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("zap-in"); o.unobserve(e.target); } }), { threshold: 0, rootMargin: "0px 0px -8% 0px" });
      items.forEach((el) => { el.classList.add("zap-reveal"); io2.observe(el); });
      cleanups.push(() => io2.disconnect());
      const nums = [...document.querySelectorAll(".page-view *")].filter((el) => el.children.length === 0 && /^\s*(\d{1,3}(,\d{3})+|\d{1,3})\+?\s*$/.test(el.textContent) && !/^(19|20)\d\d$/.test(el.textContent.trim()));
      const io3 = new IntersectionObserver((es, o) => es.forEach((e) => {
        if (!e.isIntersecting) return; o.unobserve(e.target);
        const raw = e.target.textContent.trim(), plus = raw.endsWith("+"), end = parseInt(raw.replace(/[^\d]/g, ""), 10), t0 = performance.now();
        const tick = (t) => { const k = Math.min((t - t0) / 1400, 1), v = Math.round(end * (1 - Math.pow(1 - k, 3))); e.target.textContent = v.toLocaleString("en-US") + (plus ? "+" : ""); if (k < 1) requestAnimationFrame(tick); };
        requestAnimationFrame(tick);
      }), { threshold: 0.6 });
      nums.forEach((el) => io3.observe(el)); cleanups.push(() => io3.disconnect());

      const achievementNums = [...document.querySelectorAll("#zap-about-extra .text-4xl")].filter((el) => el.firstChild && el.firstChild.nodeType === 3 && /^\s*[\d,]+\s*$/.test(el.firstChild.nodeValue));
      if (achievementNums.length) {
        const io4 = new IntersectionObserver((es, o) => es.forEach((e) => {
          if (!e.isIntersecting) return; o.unobserve(e.target);
          const textNode = e.target.firstChild;
          const raw = textNode.nodeValue.trim();
          const useComma = raw.includes(",");
          const end = parseInt(raw.replace(/[^\d]/g, ""), 10);
          const t0 = performance.now();
          const tick = (t) => {
            const k = Math.min((t - t0) / 1400, 1);
            const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
            textNode.nodeValue = useComma ? v.toLocaleString("en-US") : String(v);
            if (k < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }), { threshold: 0.3 });
        achievementNums.forEach((el) => io4.observe(el));
        cleanups.push(() => io4.disconnect());
      }
    }

    // tour detail toggles
    document.querySelectorAll("[data-tour-details]").forEach((b) => b.addEventListener("click", () => {
      const d = b.closest(".p-6")?.querySelector(".tour-extra"); if (!d) return;
      const opening = d.classList.contains("hidden"); d.classList.toggle("hidden", !opening); b.setAttribute("aria-expanded", String(opening));
    }));

    // temple tour gallery: open each photo in an accessible full-screen viewer
    const gallery = document.querySelector(".tour-temple-gallery");
    if (gallery) {
      const photos = [...gallery.querySelectorAll("img")];
      const viewer = document.createElement("div");
      viewer.className = "tour-photo-viewer";
      viewer.hidden = true;
      viewer.setAttribute("role", "dialog");
      viewer.setAttribute("aria-modal", "true");
      viewer.setAttribute("aria-label", ({ en: "Tour photo viewer", ja: "ツアー写真ビューア", zh: "旅游照片查看器" })[locale] || "Tour photo viewer");
      viewer.innerHTML = '<button class="tour-photo-viewer__close" type="button" aria-label="Close image">×</button><button class="tour-photo-viewer__prev" type="button" aria-label="Previous image">‹</button><img alt=""/><button class="tour-photo-viewer__next" type="button" aria-label="Next image">›</button><p class="tour-photo-viewer__count" aria-live="polite"></p><a class="tour-photo-viewer__credit" target="_blank" rel="noopener noreferrer" hidden></a>';
      const viewImage = viewer.querySelector("img");
      const counter = viewer.querySelector(".tour-photo-viewer__count");
      const photoCredit = viewer.querySelector(".tour-photo-viewer__credit");
      const closeButton = viewer.querySelector(".tour-photo-viewer__close");
      const previousButton = viewer.querySelector(".tour-photo-viewer__prev");
      const nextButton = viewer.querySelector(".tour-photo-viewer__next");
      const labels = ({ en: ["Close image", "Previous image", "Next image"], ja: ["画像を閉じる", "前の画像", "次の画像"], zh: ["关闭图片", "上一张图片", "下一张图片"] })[locale] || ["Close image", "Previous image", "Next image"];
      [closeButton, previousButton, nextButton].forEach((button, index) => button.setAttribute("aria-label", labels[index]));
      let current = 0;
      let opener = null;
      const show = (index) => {
        current = (index + photos.length) % photos.length;
        const photo = photos[current];
        viewImage.src = photo.currentSrc || photo.src;
        viewImage.alt = photo.alt;
        counter.textContent = `${current + 1} / ${photos.length}`;
        photoCredit.href = photo.dataset.creditHref || "";
        photoCredit.textContent = photo.dataset.credit || "";
        photoCredit.hidden = !photo.dataset.credit;
      };
      const open = (index) => {
        opener = photos[index];
        show(index);
        viewer.hidden = false;
        document.body.classList.add("tour-photo-viewer-open");
        closeButton.focus();
      };
      const close = () => {
        viewer.hidden = true;
        document.body.classList.remove("tour-photo-viewer-open");
        opener?.focus();
      };
      const onKey = (event) => {
        if (viewer.hidden) return;
        if (event.key === "Escape") close();
        if (event.key === "ArrowLeft") show(current - 1);
        if (event.key === "ArrowRight") show(current + 1);
      };
      const photoHandlers = photos.map((photo, index) => {
        photo.tabIndex = 0;
        photo.setAttribute("role", "button");
        photo.setAttribute("aria-label", `${photo.alt} — view full screen`);
        const onClick = () => open(index);
        const onPhotoKey = (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(index); } };
        photo.addEventListener("click", onClick);
        photo.addEventListener("keydown", onPhotoKey);
        return () => { photo.removeEventListener("click", onClick); photo.removeEventListener("keydown", onPhotoKey); photo.removeAttribute("tabindex"); photo.removeAttribute("role"); photo.removeAttribute("aria-label"); };
      });
      closeButton.addEventListener("click", close);
      previousButton.addEventListener("click", () => show(current - 1));
      nextButton.addEventListener("click", () => show(current + 1));
      viewer.addEventListener("click", (event) => { if (event.target === viewer) close(); });
      document.addEventListener("keydown", onKey);
      document.body.appendChild(viewer);
      cleanups.push(() => {
        photoHandlers.forEach((cleanup) => cleanup());
        document.removeEventListener("keydown", onKey);
        viewer.remove();
        document.body.classList.remove("tour-photo-viewer-open");
      });
    }


    // tour "view details" toggles on the generated tour cards (event delegation)
    const onDetailsClick = (e) => {
      const sgBtn = e.target.closest("[data-sg-details]");
      if (sgBtn) {
        const x = sgBtn.closest(".zap-sg-panel")?.querySelector(".zap-sg-extra");
        if (!x) return;
        const open = x.classList.contains("hidden");
        x.classList.toggle("hidden", !open);
        sgBtn.setAttribute("aria-expanded", String(open));
        return;
      }
      const tourBtn = e.target.closest("[data-tour-details]");
      if (tourBtn) {
        const d = tourBtn.closest(".p-6")?.querySelector(".tour-extra");
        if (!d) return;
        const opening = d.classList.contains("hidden");
        d.classList.toggle("hidden", !opening);
        tourBtn.setAttribute("aria-expanded", String(opening));
      }
    };
    document.addEventListener("click", onDetailsClick);
    cleanups.push(() => document.removeEventListener("click", onDetailsClick));
    // stays page: country filter chips
    const chips = [...document.querySelectorAll(".zap-stay-filters .zap-chip")];
    if (chips.length) {
      const cards = [...document.querySelectorAll(".zap-stay-card")];
      chips.forEach((c, i) => c.addEventListener("click", () => {
        chips.forEach((o) => o.classList.toggle("on", o === c));
        const key = c.textContent.trim();
        cards.forEach((card) => { const m = card.querySelector(".zap-stay-meta")?.textContent || ""; card.style.display = i === 0 || m.includes(key) ? "" : "none"; });
      }));
    }
    // business network page: country, city & category filter chips
    const bnChips = [...document.querySelectorAll(".zap-bn-filters .zap-chip")];
    if (bnChips.length) {
      const bnCards = [...document.querySelectorAll(".zap-bn-card")];
      bnChips.forEach((c) => c.addEventListener("click", () => {
        bnChips.forEach((o) => {
          const active = o === c;
          o.classList.toggle("on", active);
          o.classList.toggle("bg-zap-red", active);
          o.classList.toggle("text-white", active);
          o.classList.toggle("bg-white", !active);
          o.classList.toggle("text-neutral-700", !active);
        });
        const key = c.dataset.bnFilter || "all";
        bnCards.forEach((card) => {
          const tags = card.dataset.bnTags || "";
          card.style.display = key === "all" || tags.includes(key) ? "" : "none";
        });
      }));
    }
    // business network map: clicking a country goes to the stays page
    document.querySelectorAll(".zap-net-node").forEach((n) => {
      const go = () => { window.location.href = `/${locale}/` + (/partner|パートナー|合作/i.test(n.textContent) ? "partnerships" : "stays"); };
      n.addEventListener("click", go); n.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") go(); });
      n.style.cursor = "pointer";
    });

    // interactive marquee gallery: auto-scrolls smoothly and supports forward/back arrows + drag/swipe
    const marqueeTrack = document.querySelector(".marquee-track");
    if (marqueeTrack && marqueeTrack.parentElement) {
      const outer = marqueeTrack.parentElement;
      outer.classList.add("relative");
      const viewport = document.createElement("div");
      viewport.className = "marquee-viewport";
      outer.insertBefore(viewport, marqueeTrack);
      viewport.appendChild(marqueeTrack);

      const prevBtn = document.createElement("button");
      prevBtn.type = "button";
      prevBtn.className = "marquee-nav-btn marquee-nav-btn--prev";
      prevBtn.setAttribute("aria-label", ({ en: "Previous slide", ja: "前へ", zh: "上一个" })[locale] || "Previous slide");
      prevBtn.textContent = "‹";

      const nextBtn = document.createElement("button");
      nextBtn.type = "button";
      nextBtn.className = "marquee-nav-btn marquee-nav-btn--next";
      nextBtn.setAttribute("aria-label", ({ en: "Next slide", ja: "次へ", zh: "下一个" })[locale] || "Next slide");
      nextBtn.textContent = "›";

      outer.appendChild(prevBtn);
      outer.appendChild(nextBtn);

      let paused = false;
      let pauseTimer = null;
      let rafId = 0;
      let dragging = false;
      let startX = 0;
      let startScroll = 0;
      let moved = false;

      const getHalf = () => marqueeTrack.scrollWidth / 2;
      const pauseTemporarily = (ms = 1400) => {
        paused = true;
        clearTimeout(pauseTimer);
        pauseTimer = setTimeout(() => { paused = false; }, ms);
      };

      const stepSlide = (dir) => {
        const half = getHalf();
        const card = marqueeTrack.querySelector(".gallery-link");
        const step = card ? card.offsetWidth + 24 : 360;
        pauseTemporarily();
        if (dir < 0 && viewport.scrollLeft < step) {
          viewport.scrollLeft += half;
        } else if (dir > 0 && viewport.scrollLeft >= half) {
          viewport.scrollLeft -= half;
        }
        viewport.scrollBy({ left: dir * step, behavior: "smooth" });
      };

      const onPrev = () => stepSlide(-1);
      const onNext = () => stepSlide(1);
      prevBtn.addEventListener("click", onPrev);
      nextBtn.addEventListener("click", onNext);

      const onEnter = () => { paused = true; };
      const onLeave = () => { if (!dragging) paused = false; };
      outer.addEventListener("mouseenter", onEnter);
      outer.addEventListener("mouseleave", onLeave);

      const onDown = (e) => {
        if (e.button !== 0) return;
        dragging = true;
        moved = false;
        paused = true;
        startX = e.pageX;
        startScroll = viewport.scrollLeft;
      };
      const onMove = (e) => {
        if (!dragging) return;
        const dx = e.pageX - startX;
        if (Math.abs(dx) > 4) moved = true;
        viewport.scrollLeft = startScroll - dx;
      };
      const onUp = () => {
        if (!dragging) return;
        dragging = false;
        pauseTemporarily(900);
      };
      const onClickCapture = (e) => {
        if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
      };

      viewport.addEventListener("mousedown", onDown);
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      viewport.addEventListener("click", onClickCapture, true);

      const tick = () => {
        const half = getHalf();
        if (half > 0) {
          if (!paused && !dragging && !reduceMotion) {
            viewport.scrollLeft += 0.65;
          }
          if (viewport.scrollLeft >= half) {
            viewport.scrollLeft -= half;
          } else if (viewport.scrollLeft <= 0 && dragging) {
            viewport.scrollLeft += half;
            startScroll += half;
          }
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);

      cleanups.push(() => {
        cancelAnimationFrame(rafId);
        clearTimeout(pauseTimer);
        prevBtn.removeEventListener("click", onPrev);
        nextBtn.removeEventListener("click", onNext);
        outer.removeEventListener("mouseenter", onEnter);
        outer.removeEventListener("mouseleave", onLeave);
        viewport.removeEventListener("mousedown", onDown);
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        viewport.removeEventListener("click", onClickCapture, true);
        prevBtn.remove();
        nextBtn.remove();
        outer.insertBefore(marqueeTrack, viewport);
        viewport.remove();
        outer.classList.remove("relative");
      });
    }

    // forms -> /api/contact -> n8n
    const forms = [...document.querySelectorAll("#contact-form, .partner-form")];
    forms.forEach((f) => f.addEventListener("submit", async (e) => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(f)); data.page = slug; data.lang = locale;
      const ok = document.getElementById("contact-success"), err = document.getElementById("contact-error");
      try {
        let r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) {
          r = await fetch("https://formsubmit.co/ajax/zeal.aspiration.partner@gmail.com", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({
              ...data,
              _subject: `New ZAP Website Inquiry (${data.service || "General"})`,
              _replyto: data.email || "",
            }),
          });
        }
        if (!r.ok) throw new Error();
        f.reset(); if (ok) ok.classList.remove("hidden"); else alert("OK"); if (err) err.classList.add("hidden");
      } catch { if (err) err.classList.remove("hidden"); else alert("Error"); }
    }));
    return () => cleanups.forEach((c) => c());
  }, [locale, slug]);
  return null;
}
