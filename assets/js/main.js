
const CONFIG = {
  discordApplicationUrl: "#",
  discordServerUrl: "#",
  contactEmail: "support@caltrans-roleplay.example",
  siteName: "Caltrans Roleplay Department"
};
document.addEventListener("DOMContentLoaded", () => {
  const burger = document.querySelector("[data-burger]");
  const nav = document.querySelector("[data-nav]");
  if (burger && nav) burger.addEventListener("click", () => nav.classList.toggle("open"));
  // Active nav
  const path = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll("[data-nav] a").forEach(a => {
    const href = a.getAttribute("href");
    if (href === path || (path === "" && href === "index.html")) a.classList.add("active");
  });
  // Apply buttons use CONFIG
  document.querySelectorAll("[data-apply]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      if (!CONFIG.discordApplicationUrl || CONFIG.discordApplicationUrl === "#") {
        e.preventDefault();
        const note = document.querySelector("[data-apply-note]");
        if (note) { note.style.display = "block"; note.scrollIntoView({behavior:"smooth", block:"center"}); }
        else alert("Applications open on Discord. Add your Discord application link in assets/js/config.js (discordApplicationUrl).");
      }
    });
    if (CONFIG.discordApplicationUrl && CONFIG.discordApplicationUrl !== "#") btn.setAttribute("href", CONFIG.discordApplicationUrl);
  });
  // District search + filter
  const q = document.querySelector("[data-district-search]");
  const cards = [...document.querySelectorAll("[data-district-card]")];
  const filterBtns = [...document.querySelectorAll("[data-filter]")];
  function applyFilter() {
    const term = (q ? q.value.toLowerCase() : "");
    const active = document.querySelector("[data-filter].active");
    const region = active ? active.dataset.filter : "all";
    cards.forEach(c => {
      const hay = (c.dataset.search || "").toLowerCase();
      const okTerm = !term || hay.includes(term);
      const okRegion = region === "all" || c.dataset.region === region;
      c.style.display = (okTerm && okRegion) ? "" : "none";
    });
    const empty = document.querySelector("[data-district-empty]");
    if (empty) empty.style.display = cards.some(c => c.style.display !== "none") ? "none" : "block";
  }
  if (q) q.addEventListener("input", applyFilter);
  filterBtns.forEach(b => b.addEventListener("click", () => { filterBtns.forEach(x=>x.classList.remove("active")); b.classList.add("active"); applyFilter(); }));
  // Contact form demo
  const form = document.querySelector("[data-contact-form]");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = document.querySelector("[data-contact-success]");
    if (ok) { ok.style.display = "block"; ok.scrollIntoView({behavior:"smooth"}); form.reset(); }
  });
  // Reveal on scroll
  const els = document.querySelectorAll(".card, .policy, .step");
  const io = new IntersectionObserver(entries => entries.forEach(en => { if (en.isIntersecting) { en.target.style.opacity = 1; en.target.style.transform = "none"; } }), {threshold: 0.08});
  els.forEach(el => { el.style.opacity = 0; el.style.transform = "translateY(10px)"; el.style.transition = "opacity .45s, transform .45s"; io.observe(el); });
  // Footer year
  const y = document.querySelector("[data-year]"); if (y) y.textContent = new Date().getFullYear();
});
