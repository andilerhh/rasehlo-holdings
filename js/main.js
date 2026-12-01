const $ = (s, r = document) => r.querySelector(s);
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const telLink = n => "+27" + String(n).replace(/\D/g, "").replace(/^0/, "");
const page = location.pathname.split("/").pop() || "index.html";

function renderChrome() {
  $("#site-header").innerHTML = `<div class="wrap bar">
    <a class="brand" href="index.html" aria-label="${SITE.name} home"><span class="mark" aria-hidden="true"></span>${SITE.name}</a>
    <button class="burger" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span><span></span></button>
    <nav id="menu" aria-label="Main"><ul>${NAV.map(n => `<li><a href="${n.href}" class="${n.cta ? "btn btn-sm" : ""}" ${n.href === page ? 'aria-current="page"' : ""}>${n.label}</a></li>`).join("")}</ul></nav></div>`;
  const b = $(".burger");
  b.onclick = () => { const o = $("#site-header").classList.toggle("open"); b.setAttribute("aria-expanded", o); };
  const links = NAV.filter(n => !n.cta).map(n => `<a href="${n.href}">${n.label}</a>`).join("");
  $("#site-footer").innerHTML = `<div class="wrap foot">
    <div><strong class="brand-f">${SITE.name}</strong><p>${SITE.tagline}</p></div>
    <div><h3>Explore</h3><p class="links">${links}<a href="book.html">Book a Lesson</a></p></div>
    <div><h3>Contact</h3><p>Tel: <a href="tel:${telLink(SITE.tel)}">${SITE.tel}</a><br>Cell: <a href="tel:${telLink(SITE.phone)}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a><br>${SITE.area}</p>
    <p class="links">${SITE.social.map(s => `<a href="${s.url}" rel="noopener">${s.label}</a>`).join("")}</p></div></div>
    <p class="wrap copy">&copy; ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</p>`;
  if (page !== "book.html") document.body.insertAdjacentHTML("beforeend", `<a class="sticky-cta btn" href="book.html">Book a Lesson</a>`);
}

const renderers = {
  "courses-brief": () => COURSES.map(c => `<article class="card"><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p><a class="more" href="book.html?course=${c.id}">Book this course</a></article>`).join(""),
  "courses-full": () => COURSES.map(c => `<article class="card course" id="${c.id}"><h3>${esc(c.name)}</h3><p>${esc(c.description)}</p>
    <h4>Who it is for</h4><p>${esc(c.audience)}</p><h4>You will develop</h4><ul>${c.develops.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
    <p class="meta"><strong>Lesson length:</strong> ${esc(c.duration)}<br><strong>Price:</strong> ${esc(c.price || "Confirmed when you book")}</p>
    <a class="btn" href="book.html?course=${c.id}">Book This Course</a></article>`).join(""),
  steps: () => STEPS.map((s, i) => `<li><span class="num">0${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join(""),
  values: () => VALUES.map(v => `<li>${esc(v)}</li>`).join(""),
  faq: () => FAQS.map(f => `<details><summary>${esc(f[0])}</summary><p>${esc(f[1])}</p></details>`).join("")
};

function setupBooking() {
  const form = $("#booking-form"); if (!form) return;
  const sel = $("#course", form);
  sel.innerHTML = `<option value="">Choose a course</option>` + COURSES.map(c => `<option>${esc(c.name)}</option>`).join("");
  const want = new URLSearchParams(location.search).get("course"), match = COURSES.find(c => c.id === want);
  if (match) sel.value = match.name;
  $("#date", form).min = new Date().toISOString().split("T")[0];
  const status = $("#form-status"), btn = $("button[type=submit]", form);
  form.addEventListener("submit", async e => {
    e.preventDefault(); status.className = "status";
    if (SITE.formspreeId.includes("YOUR_")) { status.textContent = "The form is not connected yet. Add your Formspree ID in js/data.js."; status.className = "status err"; return; }
    btn.disabled = true; btn.textContent = "Sending...";
    try {
      const r = await fetch(`https://formspree.io/f/mvkzvakp`, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
      if (!r.ok) throw 0;
      form.hidden = true; $("#success").hidden = false; $("#success").focus();
    } catch { status.textContent = "Something went wrong. Please try again or contact us directly."; status.className = "status err"; btn.disabled = false; btn.textContent = "Send Booking Request"; }
  });
}

