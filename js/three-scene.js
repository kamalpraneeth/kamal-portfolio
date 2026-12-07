/* ============================================================================
   THREE.JS NEURAL INTELLIGENCE NETWORK — Interactive 3D Hero Field
   Custom GLSL shaders: layered forward-pass sweep, traveling synapse sparks,
   cursor-responsive node lighting, adaptive DPR, and visibility-aware pause.
   ============================================================================ */
(function () {
  'use strict';

  var stage = document.getElementById('hero-neural-stage');
  if (!stage || !window.THREE) {
    if (stage) stage.classList.add('neural-fallback');
    return;
  }

  var THREE = window.THREE;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mem = navigator.deviceMemory || 4;
  var cores = navigator.hardwareConcurrency || 4;
  var isNarrow = window.innerWidth < 760;
  var tier = (cores <= 2 || mem <= 2) ? 'low' : (cores <= 4 || mem <= 4 || isNarrow ? 'mid' : 'high');

  var dprCap = tier === 'high' ? (isNarrow ? 1.4 : 1.75) : (tier === 'mid' ? 1.25 : 1);
  var dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  var density = tier === 'high' ? 1 : (tier === 'mid' ? 0.85 : 0.7);
  var dustCount = tier === 'high' ? (isNarrow ? 80 : 210) : (tier === 'mid' ? 75 : 0);

  var canvas = document.createElement('canvas');
  canvas.className = 'neural-canvas';
  canvas.setAttribute('aria-hidden', 'true');

  var renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance',
      stencil: false,
      depth: false,
    });
  } catch (_err) {
    stage.classList.add('neural-fallback');
    return;
  }
  renderer.setClearColor(0x000000, 0);

  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
  var group = new THREE.Group();
  scene.add(group);

  /* Deterministic PRNG for stable network geometry across reloads */
  var seedState = 20261207;
  function rand() {
    seedState = (seedState + 0x6d2b79f5) >>> 0;
    var t = Math.imul(seedState ^ (seedState >>> 15), seedState | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  var LAYERS = [5, 8, 11, 11, 8, 4];
  var COLORS = ['#22d3ee', '#38bdf8', '#6366f1', '#8b5cf6', '#60a5fa', '#22d3ee'];
  var spanX = 11;
  var tmpColor = new THREE.Color();

  var layers = LAYERS.map(function (baseCount, li) {
    var count = Math.max(3, Math.round(baseCount * density));
    var x = (li / (LAYERS.length - 1) - 0.5) * spanX;
    var arr = [];
    for (var i = 0; i < count; i++) {
      var ang = (i / count) * Math.PI * 2 + rand() * 0.85;
      var r = 1.1 + rand() * 2.05 + Math.sin(li * 0.9) * 0.45;
      arr.push({
        p: new THREE.Vector3(
          x + (rand() - 0.5) * 0.7,
          Math.sin(ang) * r * 0.82,
          Math.cos(ang) * r * 0.9
        ),
        layer: li,
        seed: rand(),
      });
    }
    return arr;
  });

  var nodes = [];
  layers.forEach(function (l) { l.forEach(function (n) { nodes.push(n); }); });

  var nodePos = new Float32Array(nodes.length * 3);
  var nodeSeed = new Float32Array(nodes.length);
  var nodeLayer = new Float32Array(nodes.length);
  var nodeColor = new Float32Array(nodes.length * 3);

  nodes.forEach(function (n, i) {
    nodePos[i * 3] = n.p.x;
    nodePos[i * 3 + 1] = n.p.y;
    nodePos[i * 3 + 2] = n.p.z;
    nodeSeed[i] = n.seed;
    nodeLayer[i] = n.layer;
    tmpColor.set(COLORS[n.layer] || COLORS[0]);
    nodeColor[i * 3] = tmpColor.r;
    nodeColor[i * 3 + 1] = tmpColor.g;
    nodeColor[i * 3 + 2] = tmpColor.b;
  });

  var ePos = [];
  var eT = [];
  var eSeed = [];
  var eLayer = [];
  var eColor = [];
  var kNeighbors = density < 0.8 ? 2 : 3;

  for (var li = 0; li < layers.length - 1; li++) {
    var next = layers[li + 1];
    layers[li].forEach(function (a) {
      var sorted = next.slice().sort(function (m, n) {
        return Math.hypot(m.p.y - a.p.y, m.p.z - a.p.z) - Math.hypot(n.p.y - a.p.y, n.p.z - a.p.z);
      });
      sorted.slice(0, kNeighbors).forEach(function (b) {
        var s = rand();
        ePos.push(a.p.x, a.p.y, a.p.z, b.p.x, b.p.y, b.p.z);
        eT.push(0, 1);
        eSeed.push(s, s);
        eLayer.push(li, li);
        var c0 = tmpColor.set(COLORS[li]).clone();
        var c1 = tmpColor.set(COLORS[li + 1]).clone();
        eColor.push(c0.r, c0.g, c0.b, c1.r, c1.g, c1.b);
      });
    });
  }

  var uniforms = {
    uTime: { value: 0 },
    uPx: { value: dpr * (isNarrow ? 0.85 : 1) },
    uLayers: { value: LAYERS.length },
    uPointer: { value: new THREE.Vector3(99, 99, 0) },
    uIntro: { value: RM ? 1 : 0 },
  };

  var nodeGeo = new THREE.BufferGeometry();
  nodeGeo.setAttribute('position', new THREE.BufferAttribute(nodePos, 3));
  nodeGeo.setAttribute('aSeed', new THREE.BufferAttribute(nodeSeed, 1));
  nodeGeo.setAttribute('aLayer', new THREE.BufferAttribute(nodeLayer, 1));
  nodeGeo.setAttribute('aColor', new THREE.BufferAttribute(nodeColor, 3));

  var nodeMat = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: [
      'attribute float aSeed;',
      'attribute float aLayer;',
      'attribute vec3 aColor;',
      'uniform float uTime;',
      'uniform float uPx;',
      'uniform float uLayers;',
      'uniform vec3 uPointer;',
      'uniform float uIntro;',
      'varying float vAct;',
      'varying vec3 vColor;',
      'void main() {',
      '  float lp = aLayer / (uLayers - 1.0);',
      '  float sweep = fract(uTime * 0.09);',
      '  float act = smoothstep(0.16, 0.0, abs(lp - sweep));',
      '  vec4 wp = modelMatrix * vec4(position, 1.0);',
      '  float pg = smoothstep(4.2, 0.0, distance(wp.xyz, uPointer));',
      '  float tw = 0.5 + 0.5 * sin(uTime * (0.8 + aSeed * 1.5) + aSeed * 40.0);',
      '  vAct = clamp(act * 0.9 + pg * 0.95 + tw * 0.14, 0.0, 1.0);',
      '  vColor = aColor;',
      '  vec4 mv = viewMatrix * wp;',
      '  gl_PointSize = uPx * (1.0 + vAct * 1.65) * (27.0 / -mv.z) * (0.75 + aSeed * 0.5) * uIntro;',
      '  gl_Position = projectionMatrix * mv;',
      '}',
    ].join('\n'),
    fragmentShader: [
      'precision mediump float;',
      'varying float vAct;',
      'varying vec3 vColor;',
      'void main() {',
      '  vec2 c = gl_PointCoord - 0.5;',
      '  float d = length(c);',
      '  if (d > 0.5) discard;',
      '  float core = smoothstep(0.5, 0.0, d);',
      '  float halo = pow(core, 2.3);',
      '  vec3 col = mix(vColor, vec3(1.0), vAct * 0.72);',
      '  gl_FragColor = vec4(col, (0.30 + vAct * 0.70) * halo + core * 0.18);',
      '}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  var nodePoints = new THREE.Points(nodeGeo, nodeMat);
  nodePoints.frustumCulled = false;

  var edgeGeo = new THREE.BufferGeometry();
  edgeGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(ePos), 3));
  edgeGeo.setAttribute('aT', new THREE.BufferAttribute(new Float32Array(eT), 1));
  edgeGeo.setAttribute('aSeed', new THREE.BufferAttribute(new Float32Array(eSeed), 1));
  edgeGeo.setAttribute('aLayer', new THREE.BufferAttribute(new Float32Array(eLayer), 1));
  edgeGeo.setAttribute('aColor', new THREE.BufferAttribute(new Float32Array(eColor), 3));

  var edgeMat = new THREE.ShaderMaterial({
    uniforms: uniforms,
    vertexShader: [
      'attribute float aT;',
      'attribute float aSeed;',
      'attribute float aLayer;',
      'attribute vec3 aColor;',
      'varying float vT;',
      'varying float vSeed;',
      'varying float vLayer;',
      'varying vec3 vColor;',
      'void main() {',
      '  vT = aT; vSeed = aSeed; vLayer = aLayer; vColor = aColor;',
      '  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);',
      '}',
    ].join('\n'),
    fragmentShader: [
      'precision mediump float;',
      'uniform float uTime;',
      'uniform float uLayers;',
      'uniform float uIntro;',
      'varying float vT;',
      'varying float vSeed;',
      'varying float vLayer;',
      'varying vec3 vColor;',
      'void main() {',
      '  float L = uLayers - 1.0;',
      '  float local = fract(uTime * 0.09) * L - vLayer;',
      '  float sweep = smoothstep(0.32, 0.0, abs(vT - local));',
      '  float p = fract(uTime * (0.075 + vSeed * 0.09) + vSeed * 7.0);',
      '  float spark = smoothstep(0.1, 0.0, abs(vT - p)) * step(0.55, fract(vSeed * 13.0 + floor(uTime * 0.075 + vSeed)));',
      '  float a = (0.08 + sweep * 0.72 + spark * 0.65) * uIntro;',
      '  vec3 col = mix(vColor, vec3(1.0), clamp(sweep + spark, 0.0, 1.0) * 0.55);',
      '  gl_FragColor = vec4(col, a);',
      '}',
    ].join('\n'),
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  var edges = new THREE.LineSegments(edgeGeo, edgeMat);
  edges.frustumCulled = false;
  group.add(edges, nodePoints);

  var dust = null;
  var dustGeo = null;
  var dustMat = null;
  if (dustCount > 0) {
    var dp = new Float32Array(dustCount * 3);
    var ds = new Float32Array(dustCount);
    for (var i = 0; i < dustCount; i++) {
      dp[i * 3] = (rand() - 0.5) * 22;
      dp[i * 3 + 1] = (rand() - 0.5) * 12;
      dp[i * 3 + 2] = (rand() - 0.5) * 12 - 1;
      ds[i] = rand();
    }
    dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    dustGeo.setAttribute('aSeed', new THREE.BufferAttribute(ds, 1));
    dustMat = new THREE.ShaderMaterial({
      uniforms: uniforms,
      vertexShader: [
        'attribute float aSeed;',
        'uniform float uTime;',
        'uniform float uPx;',
        'uniform vec3 uPointer;',
        'varying float vA;',
        'void main() {',
        '  vec3 p = position;',
        '  p.x += sin(uTime * 0.05 + aSeed * 30.0) * 0.6;',
        '  p.y += cos(uTime * 0.04 + aSeed * 18.0) * 0.6;',
        '  p.z += sin(uTime * 0.03 + aSeed * 9.0) * 0.5;',
        '  vec4 wp = modelMatrix * vec4(p, 1.0);',
        '  float pg = smoothstep(3.2, 0.0, distance(wp.xyz, uPointer));',
        '  vA = 0.18 + pg * 0.55;',
        '  vec4 mv = viewMatrix * wp;',
        '  gl_PointSize = uPx * (7.0 / -mv.z) * (0.5 + aSeed);',
        '  gl_Position = projectionMatrix * mv;',
        '}',
      ].join('\n'),
      fragmentShader: [
        'precision mediump float;',
        'varying float vA;',
        'void main() {',
        '  vec2 c = gl_PointCoord - 0.5;',
        '  float d = length(c);',
        '  if (d > 0.5) discard;',
        '  gl_FragColor = vec4(0.62, 0.82, 1.0, vA * smoothstep(0.5, 0.05, d));',
        '}',
      ].join('\n'),
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    dust = new THREE.Points(dustGeo, dustMat);
    dust.frustumCulled = false;
    group.add(dust);
  }

  var aspectBias = { x: 0, scale: 1 };
  function resize() {
    var w = Math.max(1, stage.clientWidth);
    var h = Math.max(1, stage.clientHeight);
    dpr = Math.min(window.devicePixelRatio || 1, dprCap);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    var wide = camera.aspect > 1.2;
    aspectBias.x = wide ? Math.min(3.4, (camera.aspect - 1.2) * 2.5 + 1.5) : 0;
    aspectBias.scale = wide ? 1 : Math.max(0.64, camera.aspect * 0.95);
    camera.updateProjectionMatrix();
    uniforms.uPx.value = dpr * (w < 760 ? 0.85 : 1);
    if (RM) renderFrame(lastT);
  }

  var pointer = new THREE.Vector2(0, 0);
  var pointerTarget = new THREE.Vector2(0, 0);
  var pointerActive = false;
  var heroSection = document.getElementById('hero') || stage;

  function onPointerMove(e) {
    var r = heroSection.getBoundingClientRect();
    pointerTarget.set(
      ((e.clientX - r.left) / Math.max(1, r.width)) * 2 - 1,
      -(((e.clientY - r.top) / Math.max(1, r.height)) * 2 - 1)
    );
    pointerActive = true;
  }
  function onPointerLeave() {
    pointerActive = false;
    pointerTarget.set(0, 0);
  }

  var scrollP = 0;
  function onScroll() {
    scrollP = Math.min(1, Math.max(0, window.scrollY / Math.max(1, stage.clientHeight)));
  }

  function easeOutExpo(t) {
    return t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
  }

  var startT = performance.now();
  var lastT = startT;
  var elapsed = 0;
  var rafId = 0;
  var inView = true;
  var tabVisible = !document.hidden;
  var destroyed = false;
  var unproject = new THREE.Vector3();
  var prevFrame = 0;
  var sampled = 0;
  var slowFrames = 0;

  function renderFrame(now) {
    var dt = Math.min(0.05, Math.max(0.001, (now - lastT) / 1000));
    lastT = now;
    if (!RM) elapsed += dt;
    uniforms.uTime.value = RM ? 5.5 : elapsed;

    var intro = RM ? 1 : easeOutExpo(Math.min(1, (now - startT) / 2200));
    uniforms.uIntro.value = Math.min(1, intro * 1.35);

    var k = 1 - Math.pow(0.001, dt);
    pointer.lerp(pointerTarget, k * 0.9);

    var drift = RM ? 0 : elapsed;
    var dolly = 16.5 - 5.8 * intro + scrollP * 2.1;
    camera.position.set(
      Math.sin(drift * 0.11) * 0.5 + pointer.x * 0.85,
      Math.cos(drift * 0.09) * 0.35 + pointer.y * 0.55 + scrollP * 0.75,
      dolly
    );
    camera.lookAt(-aspectBias.x * 0.32, 0, 0);

    group.position.x = aspectBias.x;
    group.scale.setScalar(aspectBias.scale);
    group.rotation.y = Math.sin(drift * 0.13) * 0.2 + pointer.x * 0.16 - 0.18;
    group.rotation.x = pointer.y * -0.1;

    if (pointerActive) {
      unproject.set(pointer.x, pointer.y, 0.5).unproject(camera);
      var dir = unproject.sub(camera.position).normalize();
      var dist = -camera.position.z / dir.z;
      uniforms.uPointer.value.copy(camera.position).addScaledVector(dir, dist);
    } else {
      uniforms.uPointer.value.set(99, 99, 0);
    }

    renderer.render(scene, camera);
  }

  function loop(now) {
    rafId = 0;
    if (destroyed || !inView || !tabVisible || RM) return;
    var delta = prevFrame ? now - prevFrame : 0;
    prevFrame = now;
    renderFrame(now);
    if (sampled < 90 && elapsed > 1.2) {
      sampled++;
      if (delta > 30) slowFrames++;
      if (sampled === 90 && slowFrames > 45) {
        dpr = 1;
        renderer.setPixelRatio(1);
        renderer.setSize(stage.clientWidth, stage.clientHeight, false);
        uniforms.uPx.value = 1;
        if (dust) dust.visible = false;
      }
    }
    rafId = requestAnimationFrame(loop);
  }

  function schedule() {
    if (!rafId && !destroyed && inView && tabVisible && !RM) {
      lastT = performance.now();
      prevFrame = 0;
      rafId = requestAnimationFrame(loop);
    }
  }

  var io = new IntersectionObserver(function (entries) {
    inView = entries[0] ? entries[0].isIntersecting : true;
    if (inView) schedule();
  }, { threshold: 0 });

  stage.appendChild(canvas);
  io.observe(stage);
  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  heroSection.addEventListener('pointermove', onPointerMove, { passive: true });
  heroSection.addEventListener('pointerleave', onPointerLeave, { passive: true });
  document.addEventListener('visibilitychange', function () {
    tabVisible = !document.hidden;
    if (tabVisible) schedule();
  });
  canvas.addEventListener('webglcontextlost', function (e) {
    e.preventDefault();
    stage.classList.add('neural-fallback');
    canvas.classList.remove('is-live');
  });

  window.addEventListener('beforeunload', function () {
    destroyed = true;
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    nodeGeo.dispose();
    edgeGeo.dispose();
    if (dustGeo) dustGeo.dispose();
    nodeMat.dispose();
    edgeMat.dispose();
    if (dustMat) dustMat.dispose();
    renderer.dispose();
  }, { once: true });

  resize();
  startT = performance.now();
  renderFrame(startT);
  requestAnimationFrame(function () { canvas.classList.add('is-live'); });
  schedule();
  window.__threeReady = true;
})();
