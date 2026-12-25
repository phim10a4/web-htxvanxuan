/* Render nội dung từ CONFIG (js/config.js). Không cần sửa file này khi đổi nội dung. */
(function () {
  "use strict";
  const C = CONFIG;

  /* ---- Giao diện (theme): ?theme=b trên URL ưu tiên hơn CONFIG.theme ---- */
  const theme = (new URLSearchParams(location.search).get("theme") || C.theme || "a").toLowerCase();
  document.body.className = document.body.className.replace(/\btheme-\w+/g, "").trim();
  document.body.classList.add("theme-" + theme);
  let themeLink = document.getElementById("themeCss");
  if (theme === "a") {
    if (themeLink) themeLink.remove();
  } else {
    if (!themeLink) {
      themeLink = document.createElement("link");
      themeLink.rel = "stylesheet";
      themeLink.id = "themeCss";
      document.head.appendChild(themeLink);
    }
    const href = `css/themes/theme-${theme}.css`;
    if (themeLink.getAttribute("href") !== href) themeLink.setAttribute("href", href);
  }
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : ""), C);

  /* ---- Bind đơn giản ---- */
  document.querySelectorAll("[data-bind]").forEach((el) => (el.textContent = get(el.dataset.bind)));

  /* ---- Nav ---- */
  const navHtml = C.nav.map((n) => `<a href="${esc(n.href)}">${esc(n.label)}</a>`).join("");
  $("#nav").innerHTML = navHtml;
  $("#footerNav").innerHTML = navHtml;

  const header = $("#header");
  const toggle = $("#navToggle");
  toggle.addEventListener("click", () => {
    const open = header.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open);
  });
  $("#nav").addEventListener("click", (e) => {
    if (e.target.tagName === "A") { header.classList.remove("is-open"); toggle.setAttribute("aria-expanded", false); }
  });
  const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 40);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Hero ---- */
  const h = C.hero;
  const setHeroImage = () => {
    const img = h.imageMobile && window.matchMedia("(max-width: 600px) and (orientation: portrait)").matches ? h.imageMobile : h.image;
    $("#heroBg").style.backgroundImage = `url("${img}")`;
  };
  setHeroImage();
  window.addEventListener("resize", setHeroImage);
  // Video nền chỉ chạy trên màn hình lớn, không bật chế độ tiết kiệm dữ liệu / giảm chuyển động
  const lowData = navigator.connection && navigator.connection.saveData;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (h.video && window.innerWidth >= 768 && !lowData && !reduceMotion) {
    $("#heroBg").insertAdjacentHTML("afterbegin",
      `<video src="${esc(h.video)}" poster="${esc(h.image)}" autoplay muted loop playsinline aria-hidden="true"></video>`);
  }
  $("#heroEyebrow").textContent = h.eyebrow;
  $("#heroTitle").innerHTML = h.title; // cho phép <span> nhấn mạnh
  $("#heroText").textContent = h.text;
  $("#heroActions").innerHTML =
    `<a class="btn btn--accent" href="${esc(h.ctaPrimary.href)}">${esc(h.ctaPrimary.label)}</a>` +
    `<a class="btn btn--ghost" href="${esc(h.ctaSecondary.href)}">${esc(h.ctaSecondary.label)}</a>`;
  $("#heroBadges").innerHTML = h.badges.map((b) => `<li>✓ ${esc(b)}</li>`).join("");

  /* ---- Stats ---- */
  $("#stats").innerHTML = C.stats
    .map((s) => `<div class="stat reveal"><strong>${esc(s.value)}<span>${esc(s.unit)}</span></strong><p>${esc(s.label)}</p></div>`)
    .join("");

  /* ---- About ---- */
  const a = C.about;
  $("#aboutImg").src = a.image;
  $("#aboutTitle").textContent = a.title;
  $("#aboutText").innerHTML = a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("#values").innerHTML = a.values
    .map((v) => `<div class="value"><span class="value__icon">${v.icon}</span><div><h3>${esc(v.title)}</h3><p>${esc(v.text)}</p></div></div>`)
    .join("");

  /* ---- Products ---- */
  const catLabel = Object.fromEntries(C.productCategories.map((c) => [c.id, c.label]));
  $("#tabs").innerHTML = C.productCategories
    .map((c, i) => `<button class="tab${i === 0 ? " is-active" : ""}" type="button" aria-pressed="${i === 0}" data-cat="${esc(c.id)}">${esc(c.label)}</button>`)
    .join("");
  $("#products").innerHTML = C.products
    .map((p) => {
      const media = p.image
        ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />`
        : `<div class="product__icon cat-${esc(p.category)}"><span>${p.icon || "🌿"}</span></div>`;
      return `<article class="product reveal" data-cat="${esc(p.category)}">
        <div class="product__media">${media}${p.featured ? '<span class="product__badge">Nổi bật</span>' : ""}</div>
        <div class="product__body">
          <span class="product__cat">${esc(catLabel[p.category] || "")}</span>
          <h3>${esc(p.name)}</h3>
          <p>${esc(p.text)}</p>
          <div class="product__foot"><small>${esc(p.season || "")}</small>
            <a href="#dat-hang" class="product__order" data-product="${esc(p.name)}" aria-label="Đặt hàng → ${esc(p.name)}">Đặt hàng →</a></div>
        </div>
      </article>`;
    })
    .join("");
  $("#tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.toggle("is-active", t === btn);
      t.setAttribute("aria-pressed", t === btn);
    });
    const cat = btn.dataset.cat;
    document.querySelectorAll(".product").forEach((p) => {
      p.hidden = !(cat === "all" || p.dataset.cat === cat);
    });
  });

  /* ---- Highlight ---- */
  const hl = C.highlight;
  $("#hlEyebrow").textContent = hl.eyebrow;
  $("#hlTitle").textContent = hl.title;
  $("#hlText").textContent = hl.text;
  $("#hlCta").textContent = hl.cta;
  $("#hlPoints").innerHTML = hl.points.map((p) => `<li>${esc(p)}</li>`).join("");
  $("#hlMedia").innerHTML = hl.video
    ? `<video src="${esc(hl.video)}" poster="${esc(hl.image || "")}" preload="none" muted loop playsinline aria-label="${esc(hl.title)}"></video>`
    : hl.image
    ? `<img src="${esc(hl.image)}" alt="${esc(hl.title)}" loading="lazy" />`
    : `<div class="hl-art"><span class="hl-art__egg">🥚</span><span class="hl-art__hen">🐓</span><span class="hl-art__leaf">🌿</span></div>`;

  // Video chỉ tải khi khách cuộn tới và tự dừng khi cuộn qua, đỡ tốn dữ liệu di động
  const hlVideo = $("#hlMedia video");
  if (hlVideo) {
    if (lowData || reduceMotion || !("IntersectionObserver" in window)) hlVideo.controls = true;
    else new IntersectionObserver(([en]) => {
      if (en.isIntersecting) hlVideo.play().catch(() => { hlVideo.controls = true; });
      else hlVideo.pause();
    }, { threshold: 0.2 }).observe(hlVideo);
  }

  /* ---- Process ---- */
  $("#process").innerHTML = C.process
    .map((s, i) => `<li class="step reveal"><span class="step__num">${String(i + 1).padStart(2, "0")}</span><span class="step__icon">${s.icon}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`)
    .join("");

  /* ---- Gallery + Lightbox ---- */
  $("#gallery").innerHTML = C.gallery
    .map((g, i) => {
      const thumb = g.thumb || (g.type === "video" ? g.poster || "" : g.src);
      return `<button type="button" class="gallery__item reveal${g.type === "video" ? " is-video" : ""}${g.wide ? " is-wide" : ""}" data-index="${i}" aria-label="${g.type === "video" ? "Xem video: " : "Xem ảnh: "}${esc(g.caption)}">
        <img src="${esc(thumb)}" alt="" loading="lazy" />
        ${g.type === "video" ? '<span class="play">▶</span>' : ""}
        <span class="gallery__cap">${esc(g.caption)}</span></button>`;
    })
    .join("");

  // Điện thoại chỉ hiện trước một phần ảnh cho trang đỡ dài
  $("#galleryMore").addEventListener("click", () => {
    $("#gallery").classList.add("is-all");
    $("#galleryMore").remove();
  });

  const lb = $("#lightbox");
  let lbIndex = 0;
  let lbOpener = null;
  const showLb = (i) => {
    lbIndex = (i + C.gallery.length) % C.gallery.length;
    const g = C.gallery[lbIndex];
    $("#lbContent").innerHTML =
      g.type === "video"
        ? `<video src="${esc(g.src)}" poster="${esc(g.poster || "")}" controls autoplay playsinline></video>`
        : `<img src="${esc(g.src)}" alt="${esc(g.caption)}" />`;
    $("#lbCaption").textContent = g.caption;
    if (!lb.classList.contains("is-open")) {
      lbOpener = document.activeElement;
      history.pushState({ lightbox: true }, "");   // nút Quay lại của điện thoại sẽ đóng ảnh, không thoát trang
    }
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (!lb.contains(document.activeElement)) $("#lbClose").focus();
  };
  const closeLb = () => history.back();
  window.addEventListener("popstate", () => {
    if (!lb.classList.contains("is-open")) return;
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    $("#lbContent").innerHTML = "";
    document.body.style.overflow = "";
    if (lbOpener) lbOpener.focus({ preventScroll: true });
  });
  $("#gallery").addEventListener("click", (e) => {
    const it = e.target.closest(".gallery__item");
    if (it) showLb(+it.dataset.index);
  });
  $("#lbClose").onclick = closeLb;
  $("#lbPrev").onclick = () => showLb(lbIndex - 1);
  $("#lbNext").onclick = () => showLb(lbIndex + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") showLb(lbIndex - 1);
    if (e.key === "ArrowRight") showLb(lbIndex + 1);
    if (e.key === "Tab") {   // giữ con trỏ bàn phím trong khung xem ảnh
      const f = [...lb.querySelectorAll("button, video")];
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
    }
  });
  // Vuốt trái / phải để chuyển ảnh
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 && e.target.tagName !== "VIDEO" ? e.touches[0].clientX : null; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) showLb(lbIndex + (dx < 0 ? 1 : -1));
  });

  /* ---- Commitments ---- */
  $("#commitments").innerHTML = C.commitments
    .map((c) => `<div class="commit reveal"><span>${c.icon}</span><h3>${esc(c.title)}</h3><p>${esc(c.text)}</p></div>`)
    .join("");
  if (C.certifications && C.certifications.length) {
    $("#certs").innerHTML = `<p>Chứng nhận:</p>` + C.certifications.map((c) => `<span class="cert">🏅 ${esc(c)}</span>`).join("");
  }

  /* ---- Contact ---- */
  const ct = C.contact;
  const rows = [
    ["📍", "Địa chỉ", esc(ct.address)],
    ["📞", ct.person ? `Đặt hàng – ${esc(ct.person)}` : "Hotline", `<a href="tel:${esc(ct.phoneRaw)}">${esc(ct.phone)}</a>`],
    ["✉️", "Email", `<a href="mailto:${esc(ct.email)}">${esc(ct.email)}</a>`],
  ];
  if (ct.visit) rows.push(["🌳", "Tham quan vườn", esc(ct.visit)]);
  if (ct.workingHours) rows.push(["🕒", "Giờ làm việc", esc(ct.workingHours)]);
  if (ct.facebook) rows.push(["👍", "Facebook", `<a href="${esc(ct.facebook)}" target="_blank" rel="noopener">Fanpage ${esc(C.brand.shortName)}</a>`]);
  $("#contactList").innerHTML = rows.map(([i, l, v]) => `<li><span>${i}</span><div><small>${l}</small>${v}</div></li>`).join("");
  $("#contactQuick").innerHTML =
    `<a class="btn btn--accent" href="tel:${esc(ct.phoneRaw)}">📞 Gọi ngay</a>` +
    `<a class="btn btn--ghost" href="https://zalo.me/${esc(ct.zalo)}" target="_blank" rel="noopener">💬 Nhắn Zalo</a>`;
  $("#float").innerHTML =
    `<a href="https://zalo.me/${esc(ct.zalo)}" class="float__btn float__btn--zalo" target="_blank" rel="noopener" aria-label="Zalo">Zalo</a>` +
    `<a href="tel:${esc(ct.phoneRaw)}" class="float__btn float__btn--call" aria-label="Gọi điện"><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.58 3.57a1 1 0 0 1-.25 1.02z"/></svg></a>`;
  if (ct.mapEmbed) {
    $("#map").innerHTML = `<iframe src="${esc(ct.mapEmbed)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Bản đồ ${esc(C.brand.shortName)}"></iframe>`;
  }

  const sel = $("#productSelect");
  C.products.forEach((p) => sel.insertAdjacentHTML("beforeend", `<option>${esc(p.name)}</option>`));
  sel.insertAdjacentHTML("beforeend", `<option>Tham quan vườn / trại</option><option>Khác</option>`);
  document.addEventListener("click", (e) => {
    const o = e.target.closest("[data-product]");
    if (o) sel.value = o.dataset.product;
  });

  const form = $("#contactForm");
  const note = $("#formNote");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.name = data.name.trim();
    data.phone = data.phone.replace(/[^0-9+]/g, "");   // khách gõ 0912-345-678 hay (091) 234 5678 đều được
    const bad = {
      name: data.name ? "" : "Vui lòng nhập họ và tên.",
      phone: /^(\+?84|0)\d{9,10}$/.test(data.phone) ? "" : "Số điện thoại chưa đúng, ví dụ 0912 345 678.",
    };
    Object.keys(bad).forEach((k) => form.elements[k].setAttribute("aria-invalid", !!bad[k]));
    const firstBad = Object.keys(bad).find((k) => bad[k]);
    if (firstBad) {
      note.textContent = bad[firstBad];
      note.className = "form__note is-error";
      form.elements[firstBad].focus();
      return;
    }
    if (ct.formEndpoint) {
      const btn = form.querySelector('[type="submit"]');
      const btnText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Đang gửi…";
      note.textContent = "";
      const abort = new AbortController();
      const timer = setTimeout(() => abort.abort(), 30000);   // mạng yếu: không để khách chờ mãi
      try {
        // URLSearchParams: định dạng mà Google Apps Script đọc được
        const res = await fetch(ct.formEndpoint, { method: "POST", body: new URLSearchParams(data), signal: abort.signal });
        const reply = await res.json();
        if (!res.ok || !reply.ok) throw new Error(reply.error);
        note.textContent = `Cảm ơn bạn! ${C.brand.shortName} đã nhận yêu cầu và sẽ gọi lại số ${data.phone}.`;
        note.className = "form__note is-ok";
        form.reset();
      } catch {
        note.innerHTML = `Chưa gửi được. Vui lòng gọi <a href="tel:${esc(ct.phoneRaw)}">${esc(ct.phone)}</a> hoặc <a href="https://zalo.me/${esc(ct.zalo)}" target="_blank" rel="noopener">nhắn Zalo</a>.`;
        note.className = "form__note is-error";
      } finally {
        clearTimeout(timer);
        btn.disabled = false;
        btn.textContent = btnText;
      }
      return;
    }
    const body = `Họ tên: ${data.name}\nSĐT: ${data.phone}\nSản phẩm: ${data.product}\n\n${data.message}`;
    window.location.href = `mailto:${ct.email}?subject=${encodeURIComponent("Yêu cầu từ website – " + data.name)}&body=${encodeURIComponent(body)}`;
    note.textContent = "Đang mở ứng dụng email để gửi yêu cầu…";
    note.className = "form__note is-ok";
  });

  const lg = C.legal;
  if (lg) {
    $("#legal").innerHTML =
      `<strong>${esc(lg.fullName)}</strong> (${esc(lg.abbr)})<br>` +
      `Mã số HTX: ${esc(lg.regNumber)} – ${esc(lg.regInfo)}<br>` +
      `Người đại diện theo pháp luật: ${esc(lg.representativeTitle)} ${esc(lg.representative)} · ` +
      `Trụ sở: ${esc(C.contact.address)} · ĐT: ${esc(lg.phone || C.contact.phone)}`;
  }
  $("#copy").textContent = `© ${new Date().getFullYear()} ${C.brand.name}. Bảo lưu mọi quyền.`;

  /* ---- Thông tin cho Google (tên, địa chỉ, điện thoại) ---- */
  const ld = document.createElement("script");
  ld.type = "application/ld+json";
  ld.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: C.brand.name,
    alternateName: C.brand.shortName,
    slogan: C.brand.slogan,
    url: $('link[rel="canonical"]').href,
    image: $('meta[property="og:image"]').content,
    telephone: "+84" + ct.phoneRaw.replace(/^0/, ""),
    email: ct.email,
    address: { "@type": "PostalAddress", streetAddress: ct.address, addressRegion: "Khánh Hòa", addressCountry: "VN" },
    makesOffer: C.products.map((p) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: p.name, description: p.text } })),
  });
  document.head.appendChild(ld);

  if ("IntersectionObserver" in window) {
    // Tô đậm mục menu đang xem
    const links = [...document.querySelectorAll("#nav a")];
    const spy = new IntersectionObserver((ens) => ens.forEach((en) => {
      if (en.isIntersecting) links.forEach((l) => l.getAttribute("href") === "#" + en.target.id ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current"));
    }), { rootMargin: "-45% 0px -50% 0px" });
    document.querySelectorAll("main > section").forEach((s) => spy.observe(s));
    // Ẩn nút nổi khi đang ở phần liên hệ (không che biểu mẫu) và, trên điện thoại, khi còn thấy 2 nút đầu trang
    const near = { form: false, hero: false };
    const updateFloat = () => $("#float").classList.toggle("is-hidden", near.form || (near.hero && window.innerWidth <= 860));
    new IntersectionObserver(([en]) => { near.form = en.isIntersecting; updateFloat(); }, { rootMargin: "0px 0px -25% 0px" }).observe($("#lien-he"));
    new IntersectionObserver(([en]) => { near.hero = en.isIntersecting; updateFloat(); }).observe($("#heroActions"));
  }

  /* ---- Hiệu ứng xuất hiện khi cuộn ---- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.12 })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
})();