function setupGallery() {
  const grid = $("#gallery-grid"); if (!grid) return;
  const items = typeof GALLERY !== "undefined" ? GALLERY.filter(g => g && g.src) : [];
  if (!items.length) { grid.outerHTML = `<div class="card gallery-empty"><h2>Photos coming soon</h2><p>We are adding photos of our learners, certificate days and training. Check back soon.</p></div>`; return; }
  const cats = [...new Set(items.map(g => g.category).filter(Boolean))];
  const filters = $("#gallery-filters");
  if (cats.length > 1) filters.innerHTML = ["All", ...cats].map((c, i) => `<button type="button" class="chip" aria-pressed="${i === 0}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  grid.innerHTML = items.map((g, i) => `<figure class="g-item" data-cat="${esc(g.category || "")}">
    <button type="button" class="g-open" data-i="${i}" aria-label="View larger: ${esc(g.caption || g.alt || "photo")}"><img src="${esc(g.src)}" alt="${esc(g.alt || g.caption || "")}" loading="lazy" decoding="async"></button>
    <figcaption>${esc(g.caption || "")}${g.date ? `<span>${esc(g.date)}</span>` : ""}</figcaption></figure>`).join("");
  grid.querySelectorAll("img").forEach(img => {
    const fig = img.closest(".g-item");
    const mark = () => { if (img.naturalWidth > img.naturalHeight * 1.15) fig.classList.add("wide"); };
    img.complete && img.naturalWidth ? mark() : img.addEventListener("load", mark);
    img.addEventListener("error", () => fig.remove());
  });
  filters.addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    filters.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", c === b));
    grid.querySelectorAll(".g-item").forEach(f => f.hidden = b.dataset.cat !== "All" && f.dataset.cat !== b.dataset.cat);
  });
  // Lightbox
  const box = $("#lightbox"), big = $("#lb-img"), cap = $("#lb-cap");
  let cur = 0, lastFocus = null;
  const visible = () => [...grid.querySelectorAll(".g-item:not([hidden]) .g-open")].map(b => +b.dataset.i);
  const show = i => { cur = i; const g = items[i]; big.src = g.src; big.alt = g.alt || g.caption || ""; cap.textContent = [g.caption, g.date].filter(Boolean).join(" · "); };
  const step = d => { const v = visible(); const p = v.indexOf(cur); show(v[(p + d + v.length) % v.length]); };
  const close = () => { box.hidden = true; document.body.classList.remove("lb-on"); lastFocus && lastFocus.focus(); };
  grid.addEventListener("click", e => { const b = e.target.closest(".g-open"); if (!b) return; lastFocus = b; show(+b.dataset.i); box.hidden = false; document.body.classList.add("lb-on"); $(".lb-close", box).focus(); });
  $(".lb-close", box).onclick = close; $(".lb-prev", box).onclick = () => step(-1); $(".lb-next", box).onclick = () => step(1);
  box.addEventListener("click", e => { if (e.target === box) close(); });
  document.addEventListener("keydown", e => { if (box.hidden) return; if (e.key === "Escape") close(); if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  let x0 = null;
  box.addEventListener("touchstart", e => x0 = e.touches[0].clientX, { passive: true });
  box.addEventListener("touchend", e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1); x0 = null; });
}

renderChrome();
document.querySelectorAll("[data-render]").forEach(el => el.innerHTML = renderers[el.dataset.render]());
setupBooking();
setupGallery();
