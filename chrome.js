/* Shared chrome — injects the nav and footer into [data-nav] / [data-footer].
   One source of truth for every page. Also wires the checklists and swatches. */

const PAGES = [
  { href: "index.html", label: "Start" },
  { href: "map.html",   label: "Map" },
  { href: "brand.html", label: "Brand" },
  { href: "tools.html", label: "Tools" },
];

/* Footer links live here. Change a value and every page updates. */
const LINKS = {
  linkedin: "https://www.linkedin.com/company/esimo.io/home/",
  trello:   "https://trello.com/b/GsHU2c2j/esimo",
  repo:     "https://github.com/helloworldxdwastaken/esimo-design-onboarding",
  site:     "https://esimo.io",
};

function currentPage() {
  const p = location.pathname.split("/").pop();
  return p === "" ? "index.html" : p;
}

function renderNav() {
  const mount = document.querySelector("[data-nav]");
  if (!mount) return;
  const here = currentPage();
  const links = PAGES.map(p => `<a href="${p.href}"${p.href === here ? ' class="on" aria-current="page"' : ""}>${p.label}</a>`).join("");
  mount.innerHTML = `
    <header class="nav">
      <div class="nav-pill">
        <a href="index.html" class="nav-brand" aria-label="eSIMo Design, home">
          <img src="assets/brand/logo.png" alt="" class="nav-mark" width="40" height="40">
          <span class="nav-word">esimo</span>
          <span class="nav-sub">Design</span>
        </a>
        <nav class="nav-links" aria-label="Sections">${links}</nav>
        <a class="btn btn--dark" href="${LINKS.site}" target="_blank" rel="noopener">esimo.io</a>
      </div>
      <nav class="nav-mobile" aria-label="Sections">${links}</nav>
    </header>`;
}

function renderFooter() {
  const mount = document.querySelector("[data-footer]");
  if (!mount) return;
  mount.innerHTML = `
    <footer class="footer">
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-word">esimo Design</div>
          <nav class="footer-links" aria-label="Links">
            <a href="${LINKS.site}" target="_blank" rel="noopener">esimo.io</a>
            <a href="${LINKS.linkedin}" target="_blank" rel="noopener">LinkedIn</a>
            <a href="${LINKS.repo}" target="_blank" rel="noopener">Onboarding repo</a>
          </nav>
        </div>
        <p>Built from the eSIMo brand as it lives on esimo.io today. Update this book when the brand moves, so it never drifts.</p>
      </div>
    </footer>`;
}

/* Checklist progress is remembered per browser. */
function wireChecks() {
  const boxes = document.querySelectorAll(".check input");
  if (!boxes.length) return;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem("esimo-onboarding-checks") || "{}"); } catch (e) {}
  boxes.forEach(b => {
    b.checked = !!saved[b.id];
    b.addEventListener("change", () => {
      saved[b.id] = b.checked;
      try { localStorage.setItem("esimo-onboarding-checks", JSON.stringify(saved)); } catch (e) {}
    });
  });
}

/* Click a swatch to copy its hex. */
function wireSwatches() {
  document.querySelectorAll(".swatch[data-hex]").forEach(s => {
    s.addEventListener("click", () => {
      const hex = s.dataset.hex;
      const code = s.querySelector("code");
      const done = () => { code.textContent = "Copied"; code.classList.add("copied"); setTimeout(() => { code.textContent = hex; code.classList.remove("copied"); }, 1100); };
      if (navigator.clipboard) navigator.clipboard.writeText(hex).then(done, () => {});
    });
  });
}

/* Resolve data-link="slack" style placeholders from LINKS. */
function wireLinks() {
  document.querySelectorAll("[data-link]").forEach(a => { if (LINKS[a.dataset.link]) a.href = LINKS[a.dataset.link]; });
}

document.documentElement.classList.add("js");
renderNav();
renderFooter();
wireChecks();
wireSwatches();
wireLinks();

/* Reveal cards as they scroll into view, with a short stagger inside each row. */
function wireReveal() {
  const sel = ".tile, .person, .spare, .channel-card, .folder, .route, .tool, .feature, .page-card, .step, .swatch, .note, .card, .how-item, .app-card, .mascot-pair > *, .logo-box, .specimen, .weights, .group > h2, .section h2";
  const els = [...document.querySelectorAll(sel)].filter(e => !e.closest("[data-nav]") && !e.closest("footer"));
  if (!("IntersectionObserver" in window)) { els.forEach(e => e.classList.add("in")); return; }
  els.forEach(e => {
    e.setAttribute("data-reveal", "");
    const sibs = [...e.parentElement.children].filter(x => x.hasAttribute("data-reveal"));
    e.style.setProperty("--d", Math.min(sibs.indexOf(e), 5) * 60 + "ms");
  });
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { const t = en.target; t.classList.add("in"); io.unobserve(t); setTimeout(() => { t.removeAttribute("data-reveal"); t.style.removeProperty("--d"); }, 1100); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
  els.forEach(e => io.observe(e));
}
wireReveal();
