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
  $("#heroBg").style.backgroundImage = `url("${h.image}")`;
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
    .map((v) => `<div class="value"><span class="value__icon">${v.icon}</span><div><h4>${esc(v.title)}</h4><p>${esc(v.text)}</p></div></div>`)
    .join("");

  /* ---- Products ---- */
  const catLabel = Object.fromEntries(C.productCategories.map((c) => [c.id, c.label]));
  $("#tabs").innerHTML = C.productCategories
    .map((c, i) => `<button class="tab${i === 0 ? " is-active" : ""}" role="tab" data-cat="${esc(c.id)}">${esc(c.label)}</button>`)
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
            <a href="#lien-he" class="product__order" data-product="${esc(p.name)}">Đặt hàng →</a></div>
        </div>
      </article>`;
    })
    .join("");
  $("#tabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".tab");
    if (!btn) return;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-active", t === btn));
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
    ? `<video src="${esc(hl.video)}" poster="${esc(hl.image || "")}" autoplay muted loop playsinline aria-label="${esc(hl.title)}"></video>`
    : hl.image
    ? `<img src="${esc(hl.image)}" alt="${esc(hl.title)}" loading="lazy" />`
    : `<div class="hl-art"><span class="hl-art__egg">🥚</span><span class="hl-art__hen">🐓</span><span class="hl-art__leaf">🌿</span></div>`;

  /* ---- Process ---- */
  $("#process").innerHTML = C.process
    .map((s, i) => `<li class="step reveal"><span class="step__num">${String(i + 1).padStart(2, "0")}</span><span class="step__icon">${s.icon}</span><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></li>`)
    .join("");

  /* ---- Gallery + Lightbox ---- */
  $("#gallery").innerHTML = C.gallery
    .map((g, i) => {
      const thumb = g.type === "video" ? g.poster || "" : g.src;
      return `<button class="gallery__item reveal${g.type === "video" ? " is-video" : ""}${g.wide ? " is-wide" : ""}" data-index="${i}" aria-label="${esc(g.caption)}">
        <img src="${esc(thumb)}" alt="${esc(g.caption)}" loading="lazy" />
        ${g.type === "video" ? '<span class="play">▶</span>' : ""}
        <span class="gallery__cap">${esc(g.caption)}</span></button>`;
    })
    .join("");

  const lb = $("#lightbox");
  let lbIndex = 0;
  const showLb = (i) => {
    lbIndex = (i + C.gallery.length) % C.gallery.length;
    const g = C.gallery[lbIndex];
    $("#lbContent").innerHTML =
      g.type === "video"
        ? `<video src="${esc(g.src)}" poster="${esc(g.poster || "")}" controls autoplay playsinline></video>`
        : `<img src="${esc(g.src)}" alt="${esc(g.caption)}" />`;
    $("#lbCaption").textContent = g.caption;
    lb.classList.add("is-open");
    lb.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };
  const closeLb = () => {
    lb.classList.remove("is-open");
    lb.setAttribute("aria-hidden", "true");
    $("#lbContent").innerHTML = "";
    document.body.style.overflow = "";
  };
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
  });

  /* ---- Commitments ---- */
  $("#commitments").innerHTML = C.commitments
    .map((c) => `<div class="commit reveal"><span>${c.icon}</span><h4>${esc(c.title)}</h4><p>${esc(c.text)}</p></div>`)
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
    `<a href="tel:${esc(ct.phoneRaw)}" class="float__btn float__btn--call" aria-label="Gọi điện">📞</a>`;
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
    if (!form.checkValidity()) {
      note.textContent = "Vui lòng nhập họ tên và số điện thoại hợp lệ.";
      note.className = "form__note is-error";
      return;
    }
    const data = Object.fromEntries(new FormData(form));
    if (ct.formEndpoint) {
      const btn = form.querySelector('[type="submit"]');
      const btnText = btn.textContent;
      btn.disabled = true;
      btn.textContent = "Đang gửi…";
      note.textContent = "";
      try {
        // URLSearchParams: định dạng mà Google Apps Script đọc được
        const res = await fetch(ct.formEndpoint, { method: "POST", body: new URLSearchParams(data) });
        const reply = await res.json();
        if (!res.ok || !reply.ok) throw new Error(reply.error);
        note.textContent = `Cảm ơn bạn! ${C.brand.shortName} sẽ liên hệ lại sớm.`;
        note.className = "form__note is-ok";
        form.reset();
      } catch {
        note.textContent = `Gửi chưa thành công, vui lòng gọi ${ct.phone}.`;
        note.className = "form__note is-error";
      } finally {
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

  /* ---- Hiệu ứng xuất hiện khi cuộn ---- */
  const io = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } }), { threshold: 0.12 })
    : null;
  document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("is-in")));
})();
