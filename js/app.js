/* ============================================================================
   CINEMATIC INTELLIGENCE — Application Controller
   ============================================================================ */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  var PROFILE = DATA.PROFILE;
  var PROJECTS = DATA.PROJECTS;
  var ARCHITECTURES = DATA.ARCHITECTURES;
  var SKILL_CATEGORIES = DATA.SKILL_CATEGORIES;
  var SKILLS = DATA.SKILLS;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* ── 1. RENDER FLAGSHIPS, SECONDARY, EXPERIENCE & CREDENTIALS ── */
  function renderFlagships() {
    var root = document.getElementById('flagships-list');
    if (!root) return;

    root.innerHTML = PROJECTS.filter(function (p) { return p.tier === 'flagship'; })
      .map(function (p) {
        var first = p.screenshots[0];
        return (
          '<article class="glass-panel flagship-card rv" id="project-' + p.id + '" data-project="' + p.id + '">' +
            '<div class="flagship-grid">' +
              '<div>' +
                '<div class="porder">' + escHtml(p.order) + '</div>' +
                '<h3 class="ptitle">' + escHtml(p.name) + '</h3>' +
                '<p class="psub">' + escHtml(p.subtitle) + '</p>' +
                '<p class="pdesc">' + escHtml(p.summary) + '</p>' +
                '<div class="pmetrics">' +
                  p.metrics.map(function (m) {
                    return '<div class="mbox"><div class="mval">' + escHtml(m.value) + '</div><div class="mlbl">' + escHtml(m.label) + '</div><div class="mctx">' + escHtml(m.context) + '</div></div>';
                  }).join('') +
                '</div>' +
                '<div class="tag-row">' +
                  p.tags.map(function (t) { return '<span class="chip">' + escHtml(t) + '</span>'; }).join('') +
                '</div>' +
                '<div class="pacts">' +
                  '<a class="btn btn-primary btn-sm" href="' + escHtml(p.liveDemoUrl) + '" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>' +
                  '<a class="btn btn-sm" href="' + escHtml(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
                  '<button type="button" class="btn btn-ghost btn-sm" data-open-case="' + p.id + '">View Project</button>' +
                '</div>' +
                (p.liveDemoNote ? '<div class="demo-note">' + escHtml(p.liveDemoNote) + '</div>' : '') +
              '</div>' +
              '<div class="gallery-stage" data-gallery="' + p.id + '">' +
                '<div class="gallery-main" role="button" tabindex="0" data-lightbox-proj="' + p.id + '" aria-label="Zoom ' + escHtml(first.title) + '">' +
                  '<img src="' + escHtml(first.src) + '" alt="' + escHtml(first.title) + '" loading="lazy" decoding="async" width="1360" height="850" />' +
                '</div>' +
                '<div class="gallery-cap">' +
                  '<div><div class="gcap-title" data-gtitle>' + escHtml(first.title) + '</div><div class="gcap-desc" data-gdesc>' + escHtml(first.caption) + '</div></div>' +
                  '<span class="chip chip-accent" data-gtag>' + escHtml(first.tag) + '</span>' +
                '</div>' +
                '<div class="gallery-thumbs" role="group" aria-label="' + escHtml(p.shortName) + ' screenshots">' +
                  p.screenshots.map(function (s, idx) {
                    return '<button type="button" class="gthumb ' + (idx === 0 ? 'is-active' : '') + '" data-gpick="' + p.id + ':' + idx + '" aria-label="View ' + escHtml(s.title) + '"><img src="' + escHtml(s.src) + '" alt="" loading="lazy" decoding="async" /></button>';
                  }).join('') +
                '</div>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      }).join('');
  }

  function renderSecondaryProjects() {
    var root = document.getElementById('secondary-list');
    if (!root) return;

    root.innerHTML = PROJECTS.filter(function (p) { return p.tier === 'secondary'; })
      .map(function (p) {
        var shot = p.screenshots[0];
        var media =
          '<div class="sec-media" role="button" tabindex="0" data-lb-src="' + escHtml(shot.src) + '" data-lb-title="' + escHtml(shot.title) + '" data-lb-cap="' + escHtml(shot.caption) + '" aria-label="Open ' + escHtml(p.shortName) + ' screenshot">' +
            '<img src="' + escHtml(shot.src) + '" alt="' + escHtml(shot.title) + '" loading="lazy" decoding="async" />' +
          '</div>';

        return (
          '<article class="glass-panel secondary-card rv" id="project-' + p.id + '">' +
            '<div class="porder">' + escHtml(p.order) + '</div>' +
            media +
            '<h3>' + escHtml(p.name) + '</h3>' +
            '<p>' + escHtml(p.summary) + '</p>' +
            '<div class="sec-metrics">' +
              p.metrics.map(function (m) {
                return '<div class="mbox"><div class="mval" style="font-size:0.94rem;">' + escHtml(m.value) + '</div><div class="mctx">' + escHtml(m.label) + '</div></div>';
              }).join('') +
            '</div>' +
            '<div class="tag-row">' +
              p.tags.slice(0, 6).map(function (t) { return '<span class="chip">' + escHtml(t) + '</span>'; }).join('') +
            '</div>' +
            '<div class="pacts" style="margin-top:auto;">' +
              '<a class="btn btn-primary btn-sm" href="' + escHtml(p.liveDemoUrl) + '" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>' +
              '<a class="btn btn-sm" href="' + escHtml(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
              '<button type="button" class="btn btn-ghost btn-sm" data-open-case="' + p.id + '">View Project</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');
  }

  function renderExperienceAndCerts() {
    var expRoot = document.getElementById('experience-list');
    if (expRoot) {
      expRoot.innerHTML = PROFILE.experiences.map(function (ex) {
        return (
          '<article class="glass-panel tcard rv">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:baseline;">' +
              '<h3 style="margin:0;font-family:var(--font-display);font-size:1.12rem;">' + escHtml(ex.role) + '</h3>' +
              '<span class="chip chip-accent">' + escHtml(ex.period) + '</span>' +
            '</div>' +
            '<div style="color:var(--ice);font-weight:500;font-size:0.9rem;margin-top:4px;">' + escHtml(ex.org) + ' · ' + escHtml(ex.location) + '</div>' +
            '<ul>' + ex.points.map(function (pt) { return '<li>' + escHtml(pt) + '</li>'; }).join('') + '</ul>' +
            '<div class="tag-row" style="margin-bottom:0;">' + ex.tags.map(function (t) { return '<span class="chip">' + escHtml(t) + '</span>'; }).join('') + '</div>' +
          '</article>'
        );
      }).join('');
    }

    function certCards(kind) {
      return PROFILE.certifications.filter(function (c) { return c.kind === kind; }).map(function (c) {
        return (
          '<button type="button" class="ccrd rv" data-cert-id="' + c.id + '">' +
            '<div class="ccin">' +
              '<div class="cface">' +
                '<img src="' + escHtml(c.image) + '" alt="' + escHtml(c.title) + '" loading="lazy" decoding="async" />' +
                '<div class="cfn"><span class="cfi">' + escHtml(c.badge) + '</span>' + escHtml(c.short) + '</div>' +
              '</div>' +
              '<div class="cback">' +
                '<div class="cbt">' + escHtml(c.title) + '</div>' +
                '<div class="cbs">' + escHtml(c.issuer) + '</div>' +
                '<div class="cbs">' + escHtml(c.detail) + '</div>' +
                '<span class="btn btn-primary btn-sm" style="margin-top:8px;">View Certificate</span>' +
              '</div>' +
            '</div>' +
          '</button>'
        );
      }).join('');
    }

    var proRoot = document.getElementById('pro-certs-list');
    var intRoot = document.getElementById('intern-certs-list');
    if (proRoot) proRoot.innerHTML = certCards('professional');
    if (intRoot) intRoot.innerHTML = certCards('internship');
  }

  /* ── 2. INTERACTIVE ARCHITECTURE EXPLORER ──────────────────── */
  function initArchitectureExplorer() {
    var root = document.getElementById('arch-explorer-root');
    if (!root) return;
    var activeTab = 'ekia';
    var activeNode = ARCHITECTURES.ekia.nodes[0].id;

    function draw() {
      var g = ARCHITECTURES[activeTab];
      var nodeMap = {};
      g.nodes.forEach(function (n) { nodeMap[n.id] = n; });
      var sel = nodeMap[activeNode] || g.nodes[0];

      var w = 154, h = 62;
      var edgesSvg = g.edges.map(function (pair) {
        var a = nodeMap[pair[0]], b = nodeMap[pair[1]];
        if (!a || !b) return '';
        var x1 = a.x + w / 2, y1 = a.y + h / 2;
        var x2 = b.x + w / 2, y2 = b.y + h / 2;
        var cx = (x1 + x2) / 2;
        var d = 'M ' + x1 + ' ' + y1 + ' C ' + cx + ' ' + y1 + ', ' + cx + ' ' + y2 + ', ' + x2 + ' ' + y2;
        return '<path class="arch-edge-line" d="' + d + '" /><path class="arch-edge-pulse" d="' + d + '" />';
      }).join('');

      var nodesSvg = g.nodes.map(function (n) {
        return (
          '<g class="arch-node-btn ' + (n.id === sel.id ? 'is-active' : '') + '" data-arch-node="' + n.id + '">' +
            '<rect class="arch-node-box" x="' + n.x + '" y="' + n.y + '" width="' + w + '" height="' + h + '" rx="12" />' +
            '<text x="' + (n.x + 12) + '" y="' + (n.y + 26) + '" fill="#eef2f8" font-size="12.5" font-weight="700" font-family="Space Grotesk, sans-serif">' + escHtml(n.label) + '</text>' +
            '<text x="' + (n.x + 12) + '" y="' + (n.y + 44) + '" fill="#a3acb9" font-size="10" font-family="IBM Plex Mono, monospace">' + escHtml(n.sub) + '</text>' +
          '</g>'
        );
      }).join('');

      root.innerHTML =
        '<div class="arch-top">' +
          '<div>' +
            '<h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.18rem;">' + escHtml(g.title) + '</h3>' +
            '<p style="margin:0;font-size:0.86rem;color:var(--text-secondary);">' + escHtml(g.subtitle) + '</p>' +
          '</div>' +
          '<div class="tab-group" role="tablist" aria-label="Select flagship architecture">' +
            '<button type="button" class="tab-btn" role="tab" aria-selected="' + (activeTab === 'ekia') + '" data-arch-tab="ekia">EKIA (Hybrid RAG + LangGraph)</button>' +
            '<button type="button" class="tab-btn" role="tab" aria-selected="' + (activeTab === 'predictiq') + '" data-arch-tab="predictiq">PredictIQ (MLOps + BI + IaC)</button>' +
          '</div>' +
        '</div>' +
        '<div class="arch-flow"><strong>Flow:</strong> ' + escHtml(g.flow) + '</div>' +
        '<div class="arch-layout">' +
          '<div class="arch-canvas-wrap" tabindex="0" role="region" aria-label="Interactive architecture diagram">' +
            '<svg class="arch-svg" viewBox="0 0 1080 265" aria-hidden="true">' + edgesSvg + nodesSvg + '</svg>' +
          '</div>' +
          '<aside class="arch-inspector" aria-live="polite">' +
            '<span class="chip chip-accent" style="align-self:flex-start;">' + escHtml(sel.ref) + '</span>' +
            '<h4 style="margin:0;font-family:var(--font-display);font-size:1.08rem;">' + escHtml(sel.label) + '</h4>' +
            '<p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">' + escHtml(sel.desc) + '</p>' +
            '<div class="tag-row" style="margin-bottom:0;">' + sel.tech.map(function (t) { return '<span class="chip">' + escHtml(t) + '</span>'; }).join('') + '</div>' +
          '</aside>' +
        '</div>' +
        '<div class="arch-steps" aria-label="Pipeline step selector">' +
          g.nodes.map(function (n, idx) {
            return '<button type="button" class="arch-step-btn ' + (n.id === sel.id ? 'is-active' : '') + '" data-arch-node="' + n.id + '"><strong>' + (idx + 1) + '. ' + escHtml(n.label) + '</strong><span>' + escHtml(n.sub) + '</span></button>';
          }).join('') +
        '</div>';

      root.querySelectorAll('[data-arch-tab]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var next = btn.getAttribute('data-arch-tab');
          if (next && next !== activeTab) {
            activeTab = next;
            activeNode = ARCHITECTURES[next].nodes[0].id;
            draw();
          }
        });
      });

      root.querySelectorAll('[data-arch-node]').forEach(function (el) {
        el.addEventListener('click', function () {
          var nid = el.getAttribute('data-arch-node');
          if (nid && nid !== activeNode) {
            activeNode = nid;
            draw();
          }
        });
      });
    }

    draw();
  }

  /* ── 3. TECHNOLOGY INTELLIGENCE UNIVERSE ───────────────────── */
  function initTechUniverse() {
    var root = document.getElementById('tech-universe-root');
    if (!root) return;
    var activeCat = 'all';
    var activeSkillId = SKILLS[0].id;

    function draw() {
      var list = activeCat === 'all' ? SKILLS : SKILLS.filter(function (s) { return s.cat === activeCat; });
      var active = list.find(function (s) { return s.id === activeSkillId; }) || list[0] || SKILLS[0];
      var catMeta = SKILL_CATEGORIES.find(function (c) { return c.id === active.cat; });

      root.innerHTML =
        '<div class="skills-toolbar" role="group" aria-label="Filter technologies by category">' +
          SKILL_CATEGORIES.map(function (c) {
            return '<button type="button" class="cat-pill" data-scat="' + c.id + '" aria-pressed="' + (activeCat === c.id) + '">' + escHtml(c.label) + '</button>';
          }).join('') +
        '</div>' +
        '<div class="skills-layout">' +
          '<div class="skills-matrix" role="group" aria-label="Technology capabilities">' +
            list.map(function (s) {
              var cm = SKILL_CATEGORIES.find(function (c) { return c.id === s.cat; });
              return (
                '<button type="button" class="skill-btn ' + (s.id === active.id ? 'is-active' : '') + '" data-sid="' + s.id + '" aria-pressed="' + (s.id === active.id) + '">' +
                  '<div class="skill-cat">' + escHtml(cm ? cm.label : s.cat) + '</div>' +
                  '<div class="skill-name">' + escHtml(s.name) + '</div>' +
                  '<div class="skill-cnt">' + s.projects.length + ' verified application' + (s.projects.length === 1 ? '' : 's') + '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<aside class="glass-panel skill-detail" aria-live="polite">' +
            '<span class="chip chip-accent">' + escHtml(catMeta ? catMeta.label : active.cat) + '</span>' +
            '<h3 style="margin:10px 0 8px;font-family:var(--font-display);font-size:1.18rem;">' + escHtml(active.name) + '</h3>' +
            '<p style="margin:0 0 14px;font-size:0.9rem;color:var(--text-secondary);">' + escHtml(active.summary) + '</p>' +
            '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">Used In</div>' +
            '<div class="tag-row">' + active.projects.map(function (p) { return '<span class="chip chip-accent">' + escHtml(p) + '</span>'; }).join('') + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--text-muted);text-transform:uppercase;margin-bottom:8px;">Related Technologies</div>' +
            '<div class="tag-row" style="margin-bottom:0;">' +
              active.related.map(function (rid) {
                var rel = SKILLS.find(function (x) { return x.id === rid; });
                return rel ? '<button type="button" class="chip" data-sjump="' + rel.id + '" style="cursor:pointer;">' + escHtml(rel.name) + '</button>' : '';
              }).join('') +
            '</div>' +
          '</aside>' +
        '</div>';

      root.querySelectorAll('[data-scat]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = btn.getAttribute('data-scat') || 'all';
          var first = activeCat === 'all' ? SKILLS[0] : SKILLS.find(function (s) { return s.cat === activeCat; });
          if (first) activeSkillId = first.id;
          draw();
        });
      });
      root.querySelectorAll('[data-sid]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeSkillId = btn.getAttribute('data-sid') || activeSkillId;
          draw();
        });
      });
      root.querySelectorAll('[data-sjump]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeCat = 'all';
          activeSkillId = btn.getAttribute('data-sjump') || activeSkillId;
          draw();
        });
      });
    }

    draw();
  }

  /* ── 4. MODALS: LIGHTBOX, CASE STUDY & RECRUITER QUICK VIEW ── */
  function initModals() {
    var lb = document.getElementById('lightbox-modal');
    var lbImg = document.getElementById('lightbox-img');
    var lbTitle = document.getElementById('lightbox-title');
    var lbCap = document.getElementById('lightbox-caption');
    var lbClose = document.getElementById('lightbox-close-btn');

    var cs = document.getElementById('case-study-modal');
    var csBody = document.getElementById('case-study-content');

    var qv = document.getElementById('quickview-modal');
    var qvBody = document.getElementById('quickview-content');

    var activeShots = {};

    function closeAll() {
      [lb, cs, qv].forEach(function (el) { if (el) el.hidden = true; });
      if (lbImg) lbImg.removeAttribute('src');
      document.body.style.overflow = '';
    }

    function openLightbox(src, title, cap) {
      if (!lb || !lbImg) return;
      lbImg.src = src;
      lbImg.alt = title;
      if (lbTitle) lbTitle.textContent = title;
      if (lbCap) lbCap.textContent = cap;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      if (lbClose) lbClose.focus();
    }

    function openCaseStudy(pid) {
      var p = PROJECTS.find(function (x) { return x.id === pid; });
      if (!p || !cs || !csBody) return;
      csBody.innerHTML =
        '<div class="modal-head">' +
          '<div>' +
            '<div class="porder">' + escHtml(p.order) + '</div>' +
            '<h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.3rem;">' + escHtml(p.name) + '</h3>' +
            '<p style="margin:0;color:var(--ice);font-size:0.9rem;">' + escHtml(p.subtitle) + '</p>' +
          '</div>' +
          '<button type="button" class="modal-close" id="cs-close-btn" aria-label="Close case study">✕</button>' +
        '</div>' +
        '<p style="color:var(--text-secondary);margin-top:0;">' + escHtml(p.summary) + '</p>' +
        '<h4 style="margin:16px 0 8px;font-family:var(--font-display);">Engineering Highlights</h4>' +
        '<ul style="margin:0 0 14px;padding-left:18px;color:var(--text-secondary);font-size:0.9rem;">' +
          p.caseStudy.highlights.map(function (h) { return '<li style="margin-bottom:6px;">' + escHtml(h) + '</li>'; }).join('') +
        '</ul>' +
        '<h4 style="margin:14px 0 6px;font-family:var(--font-display);">Evaluation &amp; Verification Scope</h4>' +
        '<p style="margin:0 0 14px;font-size:0.88rem;color:var(--text-secondary);">' + escHtml(p.caseStudy.evalScope) + '</p>' +
        '<pre class="code-block"><code>' + escHtml(p.caseStudy.code) + '</code></pre>' +
        '<div class="pacts" style="margin-top:18px;">' +
          '<a class="btn btn-primary btn-sm" href="' + escHtml(p.liveDemoUrl) + '" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>' +
          '<a class="btn btn-sm" href="' + escHtml(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>' +
          (p.apiDocsUrl ? '<a class="btn btn-ghost btn-sm" href="' + escHtml(p.apiDocsUrl) + '" target="_blank" rel="noopener noreferrer">API Docs ↗</a>' : '') +
        '</div>';

      cs.hidden = false;
      document.body.style.overflow = 'hidden';
      var cbtn = document.getElementById('cs-close-btn');
      if (cbtn) { cbtn.addEventListener('click', closeAll); cbtn.focus(); }
    }

    function openQuickView() {
      if (!qv || !qvBody) return;
      var proCerts = PROFILE.certifications.filter(function (c) { return c.kind === 'professional'; });
      qvBody.innerHTML =
        '<div class="modal-head">' +
          '<div>' +
            '<span class="chip chip-accent" style="margin-bottom:8px;">Recruiter Quick View</span>' +
            '<h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.35rem;">' + escHtml(PROFILE.name) + '</h3>' +
            '<p style="margin:0;color:var(--ice);font-size:0.9rem;">' + escHtml(PROFILE.headline) + '</p>' +
          '</div>' +
          '<button type="button" class="modal-close" id="qv-close-btn" aria-label="Close quick view">✕</button>' +
        '</div>' +
        '<p style="margin:0 0 14px;color:var(--text-secondary);font-size:0.92rem;">' + escHtml(PROFILE.intro) + '</p>' +
        '<div class="pacts" style="margin-bottom:18px;">' +
          '<button type="button" class="btn btn-primary btn-sm" id="qv-print-btn">Print / Save Summary PDF</button>' +
          '<a class="btn btn-sm" href="' + escHtml(PROFILE.github) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
          '<a class="btn btn-sm" href="' + escHtml(PROFILE.linkedin) + '" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>' +
          '<a class="btn btn-sm" href="mailto:' + escHtml(PROFILE.email) + '">Email</a>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:16px;">' +
          '<div class="mbox"><div class="mlbl">Education</div><strong>' + escHtml(PROFILE.education.degree) + '</strong><div class="mctx">' + escHtml(PROFILE.education.institution) + ' · CGPA ' + escHtml(PROFILE.education.cgpa) + '</div></div>' +
          '<div class="mbox"><div class="mlbl">Certifications</div><div class="mctx">' + proCerts.map(function (c) { return escHtml(c.title); }).join(' · ') + '</div></div>' +
        '</div>' +
        '<h4 style="margin:12px 0 8px;font-family:var(--font-display);">5 Engineering Projects</h4>' +
        PROJECTS.map(function (p) {
          return '<div class="mbox" style="margin-bottom:8px;display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center;">' +
            '<div><strong>' + escHtml(p.name) + '</strong><div class="mctx">' + escHtml(p.subtitle) + '</div></div>' +
            '<div style="display:flex;gap:6px;"><a class="chip chip-accent" href="' + escHtml(p.liveDemoUrl) + '" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>' +
            '<a class="chip" href="' + escHtml(p.githubUrl) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
            '</div></div>';
        }).join('');

      qv.hidden = false;
      document.body.style.overflow = 'hidden';
      var qclose = document.getElementById('qv-close-btn');
      var qprint = document.getElementById('qv-print-btn');
      if (qclose) { qclose.addEventListener('click', closeAll); qclose.focus(); }
      if (qprint) qprint.addEventListener('click', function () { window.print(); });
    }

    document.querySelectorAll('[data-gpick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = (btn.getAttribute('data-gpick') || '').split(':');
        var pid = parts[0], idx = Number(parts[1]);
        var proj = PROJECTS.find(function (x) { return x.id === pid; });
        var shot = proj && proj.screenshots[idx];
        if (!proj || !shot) return;
        activeShots[pid] = idx;
        var st = document.querySelector('[data-gallery="' + pid + '"]');
        if (!st) return;
        var img = st.querySelector('.gallery-main img');
        if (img) { img.src = shot.src; img.alt = shot.title; }
        var gt = st.querySelector('[data-gtitle]'); if (gt) gt.textContent = shot.title;
        var gd = st.querySelector('[data-gdesc]'); if (gd) gd.textContent = shot.caption;
        var tg = st.querySelector('[data-gtag]'); if (tg) tg.textContent = shot.tag;
        st.querySelectorAll('.gthumb').forEach(function (b, i) { b.classList.toggle('is-active', i === idx); });
      });
    });

    document.querySelectorAll('[data-lightbox-proj]').forEach(function (el) {
      function open() {
        var pid = el.getAttribute('data-lightbox-proj');
        var proj = PROJECTS.find(function (x) { return x.id === pid; });
        var shot = proj && proj.screenshots[activeShots[pid] || 0];
        if (shot) openLightbox(shot.src, shot.title, shot.caption);
      }
      el.addEventListener('click', open);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });

    document.querySelectorAll('[data-lb-src]').forEach(function (el) {
      function open() {
        openLightbox(el.getAttribute('data-lb-src'), el.getAttribute('data-lb-title'), el.getAttribute('data-lb-cap'));
      }
      el.addEventListener('click', open);
      el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); } });
    });

    document.querySelectorAll('[data-open-case]').forEach(function (btn) {
      btn.addEventListener('click', function () { openCaseStudy(btn.getAttribute('data-open-case')); });
    });

    document.querySelectorAll('[data-cert-id]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var c = PROFILE.certifications.find(function (x) { return x.id === btn.getAttribute('data-cert-id'); });
        if (c) openLightbox(c.image, c.title, c.issuer + ' · ' + c.detail);
      });
    });

    if (lbClose) lbClose.addEventListener('click', closeAll);
    [lb, cs, qv].forEach(function (el) {
      if (el) el.addEventListener('click', function (e) { if (e.target === el) closeAll(); });
    });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeAll(); });

    ['quickview-trigger', 'hero-quickview-btn', 'mobile-quickview-trigger'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () {
        var dr = document.getElementById('mobile-drawer'); if (dr) dr.hidden = true;
        openQuickView();
      });
    });

    return { openCaseStudy: openCaseStudy, openQuickView: openQuickView };
  }

  /* ── 5. COMMAND PALETTE (Ctrl+K / Cmd+K / '/') ──────────────── */
  function initCmdk(modals, kaiApi) {
    var modal = document.getElementById('cmdk-modal');
    var input = document.getElementById('cmdk-input');
    var list = document.getElementById('cmdk-list');
    var closeBtn = document.getElementById('cmdk-close');
    if (!modal || !input || !list) return;

    var cmds = [
      { g: 'Navigate', l: 'Hero Overview', d: 'Top of portfolio', run: function () { jump('#hero'); } },
      { g: 'Navigate', l: 'Flagships (PredictIQ & EKIA)', d: 'Screenshots, benchmarks & live demos', run: function () { jump('#flagships'); } },
      { g: 'Navigate', l: 'Secondary Engineering Systems', d: 'AI Support, ServiceNow, P2P & Payroll', run: function () { jump('#secondary-projects'); } },
      { g: 'Navigate', l: 'Architecture Explorer', d: 'Interactive EKIA & PredictIQ pipelines', run: function () { jump('#architecture'); } },
      { g: 'Navigate', l: 'Technology Universe', d: '12 domains mapped to verified projects', run: function () { jump('#skills'); } },
      { g: 'Navigate', l: 'Experience & Certifications', d: 'EXCELR, CSEDGE, CAD, CSA, NPTEL', run: function () { jump('#certs'); } },
      { g: 'Navigate', l: 'Contact', d: PROFILE.email, run: function () { jump('#contact'); } },

      { g: 'Actions', l: 'Recruiter Quick View / Print Summary', d: 'Fast summary + Save PDF', run: function () { modals.openQuickView(); } },
      { g: 'Actions', l: 'Ask KAI Portfolio Assistant', d: 'Explore projects & skills', run: function () { kaiApi.open(); } },
      { g: 'Actions', l: 'Toggle Theme (Dark / Light)', d: 'Switch Cinematic / Enterprise surface', run: toggleTheme },
      { g: 'Actions', l: 'Open GitHub Profile', d: 'github.com/kamalpraneeth', run: function () { window.open(PROFILE.github, '_blank', 'noopener,noreferrer'); } },
      { g: 'Actions', l: 'Open LinkedIn Profile', d: 'Professional profile', run: function () { window.open(PROFILE.linkedin, '_blank', 'noopener,noreferrer'); } },

      { g: 'Live Demos', l: 'PredictIQ Live Demo', d: 'predictiq-cloud-analytics.onrender.com', run: function () { window.open('https://predictiq-cloud-analytics.onrender.com', '_blank', 'noopener,noreferrer'); } },
      { g: 'Live Demos', l: 'EKIA Live Demo', d: 'enterprise-knowledge-intelligence-a.vercel.app', run: function () { window.open('https://enterprise-knowledge-intelligence-a.vercel.app', '_blank', 'noopener,noreferrer'); } },
      { g: 'Live Demos', l: 'AI Support Platform Live Demo', d: 'ai-support-platform-2xnp.onrender.com', run: function () { window.open('https://ai-support-platform-2xnp.onrender.com', '_blank', 'noopener,noreferrer'); } },
      { g: 'Live Demos', l: 'ServiceNow AIOps Live Demo', d: 'enterprise-ai-servicenow-platform.vercel.app', run: function () { window.open('https://enterprise-ai-servicenow-platform.vercel.app', '_blank', 'noopener,noreferrer'); } },
      { g: 'Live Demos', l: 'P2P & Payroll Live Demo', d: 'p2p-payroll-platform.vercel.app', run: function () { window.open('https://p2p-payroll-platform.vercel.app', '_blank', 'noopener,noreferrer'); } },
      { g: 'Live Demos', l: 'EKIA Backend API Docs', d: 'ekia-backend.onrender.com/docs', run: function () { window.open('https://ekia-backend.onrender.com/docs', '_blank', 'noopener,noreferrer'); } },
    ].concat(
      PROJECTS.map(function (p) {
        return { g: 'Case Studies', l: p.shortName, d: p.subtitle, run: function () { modals.openCaseStudy(p.id); } };
      })
    );

    var filtered = cmds;
    var active = 0;

    function jump(hash) {
      var t = document.querySelector(hash);
      if (t) t.scrollIntoView({ behavior: RM ? 'auto' : 'smooth' });
    }

    function render(q) {
      var ql = (q || '').trim().toLowerCase();
      filtered = ql ? cmds.filter(function (c) { return (c.l + ' ' + c.d + ' ' + c.g).toLowerCase().indexOf(ql) !== -1; }) : cmds;
      active = 0;
      if (!filtered.length) {
        list.innerHTML = '<div style="padding:16px;color:var(--text-muted);font-size:0.88rem;">No matching command found.</div>';
        return;
      }
      var lastG = '';
      list.innerHTML = filtered.map(function (c, i) {
        var head = c.g !== lastG ? '<div class="csec">' + escHtml(c.g) + '</div>' : '';
        lastG = c.g;
        return head + '<button type="button" class="citem ' + (i === 0 ? 'a' : '') + '" data-cidx="' + i + '" role="option"><span><strong style="display:block;font-size:0.88rem;">' + escHtml(c.l) + '</strong><span style="font-size:0.76rem;color:var(--text-muted);">' + escHtml(c.d) + '</span></span><span class="nav-kbd">↵</span></button>';
      }).join('');
      list.querySelectorAll('[data-cidx]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = filtered[Number(b.getAttribute('data-cidx'))];
          close();
          if (item) item.run();
        });
      });
    }

    function open() {
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      input.value = '';
      render('');
      requestAnimationFrame(function () { input.focus(); });
    }
    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
    }

    input.addEventListener('input', function () { render(input.value); });
    input.addEventListener('keydown', function (e) {
      var items = list.querySelectorAll('.citem');
      if (!items.length) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); active = (active + 1) % items.length; }
      else if (e.key === 'ArrowUp') { e.preventDefault(); active = (active - 1 + items.length) % items.length; }
      else if (e.key === 'Enter') { e.preventDefault(); var cmd = filtered[active]; close(); if (cmd) cmd.run(); return; }
      else return;
      items.forEach(function (el, i) { el.classList.toggle('a', i === active); });
      items[active].scrollIntoView({ block: 'nearest' });
    });

    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); if (modal.hidden) open(); else close(); }
      else if (e.key === '/' && ['INPUT', 'TEXTAREA'].indexOf(document.activeElement.tagName) === -1) { e.preventDefault(); open(); }
      else if (e.key === 'Escape' && !modal.hidden) close();
    });

    modal.addEventListener('click', function (e) { if (e.target === modal) close(); });
    if (closeBtn) closeBtn.addEventListener('click', close);
    ['cmdk-trigger', 'mobile-cmdk-trigger'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener('click', function () {
        var dr = document.getElementById('mobile-drawer'); if (dr) dr.hidden = true;
        open();
      });
    });
  }

  /* ── 6. KAI PORTFOLIO ASSISTANT ────────────────────────────── */
  function resolveKaiReply(raw) {
    var q = (raw || '').trim().toLowerCase();
    if (!q) return { text: 'Ask about PredictIQ, EKIA, Generative AI, Power BI, AWS/Terraform, internships, certifications, or contact details.' };

    if (q.indexOf('ekia') !== -1 || q.indexOf('langgraph') !== -1 || q.indexOf('rag') !== -1) {
      return {
        text: 'EKIA (Enterprise Knowledge Intelligence Assistant) pairs 768-dim Google Gemini embeddings and PostgreSQL 16 pgvector HNSW + GIN Full-Text Search with Reciprocal Rank Fusion, a 6-node LangGraph StateGraph with HITL approvals, 4-tier document ACLs, and Groq openai/gpt-oss-120b (qwen/qwen3.8-27b 429 fallback). Independent v3_unseen benchmark: 100% pass rate (15/15), 100% retrieval hit rate, 100% citation validity, 83/83 Pytest tests (88% coverage), 9/9 live Playwright journeys, and 3/3 CI jobs.',
        links: [
          { label: 'Jump to EKIA', href: '#project-ekia' },
          { label: 'Live Demo ↗', href: 'https://enterprise-knowledge-intelligence-a.vercel.app', ext: true },
          { label: 'API Docs ↗', href: 'https://ekia-backend.onrender.com/docs', ext: true },
        ],
      };
    }

    if (q.indexOf('predictiq') !== -1 || q.indexOf('aws') !== -1 || q.indexOf('terraform') !== -1 || q.indexOf('power bi') !== -1 || q.indexOf('shap') !== -1) {
      return {
        text: 'PredictIQ combines churn prediction (XGBoost 0.8391 test ROC-AUC on IBM Telco), 5-model sales forecasting, RFM K-Means segmentation, Isolation Forest anomaly detection (WDBC 0.9318 ROC-AUC), SHAP explainability, a 5-page Power BI Desktop semantic model (62 DAX measures), MLflow registry, Evidently drift monitoring, pgvector RAG + NL-to-SQL, Terraform AWS verification (39 resources verified & torn down + LocalStack CI), and kind/Helm Kubernetes CI.',
        links: [
          { label: 'Jump to PredictIQ', href: '#project-predictiq' },
          { label: 'Live Demo ↗', href: 'https://predictiq-cloud-analytics.onrender.com', ext: true },
        ],
      };
    }

    if (q.indexOf('live') !== -1 || q.indexOf('demo') !== -1) {
      return {
        text: 'All five projects have verified live demos opening in a new tab: PredictIQ, EKIA, AI Customer Support Platform, Enterprise AI ServiceNow Operations Portal, and P2P & Payroll Platform.',
        links: [
          { label: 'PredictIQ ↗', href: 'https://predictiq-cloud-analytics.onrender.com', ext: true },
          { label: 'EKIA ↗', href: 'https://enterprise-knowledge-intelligence-a.vercel.app', ext: true },
          { label: 'AI Support ↗', href: 'https://ai-support-platform-2xnp.onrender.com', ext: true },
          { label: 'ServiceNow ↗', href: 'https://enterprise-ai-servicenow-platform.vercel.app', ext: true },
          { label: 'P2P & Payroll ↗', href: 'https://p2p-payroll-platform.vercel.app', ext: true },
        ],
      };
    }

    if (q.indexOf('project') !== -1 || q.indexOf('strongest') !== -1 || q.indexOf('stack') !== -1) {
      return {
        text: 'The portfolio showcases 5 engineering systems led by two flagships—PredictIQ and EKIA—alongside AI Customer Support Platform, Enterprise AI ServiceNow Operations Portal, and P2P & Payroll Platform (Spring Boot 3.x + React 19).',
        links: [
          { label: 'Flagship Systems', href: '#flagships' },
          { label: 'Secondary Projects', href: '#secondary-projects' },
        ],
      };
    }

    if (q.indexOf('cert') !== -1 || q.indexOf('servicenow') !== -1 || q.indexOf('education') !== -1 || q.indexOf('intern') !== -1 || q.indexOf('experience') !== -1) {
      return {
        text: 'Education: B.Tech CSE (AI & ML), JNTUK — Ramachandra College of Engineering (April 2026, CGPA 8.1/10). Internships: AI/ML Virtual Intern at EXCELR (APSCHE), Jun–Aug 2024; Web Development Intern at CSEDGE, May–Jun 2024. Certifications: ServiceNow CAD, ServiceNow CSA, and NPTEL Introduction to Machine Learning (IIT Kharagpur).',
        links: [{ label: 'Experience & Certs', href: '#certs' }],
      };
    }

    if (q.indexOf('contact') !== -1 || q.indexOf('email') !== -1 || q.indexOf('resume') !== -1 || q.indexOf('hire') !== -1) {
      return {
        text: 'Contact Kamal at ' + PROFILE.email + ' or ' + PROFILE.phone + '. Open Recruiter Quick View in the navigation bar to print/save a structured summary PDF.',
        links: [
          { label: 'Contact Section', href: '#contact' },
          { label: 'GitHub ↗', href: PROFILE.github, ext: true },
          { label: 'LinkedIn ↗', href: PROFILE.linkedin, ext: true },
        ],
      };
    }

    return {
      text: "I'm KAI, a deterministic portfolio guide grounded in Kamal's verified repositories and credentials. Try asking about PredictIQ, EKIA, live demos, Power BI, AWS/Terraform, certifications, or contact info.",
      links: [
        { label: 'Flagships', href: '#flagships' },
        { label: 'Architecture', href: '#architecture' },
      ],
    };
  }

  function initKai() {
    var fab = document.getElementById('ctoggle');
    var win = document.getElementById('cwin');
    var closeBtn = document.getElementById('cclose');
    var msgs = document.getElementById('cmsgs');
    var chips = document.getElementById('chips2');
    var inp = document.getElementById('cin');
    var send = document.getElementById('csend');
    if (!fab || !win || !msgs || !inp) return { open: function () {} };

    function addMsg(reply, role) {
      var div = document.createElement('div');
      div.className = 'msg ' + role;
      var txt = document.createElement('div');
      txt.textContent = reply.text;
      div.appendChild(txt);
      if (reply.links && reply.links.length) {
        var row = document.createElement('div');
        row.className = 'kai-links';
        reply.links.forEach(function (lnk) {
          var a = document.createElement('a');
          a.className = 'chip chip-accent';
          a.textContent = lnk.label;
          a.href = lnk.href;
          if (lnk.ext) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          row.appendChild(a);
        });
        div.appendChild(row);
      }
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    }

    function ask(q) {
      addMsg({ text: q }, 'user');
      addMsg(resolveKaiReply(q), 'bot');
    }

    if (chips) {
      ['Strongest AI projects', 'Explain EKIA', 'PredictIQ & AWS', 'Power BI experience', 'Live demos'].forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'chip2'; b.textContent = label;
        b.addEventListener('click', function () { ask(label); });
        chips.appendChild(b);
      });
    }

    function open() {
      win.hidden = false;
      fab.setAttribute('aria-expanded', 'true');
      if (!msgs.children.length) {
        addMsg({ text: "Hi, I'm KAI — Kamal's verified portfolio assistant. Ask about PredictIQ, EKIA, architectures, certifications, or contact details." }, 'bot');
      }
      requestAnimationFrame(function () { inp.focus(); });
    }
    function close() {
      win.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
    }

    fab.addEventListener('click', function () { if (win.hidden) open(); else close(); });
    if (closeBtn) closeBtn.addEventListener('click', close);
    if (send) send.addEventListener('click', function () { var v = inp.value.trim(); if (v) { inp.value = ''; ask(v); } });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var v = inp.value.trim(); if (v) { inp.value = ''; ask(v); } } });

    return { open: open };
  }

  /* ── 7. THEME, NAVIGATION, MOTION & CONTACT ────────────────── */
  function toggleTheme() {
    var html = document.documentElement;
    var isEnt = html.getAttribute('data-theme') === 'ent';
    html.setAttribute('data-theme', isEnt ? '' : 'ent');
    var btn = document.getElementById('thbtn');
    if (btn) btn.textContent = isEnt ? '☀' : '☾';
  }

  function initChromeAndMotion() {
    var nav = document.getElementById('nav');
    var spf = document.getElementById('spf');
    var stb = document.getElementById('stb');
    var thbtn = document.getElementById('thbtn');
    var mbtn = document.getElementById('mobile-menu-btn');
    var mdrawer = document.getElementById('mobile-drawer');

    if (thbtn) thbtn.addEventListener('click', toggleTheme);

    function onScroll() {
      var y = window.scrollY;
      if (nav) nav.classList.toggle('sc', y > 24);
      if (stb) stb.classList.toggle('v', y > 520);
      if (spf) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        spf.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0).toFixed(1) + '%';
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    if (stb) stb.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' }); });

    if (mbtn && mdrawer) {
      mbtn.addEventListener('click', function () {
        var nextHidden = !mdrawer.hidden;
        mdrawer.hidden = nextHidden;
        mbtn.setAttribute('aria-expanded', String(!nextHidden));
        document.body.style.overflow = nextHidden ? '' : 'hidden';
      });
      mdrawer.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mdrawer.hidden = true;
          mbtn.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = '';
        });
      });
    }

    if (!RM) {
      document.documentElement.classList.add('js-motion');
      var seen = false;
      try { seen = sessionStorage.getItem('bkp_seen_v3') === '1'; } catch (_e) {}
      if (!seen && window.gsap) {
        window.gsap.fromTo(
          '[data-hero-enter]',
          { y: 16, opacity: 0.01 },
          { y: 0, opacity: 1, duration: 0.65, stagger: 0.07, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
        try { sessionStorage.setItem('bkp_seen_v3', '1'); } catch (_e) {}
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('v'); io.unobserve(en.target); }
        });
      }, { threshold: 0.07, rootMargin: '0px 0px -6% 0px' });
      document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
      window.__observeReveals = function () {
        document.querySelectorAll('.rv:not(.v)').forEach(function (el) { io.observe(el); });
      };

      var hero = document.getElementById('hero');
      if (hero && window.matchMedia('(pointer: fine)').matches) {
        hero.addEventListener('pointermove', function (e) {
          var r = hero.getBoundingClientRect();
          hero.style.setProperty('--mx', (((e.clientX - r.left) / Math.max(1, r.width)) * 100).toFixed(1) + '%');
          hero.style.setProperty('--my', (((e.clientY - r.top) / Math.max(1, r.height)) * 100).toFixed(1) + '%');
        }, { passive: true });
      }
      if (window.gsap && window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('[data-magnetic]').forEach(function (b) {
          var mx = window.gsap.quickTo(b, 'x', { duration: 0.35, ease: 'power3.out' });
          var my = window.gsap.quickTo(b, 'y', { duration: 0.35, ease: 'power3.out' });
          b.addEventListener('pointermove', function (e) {
            var r = b.getBoundingClientRect();
            mx((e.clientX - r.left - r.width / 2) * 0.2);
            my((e.clientY - r.top - r.height / 2) * 0.2);
          });
          b.addEventListener('pointerleave', function () { mx(0); my(0); });
        });
      }
    } else {
      document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('v'); });
      var heroVid = document.getElementById('hero-photo');
      if (heroVid && heroVid.pause) heroVid.pause();
    }
  }

  function initContact() {
    var copyBtn = document.getElementById('copy-email-btn');
    var copyLbl = document.getElementById('copy-email-status');
    var form = document.getElementById('cform');
    var fb = document.getElementById('fsucc');

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(PROFILE.email).then(function () {
            if (copyLbl) copyLbl.textContent = 'Copied';
            setTimeout(function () { if (copyLbl) copyLbl.textContent = 'Copy'; }, 2200);
          }).catch(function () {});
        }
      });
    }

    if (form && fb) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        fb.classList.remove('err');
        var name = (document.getElementById('cname') || {}).value || '';
        var email = (document.getElementById('cemail') || {}).value || '';
        var subj = (document.getElementById('csubj') || {}).value || 'Portfolio Contact';
        var msg = (document.getElementById('cmsg') || {}).value || '';
        if (!name.trim() || !email.trim() || !msg.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
          fb.classList.add('err');
          fb.textContent = 'Please enter your name, a valid reply email, and a message.';
          return;
        }
        fb.textContent = 'Opening your email client with the pre-filled message...';
        window.location.href = 'mailto:' + PROFILE.email + '?subject=' + encodeURIComponent(subj + ' — ' + name.trim()) + '&body=' + encodeURIComponent('From: ' + name.trim() + ' <' + email.trim() + '>\n\n' + msg.trim());
      });
    }
  }

  function startHeroVideo() {
    var vid = document.getElementById('hero-photo');
    if (!vid || RM) return;
    var src = vid.getAttribute('data-src');
    if (src && !vid.getAttribute('src')) {
      vid.setAttribute('src', src);
      vid.autoplay = true;
      var playAttempt = vid.play();
      if (playAttempt && playAttempt.catch) playAttempt.catch(function () {});
    }
  }

  function boot() {
    renderFlagships();
    initChromeAndMotion();

    setTimeout(function () {
      renderSecondaryProjects();
      renderExperienceAndCerts();
      initArchitectureExplorer();
      initTechUniverse();
      var modals = initModals();
      var kaiApi = initKai();
      initCmdk(modals, kaiApi);
      initContact();
      if (window.__observeReveals) window.__observeReveals();
    }, 0);

    ['pointerdown', 'mousemove', 'scroll', 'keydown', 'touchstart'].forEach(function (evt) {
      window.addEventListener(evt, startHeroVideo, { once: true, passive: true });
    });
    window.addEventListener('load', function () {
      setTimeout(startHeroVideo, 1800);
    }, { once: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
