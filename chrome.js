/* Shared chrome — inject nav + footer into [data-nav] / [data-footer] mounts.
   One source of truth for every page. */

const PAGES = [
  { href: "index.html",     label: "Story"    },
  { href: "brand.html",     label: "Brand"    },
  { href: "team.html",      label: "Team"     },
  { href: "channels.html",  label: "Channels" },
  { href: "tools.html",     label: "Tools"    },
  { href: "imagery.html",   label: "Imagery"  },
  { href: "runway.html",    label: "Runway"   },
];

function currentPage() {
  const p = location.pathname.split("/").pop() || "index.html";
  return p === "" ? "index.html" : p;
}

function renderNav() {
  const mount = document.querySelector("[data-nav]");
  if (!mount) return;
  const here = currentPage();
  const links = PAGES.map(p =>
    `<a href="${p.href}"${p.href === here ? ' class="on"' : ''}>${p.label}</a>`
  ).join("");
  mount.innerHTML = `
    <header class="nav">
      <a href="index.html" class="nav-brand" aria-label="eSIMo Design">
        <img src="assets/logo/logo.webp" alt="" class="nav-mark" />
        <span class="nav-wordmark">eSIMo</span>
        <span class="nav-sub">Design</span>
      </a>
      <nav class="nav-links" aria-label="Section navigation">${links}</nav>
      <a href="https://esimo.io" target="_blank" rel="noopener" class="nav-cta">
        esimo.io
        <svg viewBox="0 0 20 20" width="14" height="14" fill="none" aria-hidden="true">
          <path d="M6 4h10v10M6 16 16 4" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </a>
    </header>
  `;
}

function renderFooter() {
  const mount = document.querySelector("[data-footer]");
  if (!mount) return;
  mount.innerHTML = `
    <footer class="site-footer">
      <div class="footer-brand">
        <img src="assets/logo/logo.webp" alt="" class="nav-mark" />
        <div>
          <span class="footer-word">eSIMo Design</span>
          <span class="footer-tag">The onboarding book · v1.0</span>
        </div>
      </div>
      <div class="footer-links">
        <a href="https://esimo.io" target="_blank" rel="noopener">esimo.io</a>
        <a href="https://github.com/helloworldxdwastaken/esimo-website" target="_blank" rel="noopener">GitHub repo</a>
        <a href="https://www.linkedin.com/company/esimo.io" target="_blank" rel="noopener">Company on LinkedIn</a>
        <a href="https://esimo.slack.com/archives/C0BTP5QQ143" target="_blank" rel="noopener">Slack</a>
      </div>
      <p class="footer-note">
        Built from the eSIMo brand as it lives on esimo.io today.
        Update this book when the brand moves — don't let it drift.
      </p>
    </footer>
  `;
}

// Reveal on scroll — one observer for every [data-reveal] on every page
function initReveal() {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }, { threshold: 0.08, rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll("[data-reveal]").forEach(n => io.observe(n));
}

// Nav shrinks to a narrower pill after the user scrolls past the hero fold.
// rAF-throttled so scroll stays smooth on trackpads.
function initNavShrink() {
  const nav = document.querySelector(".nav");
  if (!nav) return;
  let ticking = false;
  const THRESHOLD = 60;
  const update = () => {
    nav.classList.toggle("scrolled", (window.scrollY || 0) > THRESHOLD);
    ticking = false;
  };
  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  update();
}

document.addEventListener("DOMContentLoaded", () => {
  renderNav();
  renderFooter();
  initReveal();
  initNavShrink();
});
