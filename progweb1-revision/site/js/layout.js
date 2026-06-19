// ============================================================
// Shared layout: sidebar file-tree + mobile topbar
// ============================================================

const NAV_TREE = [
  {
    folder: "accueil",
    items: [
      { href: "index.html", label: "accueil.web", ext: "web", id: "home" },
    ]
  },
  {
    folder: "resumes/ ", color: "var(--c-web)",
    items: [
      { href: "pages/resume-ch1.html", label: "ch1-intro-web", ext: "web", id: "r1" },
      { href: "pages/resume-ch2.html", label: "ch2-html5", ext: "html", id: "r2" },
      { href: "pages/resume-ch3.html", label: "ch3-css3", ext: "css", id: "r3" },
      { href: "pages/resume-ch4.html", label: "ch4-javascript", ext: "js", id: "r4" },
      { href: "pages/resume-global.html", label: "synthese-module", ext: "md", id: "rg" },
    ]
  },
  {
    folder: "cartes-mentales/",
    items: [
      { href: "pages/mindmap.html", label: "mindmap-module", ext: "web", id: "mm" },
    ]
  },
  {
    folder: "outils-revision/",
    items: [
      { href: "pages/tableaux.html", label: "tableaux-comparatifs", ext: "md", id: "tab" },
      { href: "pages/priorites.html", label: "priorites-examen", ext: "md", id: "pri" },
      { href: "pages/fiche-condensee.html", label: "fiche-A4-finale", ext: "pdf", id: "fc" },
    ]
  },
  {
    folder: "quiz/",
    items: [
      { href: "pages/quiz.html", label: "quiz-100-questions", ext: "js", id: "qz" },
    ]
  },
  {
    folder: "corrections-td/",
    items: [
      { href: "pages/td1.html", label: "td1-fonctionnement-web", ext: "web", id: "td1" },
      { href: "pages/td2.html", label: "td2-html5-partie1", ext: "html", id: "td2" },
      { href: "pages/td3.html", label: "td3-formulaires", ext: "html", id: "td3" },
      { href: "pages/td4.html", label: "td4-css3", ext: "css", id: "td4" },
      { href: "pages/td5.html", label: "td5-javascript-dom", ext: "js", id: "td5" },
    ]
  },
  {
    folder: "examens/",
    items: [
      { href: "pages/examens.html", label: "a-deposer.txt", ext: "pdf", id: "exam" },
    ]
  },
];

function renderSidebar(activeId) {
  const root = document.getElementById('sidebar-root');
  if (!root) return;

  let html = `
    <div class="sidebar-brand">
      <div class="dot-row">
        <span class="dot r"></span><span class="dot y"></span><span class="dot g"></span>
      </div>
      <div class="sidebar-brand-text">progweb1<span>/révision</span></div>
    </div>
  `;

  // depth prefix for nested path-like content
  const isNested = () => location.pathname.includes('/pages/');
  const prefix = isNested() ? '../' : '';

  NAV_TREE.forEach(group => {
    html += `<div class="tree-group">`;
    if (group.folder !== "accueil") {
      html += `
        <div class="tree-folder">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7z"/></svg>
          ${group.folder}
        </div>`;
    }
    group.items.forEach(item => {
      const href = item.href === 'index.html' ? (prefix || './') + 'index.html' : prefix + item.href;
      const active = item.id === activeId ? 'active' : '';
      html += `
        <a class="tree-item ${active}" href="${href}">
          ${item.label}
          <span class="tree-ext ext-${item.ext}">.${item.ext}</span>
        </a>`;
    });
    html += `</div>`;
  });

  root.innerHTML = html;
}

function renderMobileTopbar(title) {
  const root = document.getElementById('mobile-topbar-root');
  if (!root) return;
  root.innerHTML = `
    <div class="flex gap-8" style="align-items:center;">
      <button class="btn" id="mobile-menu-btn" style="padding:8px 10px;">☰</button>
      <strong style="font-family:var(--f-mono); font-size:13px;">${title || 'progweb1'}</strong>
    </div>
  `;
  const btn = document.getElementById('mobile-menu-btn');
  const sidebar = document.getElementById('sidebar-el');
  if (btn && sidebar) {
    btn.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const activeId = document.body.getAttribute('data-active');
  const title = document.body.getAttribute('data-title');
  renderSidebar(activeId);
  renderMobileTopbar(title);
});
