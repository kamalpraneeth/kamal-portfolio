/* ============================================================================
   CINEMATIC INTELLIGENCE — Application Controller
   ============================================================================ */
(function () {
  'use strict';

  var DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  var PROFILE = DATA.PROFILE;
  var EXPERTISE = DATA.EXPERTISE_DOMAINS || [];
  var TARGET_ROLES = DATA.TARGET_ROLES || [];
  var EVIDENCE = DATA.ENGINEERING_EVIDENCE || [];
  var PROJECTS = DATA.PROJECTS;
  var ARCHITECTURES = DATA.ARCHITECTURES;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function escHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function projAnchor(label) {
    var l = (label || '').toLowerCase();
    if (l.indexOf('predictiq') !== -1) return '#project-predictiq';
    if (l.indexOf('ekia') !== -1) return '#project-ekia';
    if (l.indexOf('support') !== -1) return '#project-ai-support';
    if (l.indexOf('servicenow') !== -1) return '#project-servicenow';
    if (l.indexOf('p2p') !== -1 || l.indexOf('payroll') !== -1) return '#project-p2p-payroll';
    return '#flagships';
  }

  /* ── 1. RENDER FLAGSHIPS (INCLUDING 6-PILLAR PREDICTIQ MATRIX) ─ */
  function renderPillarPanelHtml(pillar) {
    return (
      '<div class="pillar-panel-top">' +
        '<h4>' + escHtml(pillar.label) + '</h4>' +
        '<span class="chip chip-accent">' + escHtml(pillar.badge) + '</span>' +
      '</div>' +
      '<p>' + escHtml(pillar.summary) + '</p>' +
      '<ul>' +
        pillar.points.map(function (pt) { return '<li>' + escHtml(pt) + '</li>'; }).join('') +
      '</ul>'
    );
  }

  function renderFlagships() {
    var root = document.getElementById('flagships-list');
    if (!root) return;

    root.innerHTML = PROJECTS.filter(function (p) { return p.tier === 'flagship'; })
      .map(function (p) {
        var first = p.screenshots[0];
        var pillarsHtml = '';
        if (p.pillars && p.pillars.length) {
          pillarsHtml =
            '<div class="pillars-box" data-pillars="' + p.id + '">' +
              '<div class="pillars-head">' +
                '<div class="porder" style="margin:0;">DISCIPLINE ARCHITECTURE &amp; VERIFIED STACK</div>' +
                '<span class="chip">Click any engineering domain</span>' +
              '</div>' +
              '<div class="pillars-tabs" role="tablist" aria-label="' + escHtml(p.shortName) + ' engineering disciplines">' +
                p.pillars.map(function (pl, i) {
                  return '<button type="button" class="pillar-btn" role="tab" aria-selected="' + (i === 0) + '" data-pillar-pick="' + p.id + ':' + pl.id + '">' + escHtml(pl.label) + '</button>';
                }).join('') +
              '</div>' +
              '<div class="pillar-panel" role="tabpanel" aria-live="polite" data-pillar-panel="' + p.id + '">' +
                renderPillarPanelHtml(p.pillars[0]) +
              '</div>' +
            '</div>';
        }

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
            pillarsHtml +
          '</article>'
        );
      }).join('');

    root.querySelectorAll('[data-pillar-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = (btn.getAttribute('data-pillar-pick') || '').split(':');
        var pid = parts[0], plId = parts[1];
        var proj = PROJECTS.find(function (x) { return x.id === pid; });
        var pillar = proj && proj.pillars && proj.pillars.find(function (y) { return y.id === plId; });
        if (!proj || !pillar) return;
        var box = root.querySelector('[data-pillars="' + pid + '"]');
        if (!box) return;
        box.querySelectorAll('.pillar-btn').forEach(function (b) {
          b.setAttribute('aria-selected', String(b === btn));
        });
        var panel = box.querySelector('[data-pillar-panel="' + pid + '"]');
        if (panel) panel.innerHTML = renderPillarPanelHtml(pillar);
      });
    });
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

  function renderEvidence() {
    var root = document.getElementById('evidence-list');
    if (!root || !EVIDENCE.length) return;
    root.innerHTML = EVIDENCE.map(function (ev) {
      return (
        '<article class="glass-panel ev-card rv">' +
          '<div class="porder" style="margin-bottom:0;">' + escHtml(ev.category) + '</div>' +
          '<h3>' + escHtml(ev.headline) + '</h3>' +
          '<p>' + escHtml(ev.detail) + '</p>' +
          '<div class="tag-row" style="margin-bottom:0;">' +
            ev.tags.map(function (t) { return '<span class="chip">' + escHtml(t) + '</span>'; }).join('') +
            (ev.proofImg
              ? '<button type="button" class="chip chip-accent" style="cursor:pointer;" data-lb-src="' + escHtml(ev.proofImg) + '" data-lb-title="' + escHtml(ev.headline) + '" data-lb-cap="' + escHtml(ev.detail) + '">' + escHtml(ev.proofLabel || 'View Proof') + ' ↗</button>'
              : '') +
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
            '<div style="color:var(--silver);font-weight:500;font-size:0.9rem;margin-top:4px;">' + escHtml(ex.org) + ' · ' + escHtml(ex.location) + '</div>' +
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

  /* ── 2. INTERACTIVE 7-VIEW ARCHITECTURE EXPLORER ────────────── */
  function nodeSvgIcon(kind, x, y) {
    var ix = x + 12;
    var iy = y + 14;
    var stroke = '#c2c9d6';
    var shape = '<circle cx="8" cy="8" r="5" />';
    if (kind === 'shield') shape = '<path d="M8 1.5l5 2v4c0 3.3-2.1 5.8-5 7-2.9-1.2-5-3.7-5-7v-4l5-2z"/>';
    else if (kind === 'db') shape = '<ellipse cx="8" cy="4" rx="5" ry="2"/><path d="M3 4v8c0 1.1 2.2 2 5 2s5-.9 5-2V4M3 8c0 1.1 2.2 2 5 2s5-.9 5-2"/>';
    else if (kind === 'cloud') shape = '<path d="M5 13h6.5a3 3 0 0 0 .4-5.97A4.2 4.2 0 0 0 4 6.5a3.3 3.3 0 0 0 1 6.5z"/>';
    else if (kind === 'cpu') shape = '<rect x="4" y="4" width="8" height="8" rx="1.5"/><path d="M6 1v3M10 1v3M6 12v3M10 12v3M1 6h3M1 10h3M12 6h3M12 10h3"/>';
    else if (kind === 'spark') shape = '<path d="M8 1.5l1.5 4.5L14 7.5 9.5 9 8 13.5 6.5 9 2 7.5 6.5 6z"/>';
    else if (kind === 'graph') shape = '<circle cx="4" cy="4" r="2"/><circle cx="12" cy="4" r="2"/><circle cx="8" cy="12" r="2"/><path d="M5.5 5.5L7.2 10M10.5 5.5L8.8 10M6 4h4"/>';
    else if (kind === 'pulse') shape = '<path d="M1.5 8h3l2-4.5L9.5 12l2-4h3"/>';
    else if (kind === 'box') shape = '<path d="M8 1.5L14 4.8v6.4L8 14.5 2 11.2V4.8L8 1.5z"/><path d="M2 4.8L8 8l6-3.2M8 8v6.5"/>';
    else if (kind === 'check') shape = '<circle cx="8" cy="8" r="6"/><path d="M5.2 8.2l2 2 3.8-4"/>';
    else shape = '<rect x="2" y="3" width="12" height="10" rx="2"/><path d="M2 6.5h12"/>';

    return '<g transform="translate(' + ix + ',' + iy + ')" fill="none" stroke="' + stroke + '" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round">' + shape + '</g>';
  }

  function initArchitectureExplorer() {
    var root = document.getElementById('arch-explorer-root');
    if (!root) return;
    var keys = Object.keys(ARCHITECTURES);
    var activeTab = keys[0];
    var activeNode = ARCHITECTURES[activeTab].nodes[0].id;

    function draw() {
      var g = ARCHITECTURES[activeTab];
      var nodeMap = {};
      g.nodes.forEach(function (n) { nodeMap[n.id] = n; });
      var sel = nodeMap[activeNode] || g.nodes[0];

      var w = 178, h = 66;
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
            nodeSvgIcon(n.icon, n.x, n.y) +
            '<text x="' + (n.x + 32) + '" y="' + (n.y + 27) + '" fill="#eef2f8" font-size="11.2" font-weight="700" font-family="Space Grotesk, sans-serif">' + escHtml(n.label) + '</text>' +
            '<text x="' + (n.x + 12) + '" y="' + (n.y + 49) + '" fill="#a3acb9" font-size="9.5" font-family="IBM Plex Mono, monospace">' + escHtml(n.sub) + '</text>' +
          '</g>'
        );
      }).join('');

      root.innerHTML =
        '<div class="arch-tabs-scroll" role="tablist" aria-label="Select system architecture pipeline">' +
          keys.map(function (k) {
            return '<button type="button" class="tab-btn" role="tab" aria-selected="' + (activeTab === k) + '" data-arch-tab="' + k + '">' + escHtml(ARCHITECTURES[k].tabLabel) + '</button>';
          }).join('') +
        '</div>' +
        '<div style="margin-bottom:12px;">' +
          '<h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.18rem;">' + escHtml(g.title) + '</h3>' +
          '<p style="margin:0;font-size:0.86rem;color:var(--silver);">' + escHtml(g.subtitle) + '</p>' +
        '</div>' +
        '<div class="arch-flow"><strong>Pipeline Flow:</strong> ' + escHtml(g.flow) + '</div>' +
        '<div class="arch-layout">' +
          '<div class="arch-canvas-wrap" tabindex="0" role="region" aria-label="Interactive architecture diagram">' +
            '<svg class="arch-svg" viewBox="0 0 1110 268" aria-hidden="true">' + edgesSvg + nodesSvg + '</svg>' +
          '</div>' +
          '<aside class="arch-inspector" aria-live="polite">' +
            '<span class="chip chip-accent" style="align-self:flex-start;">' + escHtml(sel.ref) + '</span>' +
            '<h4 style="margin:0;font-family:var(--font-display);font-size:1.08rem;">' + escHtml(sel.label) + '</h4>' +
            '<p style="margin:0;font-size:0.88rem;color:var(--silver);">' + escHtml(sel.desc) + '</p>' +
            '<div class="tag-row" style="margin-bottom:0;">' + sel.tech.map(function (t) { return '<span class="chip">' + escHtml(t) + '</span>'; }).join('') + '</div>' +
          '</aside>' +
        '</div>' +
        '<div class="arch-steps" aria-label="Accessible pipeline steps">' +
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

  /* ── 3. 8-DOMAIN INTERACTIVE TECHNICAL EXPERTISE ────────────── */
  function initTechUniverse() {
    var root = document.getElementById('tech-universe-root');
    if (!root || !EXPERTISE.length) return;
    var activeDomainId = EXPERTISE[0].id;

    function draw() {
      var active = EXPERTISE.find(function (d) { return d.id === activeDomainId; }) || EXPERTISE[0];

      root.innerHTML =
        '<div class="expertise-layout">' +
          '<div class="expertise-grid" role="tablist" aria-label="Eight technical expertise domains">' +
            EXPERTISE.map(function (d) {
              return (
                '<button type="button" class="domain-card ' + (d.id === active.id ? 'is-active' : '') + '" role="tab" aria-selected="' + (d.id === active.id) + '" data-domain-id="' + d.id + '">' +
                  '<div class="domain-code">DOMAIN ' + escHtml(d.code) + '</div>' +
                  '<div class="domain-title">' + escHtml(d.title) + '</div>' +
                  '<div class="domain-spot">' + escHtml(d.spotlight) + '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
          '<aside class="glass-panel domain-detail" aria-live="polite">' +
            '<span class="chip chip-accent">DOMAIN ' + escHtml(active.code) + ' &middot; VERIFIED CAPABILITY</span>' +
            '<h3 style="margin:12px 0 8px;font-family:var(--font-display);font-size:1.22rem;">' + escHtml(active.title) + '</h3>' +
            '<p style="margin:0 0 12px;font-size:0.9rem;color:var(--silver);">' + escHtml(active.summary) + '</p>' +
            '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--silver-muted);text-transform:uppercase;margin-bottom:6px;">Production Evidence</div>' +
            '<p style="margin:0 0 14px;font-size:0.88rem;color:var(--platinum);line-height:1.55;">' + escHtml(active.proof) + '</p>' +
            '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--silver-muted);text-transform:uppercase;margin-bottom:8px;">Core Technologies</div>' +
            '<div class="tag-row">' + active.skills.map(function (sk) { return '<span class="chip">' + escHtml(sk) + '</span>'; }).join('') + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--silver-muted);text-transform:uppercase;margin-bottom:8px;">Shipped Systems</div>' +
            '<div class="tag-row" style="margin-bottom:0;">' +
              active.projects.map(function (pr) {
                return '<a class="chip chip-accent" href="' + projAnchor(pr) + '">' + escHtml(pr) + ' ↓</a>';
              }).join('') +
            '</div>' +
          '</aside>' +
        '</div>';

      root.querySelectorAll('[data-domain-id]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeDomainId = btn.getAttribute('data-domain-id') || activeDomainId;
          draw();
        });
      });
    }

    draw();

    var rolesRoot = document.getElementById('target-roles-root');
    if (rolesRoot && TARGET_ROLES.length) {
      rolesRoot.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px;">' +
          '<h3 style="margin:0;font-family:var(--font-display);font-size:1.06rem;">Target Entry-Level Engineering Roles — Direct Project Proof</h3>' +
          '<span class="chip">Click any role to jump to evidence</span>' +
        '</div>' +
        '<div class="roles-grid">' +
          TARGET_ROLES.map(function (r) {
            return '<a class="role-pill" href="' + escHtml(r.anchor) + '"><strong>' + escHtml(r.role) + '</strong><span>' + escHtml(r.proof) + '</span></a>';
          }).join('') +
        '</div>';
    }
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
    var lastFocusEl = null;

    function closeAll() {
      [lb, cs, qv].forEach(function (el) { if (el) el.hidden = true; });
      if (lbImg) lbImg.removeAttribute('src');
      document.body.style.overflow = '';
      if (lastFocusEl && typeof lastFocusEl.focus === 'function') {
        try { lastFocusEl.focus(); } catch (_e) {}
      }
      lastFocusEl = null;
    }

    function openLightbox(src, title, cap) {
      if (!lb || !lbImg) return;
      lastFocusEl = document.activeElement;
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
      lastFocusEl = document.activeElement;
      var modalPillars = '';
      if (p.pillars && p.pillars.length) {
        modalPillars =
          '<h4 style="margin:16px 0 8px;font-family:var(--font-display);">Full Engineering Discipline Matrix</h4>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;margin-bottom:16px;">' +
            p.pillars.map(function (pl) {
              return '<div class="mbox"><div style="font-weight:700;margin-bottom:4px;">' + escHtml(pl.label) + ' <span style="font-weight:400;color:var(--silver-muted);">(' + escHtml(pl.badge) + ')</span></div><div class="mctx">' + escHtml(pl.summary) + '</div></div>';
            }).join('') +
          '</div>';
      }

      var probSol = (p.problem && p.solution)
        ? '<div class="cs-block-grid">' +
            '<div class="mbox"><div class="mlbl" style="margin-bottom:4px;">Problem Addressed</div><div class="mctx" style="font-size:0.84rem;color:var(--silver);">' + escHtml(p.problem) + '</div></div>' +
            '<div class="mbox"><div class="mlbl" style="margin-bottom:4px;">Implemented Solution</div><div class="mctx" style="font-size:0.84rem;color:var(--silver);">' + escHtml(p.solution) + '</div></div>' +
          '</div>'
        : '';

      var featHtml = (p.features && p.features.length)
        ? '<h4 style="margin:14px 0 8px;font-family:var(--font-display);">Key Implemented Features</h4>' +
          '<ul style="margin:0 0 14px;padding-left:18px;color:var(--silver);font-size:0.9rem;">' +
            p.features.map(function (f) { return '<li style="margin-bottom:5px;">' + escHtml(f) + '</li>'; }).join('') +
          '</ul>'
        : '';

      csBody.innerHTML =
        '<div class="modal-head">' +
          '<div>' +
            '<div class="porder">' + escHtml(p.order) + '</div>' +
            '<h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.3rem;">' + escHtml(p.name) + '</h3>' +
            '<p style="margin:0;color:var(--silver);font-size:0.9rem;">' + escHtml(p.subtitle) + '</p>' +
          '</div>' +
          '<button type="button" class="modal-close" id="cs-close-btn" aria-label="Close case study">✕</button>' +
        '</div>' +
        '<p style="color:var(--silver);margin-top:0;">' + escHtml(p.summary) + '</p>' +
        probSol +
        featHtml +
        modalPillars +
        '<h4 style="margin:14px 0 8px;font-family:var(--font-display);">Verified Engineering Highlights</h4>' +
        '<ul style="margin:0 0 14px;padding-left:18px;color:var(--silver);font-size:0.9rem;">' +
          p.caseStudy.highlights.map(function (h) { return '<li style="margin-bottom:6px;">' + escHtml(h) + '</li>'; }).join('') +
        '</ul>' +
        '<h4 style="margin:14px 0 6px;font-family:var(--font-display);">Evaluation &amp; Infrastructure Scope</h4>' +
        '<p style="margin:0 0 14px;font-size:0.88rem;color:var(--silver);">' + escHtml(p.caseStudy.evalScope) + '</p>' +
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
      lastFocusEl = document.activeElement;
      var resumeHref = PROFILE.resumeUrl || 'assets/Batchu_Kamal_Praneeth_Resume.pdf';
      var resumeName = PROFILE.resumeFile || 'Batchu_Kamal_Praneeth_Resume.pdf';
      var certList = PROFILE.resumeCertifications || PROFILE.certifications.filter(function (c) { return c.kind === 'professional'; }).map(function (c) { return c.title; });
      qvBody.innerHTML =
        '<div class="modal-head">' +
          '<div>' +
            '<span class="chip chip-accent" style="margin-bottom:8px;">Recruiter Quick View · Official 1-Page Resume Synced</span>' +
            '<h3 style="margin:0 0 4px;font-family:var(--font-display);font-size:1.35rem;">' + escHtml(PROFILE.name) + '</h3>' +
            '<p style="margin:0;color:var(--silver);font-size:0.9rem;">' + escHtml(PROFILE.title || 'AI/ML & Software Engineer') + ' · ' + escHtml(PROFILE.headline) + '</p>' +
          '</div>' +
          '<button type="button" class="modal-close" id="qv-close-btn" aria-label="Close resume view">✕</button>' +
        '</div>' +
        '<p style="margin:0 0 14px;color:var(--silver);font-size:0.92rem;">' + escHtml(PROFILE.intro) + '</p>' +
        '<div class="pacts" style="margin-bottom:18px;">' +
          '<a class="btn btn-primary btn-sm" id="qv-download-pdf" href="' + escHtml(resumeHref) + '" download="' + escHtml(resumeName) + '">Download Official PDF</a>' +
          '<a class="btn btn-sm" href="' + escHtml(resumeHref) + '" target="_blank" rel="noopener noreferrer">Open PDF ↗</a>' +
          '<button type="button" class="btn btn-ghost btn-sm" id="qv-print-btn">Print Quick View</button>' +
          '<a class="btn btn-sm" href="' + escHtml(PROFILE.github) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
          '<a class="btn btn-sm" href="' + escHtml(PROFILE.linkedin) + '" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>' +
          '<a class="btn btn-sm" href="mailto:' + escHtml(PROFILE.email) + '">Email</a>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px;margin-bottom:16px;">' +
          '<div class="mbox"><div class="mlbl">Education</div><strong>' + escHtml(PROFILE.education.degree) + '</strong><div class="mctx">' + escHtml(PROFILE.education.institution) + ' · ' + escHtml(PROFILE.education.period) + ' · CGPA ' + escHtml(PROFILE.education.cgpa) + '</div>' +
            (PROFILE.education.intermediate ? '<div class="mctx" style="margin-top:4px;">' + escHtml(PROFILE.education.intermediate) + '</div>' : '') +
            (PROFILE.education.ssc ? '<div class="mctx">' + escHtml(PROFILE.education.ssc) + '</div>' : '') +
          '</div>' +
          '<div class="mbox"><div class="mlbl">Certifications</div><div class="mctx">' + certList.map(function (t) { return escHtml(t); }).join(' · ') + '</div></div>' +
        '</div>' +
        '<h4 style="margin:12px 0 8px;font-family:var(--font-display);">Core Expertise Areas</h4>' +
        '<div class="tag-row">' + EXPERTISE.map(function (d) { return '<span class="chip">' + escHtml(d.shortTitle) + '</span>'; }).join('') + '</div>' +
        '<h4 style="margin:12px 0 8px;font-family:var(--font-display);">5 Deployed Engineering Projects</h4>' +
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
      { g: 'Navigate', l: 'Flagships (PredictIQ & EKIA)', d: 'Screenshots, 6-pillar breakdown & live demos', run: function () { jump('#flagships'); } },
      { g: 'Navigate', l: 'Selected Engineering Systems', d: 'AI Support, ServiceNow, P2P & Payroll', run: function () { jump('#secondary-projects'); } },
      { g: 'Navigate', l: 'Interactive Architecture Explorer', d: '7 pipelines across RAG, AWS, ML, Data, BI & MLOps', run: function () { jump('#architecture'); } },
      { g: 'Navigate', l: '8 Technical Expertise Domains', d: 'AWS, Power BI, GenAI, Data Eng, MLOps & SWE', run: function () { jump('#skills'); } },
      { g: 'Navigate', l: 'Experience & Certifications', d: 'EXCELR, CSEDGE, CAD, CSA, NPTEL', run: function () { jump('#certs'); } },
      { g: 'Navigate', l: 'Contact', d: PROFILE.email, run: function () { jump('#contact'); } },

      { g: 'Actions', l: 'Download Official Resume (PDF)', d: 'Batchu_Kamal_Praneeth_Resume.pdf (1-page PDF)', run: function () {
        var a = document.createElement('a');
        a.href = PROFILE.resumeUrl || 'assets/Batchu_Kamal_Praneeth_Resume.pdf';
        a.download = PROFILE.resumeFile || 'Batchu_Kamal_Praneeth_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
      } },
      { g: 'Actions', l: 'Resume Quick View', d: 'Structured summary + PDF link', run: function () { modals.openQuickView(); } },
      { g: 'Actions', l: 'Ask KAI Portfolio Assistant', d: 'Ask about AWS, Power BI, EKIA, MLOps & demos', run: function () { kaiApi.open(); } },
      { g: 'Actions', l: 'Toggle Theme (Dark / Light)', d: 'Switch Obsidian / Editorial surface', run: toggleTheme },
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
        list.innerHTML = '<div style="padding:16px;color:var(--silver-muted);font-size:0.88rem;">No matching command found.</div>';
        return;
      }
      var lastG = '';
      list.innerHTML = filtered.map(function (c, i) {
        var head = c.g !== lastG ? '<div class="csec">' + escHtml(c.g) + '</div>' : '';
        lastG = c.g;
        return head + '<button type="button" class="citem ' + (i === 0 ? 'a' : '') + '" data-cidx="' + i + '" role="option"><span><strong style="display:block;font-size:0.88rem;">' + escHtml(c.l) + '</strong><span style="font-size:0.76rem;color:var(--silver-muted);">' + escHtml(c.d) + '</span></span><span class="nav-kbd">↵</span></button>';
      }).join('');
      list.querySelectorAll('[data-cidx]').forEach(function (b) {
        b.addEventListener('click', function () {
          var item = filtered[Number(b.getAttribute('data-cidx'))];
          close();
          if (item) item.run();
        });
      });
    }

    var cmdkReturnEl = null;
    function open() {
      cmdkReturnEl = document.activeElement;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      input.value = '';
      render('');
      requestAnimationFrame(function () { input.focus(); });
    }
    function close() {
      modal.hidden = true;
      document.body.style.overflow = '';
      if (cmdkReturnEl && typeof cmdkReturnEl.focus === 'function') {
        try { cmdkReturnEl.focus(); } catch (_e) {}
      }
      cmdkReturnEl = null;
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

  /* ── 6. UPGRADED KAI PORTFOLIO ASSISTANT (ALL 8 DOMAINS + 5 DEMOS) ─ */
  function resolveKaiReply(raw) {
    var q = (raw || '').trim().toLowerCase();
    if (!q) {
      return {
        text: 'Ask about AWS & Terraform cloud work, Power BI & Data Analytics, EKIA RAG & LangGraph, PredictIQ ML/MLOps, Software Engineering & Microservices, ServiceNow automation, or live project demos.',
      };
    }

    if (q.indexOf('live') !== -1 || q.indexOf('demo') !== -1 || q.indexOf('open ') !== -1) {
      return {
        text: 'All five projects have live public deployments opening in a new tab: PredictIQ (Render), EKIA (Vercel + Render), AI Support Platform (Render), ServiceNow AIOps Portal (Vercel), and P2P & Payroll Platform (Vercel).',
        links: [
          { label: 'PredictIQ Live ↗', href: 'https://predictiq-cloud-analytics.onrender.com', ext: true },
          { label: 'EKIA Live ↗', href: 'https://enterprise-knowledge-intelligence-a.vercel.app', ext: true },
          { label: 'AI Support ↗', href: 'https://ai-support-platform-2xnp.onrender.com', ext: true },
          { label: 'ServiceNow ↗', href: 'https://enterprise-ai-servicenow-platform.vercel.app', ext: true },
          { label: 'P2P & Payroll ↗', href: 'https://p2p-payroll-platform.vercel.app', ext: true },
        ],
      };
    }

    if (/\baws\b/.test(q) || q.indexOf('cloud') !== -1 || q.indexOf('terraform') !== -1 || q.indexOf('localstack') !== -1 || /\bec2\b/.test(q) || /\brds\b/.test(q)) {
      return {
        text: 'AWS & Cloud Computing (PredictIQ): Engineered Terraform 1.11.2 IaC provisioning 39 resources across 10 AWS services (VPC, S3, ECR, Lambda, EC2 t3.micro, RDS PG 16.11 + pgvector 0.8.0, IAM, SSM, CloudWatch, Budgets). Ephemerally verified with 11/11 health checks, 32/32 load checks, and 16/16 E2E tests before clean teardown (0 orphans). Continuously validated via LocalStack 3.8 in GitHub Actions; live public demos run at $0/mo on Render Free + Neon + Vercel.',
        links: [
          { label: 'PredictIQ AWS Pillar', href: '#project-predictiq' },
          { label: 'AWS Architecture View', href: '#architecture' },
          { label: 'PredictIQ Live ↗', href: 'https://predictiq-cloud-analytics.onrender.com', ext: true },
        ],
      };
    }

    if (q.indexOf('power bi') !== -1 || q.indexOf('dax') !== -1 || q.indexOf('pbix') !== -1 || q.indexOf('analytics') !== -1 || q.indexOf('data sci') !== -1 || q.indexOf('scientist') !== -1 || q.indexOf('bi ') !== -1 || q === 'bi') {
      return {
        text: 'Data Science, Analytics & Power BI (PredictIQ): Built predictive models (Telco Churn XGBoost 0.8391 ROC-AUC, 5-model forecasting, WDBC Isolation Forest 0.9318 ROC-AUC), SHAP explainability, Mann-Whitney U & Pearson statistical tests, and a compiled Power BI Desktop semantic model (.pbix/.pbip) with 11 VertiPaq tables, 8 relationships, and 62 DAX measures.',
        links: [
          { label: 'PredictIQ BI Galleries', href: '#project-predictiq' },
          { label: 'Power BI Architecture', href: '#architecture' },
          { label: 'Data Analytics Expertise', href: '#skills' },
        ],
      };
    }

    if (q.indexOf('ekia') !== -1 || q.indexOf('rag') !== -1 || q.indexOf('langgraph') !== -1 || q.indexOf('agentic') !== -1 || q.indexOf('gemini') !== -1 || q.indexOf('pgvector') !== -1) {
      return {
        text: 'EKIA RAG Architecture: Combines 768-dim Google Gemini dense embeddings (gemini-embedding-001) and Neon PostgreSQL 16 pgvector HNSW + GIN Full-Text Search with Reciprocal Rank Fusion (RRF), 4-tier document ACLs, and a 6-node LangGraph StateGraph with HITL approvals running Groq openai/gpt-oss-120b (automatic 429 fallback to qwen/qwen3.8-27b). Achieved 100% (15/15) on v3_unseen, 100% citation validity, and 83/83 Pytest tests (88% cov). Note: EKIA runs purely on Vercel + Render + Neon (no AWS/Terraform).',
        links: [
          { label: 'Jump to EKIA', href: '#project-ekia' },
          { label: 'EKIA Architecture', href: '#architecture' },
          { label: 'EKIA Live Demo ↗', href: 'https://enterprise-knowledge-intelligence-a.vercel.app', ext: true },
          { label: 'API Docs ↗', href: 'https://ekia-backend.onrender.com/docs', ext: true },
        ],
      };
    }

    if (q.indexOf('mlops') !== -1 || q.indexOf('devops') !== -1 || q.indexOf('mlflow') !== -1 || q.indexOf('evidently') !== -1 || q.indexOf('drift') !== -1 || q.indexOf('kubernetes') !== -1 || q.indexOf('k8s') !== -1 || q.indexOf('helm') !== -1 || q.indexOf('prometheus') !== -1 || q.indexOf('grafana') !== -1) {
      return {
        text: 'MLOps & DevOps (PredictIQ): Runs persistent MLflow Model Registry (71 tables on Neon PG16 + S3 storage) with champion promotion gates & 1-click rollback, Evidently + PSI/KS drift alerts, multi-stage Docker containers, Kubernetes kind + Calico + metrics-server + Helm HPA/rollback CI, Prometheus/Alertmanager/Grafana live metrics verification, and 8/8 green GitHub Actions CI workflows.',
        links: [
          { label: 'PredictIQ MLOps', href: '#project-predictiq' },
          { label: 'MLOps Architecture', href: '#architecture' },
        ],
      };
    }

    if (q.indexOf('data eng') !== -1 || q.indexOf('etl') !== -1 || q.indexOf('pandera') !== -1 || q.indexOf('star schema') !== -1 || q.indexOf('kimball') !== -1) {
      return {
        text: 'Data Engineering: Implemented multi-tenant CSV/Excel/JSON ingestion with SHA-256 deduplication, Pandera contract validation, quality scoring, and an 11-table Kimball star schema (dim_date, dim_region, dim_product, dim_customer, fact_sales) on PostgreSQL 16 alongside pgvector HNSW + GIN indexing.',
        links: [
          { label: 'Data Eng Pipeline', href: '#architecture' },
          { label: 'Data Expertise', href: '#skills' },
        ],
      };
    }

    if (q.indexOf('software') !== -1 || q.indexOf('full-stack') !== -1 || q.indexOf('fullstack') !== -1 || q.indexOf('spring') !== -1 || q.indexOf('microservice') !== -1 || q.indexOf('p2p') !== -1 || q.indexOf('payroll') !== -1 || q.indexOf('fastapi') !== -1 || q.indexOf('react') !== -1 || q.indexOf('next') !== -1) {
      return {
        text: 'Full-Stack Software Engineering: Shipped FastAPI backends (90 OpenAPI ops in PredictIQ; 83 Pytest tests in EKIA), Next.js 16.5 & React 18/19 frontends with TanStack Query and lazy route splitting (791 kB -> 394 kB), plus P2P & Payroll (3 decoupled Java 17 / Spring Boot 3.x microservices with 422/503 fault isolation, unique payroll idempotency, and 48 JUnit tests).',
        links: [
          { label: 'P2P & Payroll', href: '#project-p2p-payroll' },
          { label: 'Full-Stack Architecture', href: '#architecture' },
          { label: 'P2P Live Demo ↗', href: 'https://p2p-payroll-platform.vercel.app', ext: true },
        ],
      };
    }

    if (q.indexOf('servicenow') !== -1 || q.indexOf('automation') !== -1 || q.indexOf('support') !== -1 || q.indexOf('itsm') !== -1 || q.indexOf('triage') !== -1) {
      return {
        text: 'Enterprise Automation & Support Triage: ServiceNow Certified Application Developer (CAD) & Administrator (CSA). Built ServiceNow Scoped App (x_snc_ai_ops) synced with a FastAPI + Groq llama-3.3-70b 3-tier confidence router (>=90% auto, 70-89% manager review, <70% manual) plus AI Customer Support Platform (192 passed Pytest tests, DistilBERT + LoRA, TF-IDF RAG, YOLOv8 + EasyOCR).',
        links: [
          { label: 'ServiceNow AIOps', href: '#project-servicenow' },
          { label: 'AI Support Platform', href: '#project-ai-support' },
        ],
      };
    }

    if (q.indexOf('predictiq') !== -1 || q.indexOf('ml') !== -1 || q.indexOf('churn') !== -1 || q.indexOf('xgboost') !== -1 || q.indexOf('shap') !== -1 || q.indexOf('forecast') !== -1) {
      return {
        text: 'PredictIQ unifies 4 ML pipelines (XGBoost Churn 0.8391 test ROC-AUC, 5-model walk-forward sales forecasting, RFM K-Means, Isolation Forest 0.9318 WDBC ROC-AUC) + SHAP explainability, 5-page Power BI semantic model (62 DAX measures), Pandera star-schema ETL, Terraform AWS verification (39 resources verified & destroyed cleanly), LocalStack/kind K8s CI, and MLflow/Evidently drift governance.',
        links: [
          { label: 'Jump to PredictIQ', href: '#project-predictiq' },
          { label: 'PredictIQ Live ↗', href: 'https://predictiq-cloud-analytics.onrender.com', ext: true },
        ],
      };
    }

    if (q.indexOf('test') !== -1 || q.indexOf('qa') !== -1 || q.indexOf('evidence') !== -1 || /\bci\b/.test(q) || q.indexOf('pytest') !== -1 || q.indexOf('playwright') !== -1) {
      return {
        text: 'Verified Testing & CI/CD Evidence: PredictIQ passes 8/8 GitHub Actions workflows (Docker, LocalStack 3.8 + Terraform, kind K8s + Helm, Prometheus/Grafana, Ollama RAG) and ephemeral 39-resource AWS teardown. EKIA passes 83/83 Pytest (88% cov), 5/5 Vitest, 9/9 live Playwright E2E, and 3/3 CI jobs. AI Support: 192 passed Pytest; P2P & Payroll: 48 JUnit 5 tests; ServiceNow Gateway: 9/9 Pytest.',
        links: [
          { label: 'Engineering Evidence', href: '#evidence' },
          { label: 'Target Roles', href: '#skills' },
        ],
      };
    }

    if (q.indexOf('role') !== -1 || q.indexOf('python') !== -1 || q.indexOf('backend') !== -1 || q.indexOf('fit') !== -1 || q.indexOf('graduate') !== -1) {
      return {
        text: 'As a 2026 B.Tech CSE (AI & ML) graduate (8.1/10 CGPA), Kamal aligns with entry-level AI/ML Engineer, Generative AI Engineer, Software Engineer, Python/Backend Developer, Data Analyst/Engineer, Cloud/MLOps, QA Automation, AI Support, and ServiceNow Developer roles—backed by live demos, repository test suites, and ServiceNow CAD/CSA credentials.',
        links: [
          { label: 'Role Alignment Matrix', href: '#target-roles-root' },
          { label: 'Flagship Platforms', href: '#flagships' },
        ],
      };
    }

    if (q.indexOf('cert') !== -1 || q.indexOf('education') !== -1 || q.indexOf('intern') !== -1 || q.indexOf('experience') !== -1) {
      return {
        text: 'Education: B.Tech CSE (AI & ML), Ramachandra College of Engineering, JNTUK (2022–2026, CGPA 8.1/10); Intermediate (MPC, 88.3%); SSC (597/600, 99.5%). Internships: AI/ML Intern at EXCELR (APSCHE, Jun–Aug 2024) & Web Development Intern at CSEDGE (May–Jun 2024). Certifications: ServiceNow CSA, ServiceNow CAD, Machine Learning (NPTEL), ML & AI (Great Learning), Python Programming (Coursera).',
        links: [
          { label: 'Experience & Certs', href: '#certs' },
          { label: 'Open Resume PDF ↗', href: PROFILE.resumeUrl || 'assets/Batchu_Kamal_Praneeth_Resume.pdf', ext: true },
        ],
      };
    }

    if (q.indexOf('contact') !== -1 || q.indexOf('email') !== -1 || q.indexOf('resume') !== -1 || q.indexOf('hire') !== -1 || q.indexOf('pdf') !== -1) {
      return {
        text: 'You can download Kamal\'s official 1-page resume (Batchu_Kamal_Praneeth_Resume.pdf) directly or contact him at ' + PROFILE.email + ' / ' + PROFILE.phone + '. You can also open Resume in the top bar for Quick View.',
        links: [
          { label: 'Download Resume PDF', href: PROFILE.resumeUrl || 'assets/Batchu_Kamal_Praneeth_Resume.pdf', dl: true },
          { label: 'Contact Section', href: '#contact' },
          { label: 'GitHub ↗', href: PROFILE.github, ext: true },
          { label: 'LinkedIn ↗', href: PROFILE.linkedin, ext: true },
        ],
      };
    }

    return {
      text: "I'm KAI, grounded in Kamal's verified repositories and credentials across all 8 engineering domains. Try asking about AWS & Cloud, Data Analytics & Power BI, EKIA RAG, MLOps & Kubernetes, Software Engineering, or opening a live project demo.",
      links: [
        { label: '8 Expertise Domains', href: '#skills' },
        { label: 'Architecture Explorer', href: '#architecture' },
        { label: 'Flagship Projects', href: '#flagships' },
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
          if (lnk.dl) { a.setAttribute('download', PROFILE.resumeFile || 'Batchu_Kamal_Praneeth_Resume.pdf'); }
          if (lnk.ext) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
          row.appendChild(a);
        });
        div.appendChild(row);
      }
      msgs.appendChild(div);
      msgs.scrollTop = msgs.scrollHeight;
    }

    var lastAskTs = 0;
    function ask(q) {
      var clean = String(q || '').replace(/\s+/g, ' ').trim().slice(0, 280);
      if (!clean) return;
      var now = Date.now();
      if (now - lastAskTs < 150) return;
      lastAskTs = now;
      addMsg({ text: clean }, 'user');
      addMsg(resolveKaiReply(clean), 'bot');
    }

    if (chips) {
      ['AWS & Cloud', 'Power BI dashboards', 'EKIA RAG architecture', 'MLOps & K8s', 'Software engineering', 'Open a live demo'].forEach(function (label) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'chip2'; b.textContent = label;
        b.addEventListener('click', function () { ask(label); });
        chips.appendChild(b);
      });
    }

    var kaiReturnEl = null;
    function open() {
      kaiReturnEl = document.activeElement;
      win.hidden = false;
      fab.setAttribute('aria-expanded', 'true');
      if (!msgs.children.length) {
        addMsg({ text: "Hi, I'm KAI — Kamal's verified engineering assistant. Ask about AWS & Terraform, Power BI analytics, EKIA hybrid RAG, MLOps/K8s, software architecture, target roles, or live demos." }, 'bot');
      }
      requestAnimationFrame(function () { inp.focus(); });
    }
    function close() {
      win.hidden = true;
      fab.setAttribute('aria-expanded', 'false');
      if (kaiReturnEl && typeof kaiReturnEl.focus === 'function') {
        try { kaiReturnEl.focus(); } catch (_e) {}
      }
      kaiReturnEl = null;
    }

    fab.addEventListener('click', function () { if (win.hidden) open(); else close(); });
    if (closeBtn) closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !win.hidden) close(); });
    if (send) send.addEventListener('click', function () { var v = inp.value.trim(); if (v) { inp.value = ''; ask(v); } });
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); var v = inp.value.trim(); if (v) { inp.value = ''; ask(v); } } });

    return { open: open };
  }

  /* ── 7. THEME, NAVIGATION, HERO VIDEO (10s SINGLE PLAY + FREEZE), MOTION & CONTACT ─ */
  function toggleTheme() {
    var html = document.documentElement;
    var isEnt = html.getAttribute('data-theme') === 'ent';
    html.setAttribute('data-theme', isEnt ? '' : 'ent');
    var btn = document.getElementById('thbtn');
    if (btn) btn.textContent = isEnt ? '☀' : '☾';
  }

  function initHeroVideo() {
    var vid = document.getElementById('hero-photo');
    if (!vid) return;

    vid.loop = false;
    vid.removeAttribute('loop');
    vid.muted = true;
    vid.playsInline = true;

    if (RM) {
      vid.removeAttribute('autoplay');
      vid.pause();
      vid.setAttribute('data-hero-state', 'reduced-motion');
      return;
    }

    var frozen = false;
    var started = false;
    function freezeFinal() {
      if (frozen) return;
      frozen = true;
      vid.pause();
      vid.setAttribute('data-hero-state', 'frozen');
    }

    vid.addEventListener('timeupdate', function () {
      if (frozen) return;
      var limit = (vid.duration && isFinite(vid.duration)) ? Math.min(10, vid.duration - 0.04) : 10;
      if (vid.currentTime >= limit) {
        freezeFinal();
      }
    });

    vid.addEventListener('ended', function () {
      freezeFinal();
    });

    function startPlayback() {
      if (started || frozen) return;
      started = true;
      var ds = vid.getAttribute('data-src');
      if (ds && !vid.getAttribute('src')) {
        vid.setAttribute('src', ds);
      }
      vid.autoplay = true;
      var p = vid.play();
      if (p && p.catch) {
        p.catch(function () {
          started = false;
          vid.addEventListener('canplay', function () {
            if (!frozen && vid.paused) {
              var retry = vid.play();
              if (retry && retry.catch) retry.catch(function () {});
            }
          }, { once: true });
        });
      }
    }

    startPlayback();
    ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
      window.addEventListener(ev, startPlayback, { once: true, passive: true });
    });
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
      document.body.classList.toggle('scrolled-hero', y > 40);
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
      function revealInView() {
        var vh = window.innerHeight || 900;
        document.querySelectorAll('.rv:not(.v)').forEach(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.top < vh + 140) el.classList.add('v');
        });
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('v'); io.unobserve(en.target); }
        });
      }, { threshold: 0.01, rootMargin: '120px 0px 120px 0px' });
      document.querySelectorAll('.rv').forEach(function (el) { io.observe(el); });
      window.addEventListener('scroll', revealInView, { passive: true });
      revealInView();
      window.__observeReveals = function () {
        document.querySelectorAll('.rv:not(.v)').forEach(function (el) { io.observe(el); });
        revealInView();
      };

      var hero = document.getElementById('hero');
      if (hero && window.matchMedia('(pointer: fine)').matches) {
        hero.addEventListener('pointermove', function (e) {
          var r = hero.getBoundingClientRect();
          hero.style.setProperty('--mx', (((e.clientX - r.left) / Math.max(1, r.width)) * 100).toFixed(1) + '%');
          hero.style.setProperty('--my', (((e.clientY - r.top) / Math.max(1, r.height)) * 100).toFixed(1) + '%');
        }, { passive: true });
      }
    } else {
      document.querySelectorAll('.rv').forEach(function (el) { el.classList.add('v'); });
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

  function boot() {
    var gf = document.getElementById('gfonts-css');
    if (gf && gf.media !== 'all') gf.media = 'all';

    initHeroVideo();
    initChromeAndMotion();

    var modals = null;
    var kaiApi = null;
    var tasks = [
      function () { renderFlagships(); if (window.__observeReveals) window.__observeReveals(); },
      function () { renderSecondaryProjects(); renderEvidence(); if (window.__observeReveals) window.__observeReveals(); },
      function () { renderExperienceAndCerts(); if (window.__observeReveals) window.__observeReveals(); },
      function () { initArchitectureExplorer(); if (window.__observeReveals) window.__observeReveals(); },
      function () { initTechUniverse(); if (window.__observeReveals) window.__observeReveals(); },
      function () {
        modals = initModals();
        kaiApi = initKai();
        initCmdk(modals, kaiApi);
        initContact();
        document.addEventListener('keydown', function (e) {
          if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && document.activeElement && document.activeElement.getAttribute('role') === 'tab') {
            var list = document.activeElement.closest('[role="tablist"]');
            if (!list) return;
            var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));
            var idx = tabs.indexOf(document.activeElement);
            if (idx === -1) return;
            e.preventDefault();
            var nextIdx = e.key === 'ArrowRight' ? (idx + 1) % tabs.length : (idx - 1 + tabs.length) % tabs.length;
            tabs[nextIdx].click();
            tabs[nextIdx].focus();
          }
        });
        if (window.__observeReveals) window.__observeReveals();
      },
    ];

    var rIC = window.requestIdleCallback || function (cb) { return setTimeout(cb, 30); };
    function runNext(i) {
      if (i >= tasks.length) return;
      rIC(function () {
        tasks[i]();
        runNext(i + 1);
      });
    }

    requestAnimationFrame(function () {
      runNext(0);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();
