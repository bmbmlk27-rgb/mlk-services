// ===== LOADER : LE LOGO SE FORME EN ÉTINCELLES PUIS EXPLOSE =====
// Des étincelles flottent dans le noir, se rassemblent en spirale pour former le logo MLK SERVICES
// en 3D puis se soudent en un logo plein et net, un message « Bienvenue » apparaît, puis le logo
// explose en particules lumineuses qui se divisent à leur tour en dévoilant le site.
// Rendu sur un <canvas> 2D avec une projection en perspective : léger et immédiat, sans Three.js.

const STORAGE_KEY = 'mlkLoaderSeen';
const LOGO_SRC = '/images/logo-mask.png';
const LOGO_RATIO = 296 / 454; // hauteur / largeur du logo
const FOCALE = 900; // perspective en pixels
const TAU = Math.PI * 2;

// Chronologie (secondes), comptée à partir du moment où la forme du logo est prête
const T = {
  gather: 3.2, // durée du rassemblement de l'ensemble
  fuse: 3.5, // les étincelles se soudent en un logo plein…
  fuseDur: 1.0, // …pendant cette durée
  message: 4.1, // « Bienvenue » apparaît
  sweep: 4.7, // un reflet balaie le logo…
  sweepDur: 1.2, // …pendant cette durée
  charge: 6.2, // le logo se contracte avant d'exploser
  explode: 6.6, // explosion
  release: 0.8, // l'accueil démarre ce temps après l'explosion, quand les étincelles se dispersent
};

const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const easeInOutCubic = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const easeOutCubic = (k) => 1 - Math.pow(1 - k, 3);

// Petite image d'étincelle (cœur blanc + halo), dessinée une fois puis réutilisée
function makeSprite(r, g, b) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g2 = c.getContext('2d');
  const grad = g2.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.16, `rgba(${r},${g},${b},0.9)`);
  grad.addColorStop(0.42, `rgba(${r},${g},${b},0.2)`);
  grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
  g2.fillStyle = grad;
  g2.fillRect(0, 0, size, size);
  return c;
}

// Forme du logo en noir sur fond transparent, à la taille voulue (ou le nom écrit, en secours).
// L'opacité vient de la noirceur du pixel : l'image marche avec un fond transparent comme avec un fond blanc.
function logoMask(img, w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true });
  if (img) {
    g.drawImage(img, 0, 0, w, h);
  } else {
    g.fillStyle = '#000';
    g.textAlign = 'center';
    g.font = `800 ${Math.round(h * 0.66)}px "Space Grotesk", Arial, sans-serif`;
    g.fillText('MLK', w / 2, h * 0.72);
    g.font = `500 ${Math.round(h * 0.15)}px "Space Grotesk", Arial, sans-serif`;
    g.fillText('S E R V I C E S', w / 2, h * 0.97);
  }
  const im = g.getImageData(0, 0, w, h);
  const d = im.data;
  let any = false;
  for (let i = 0; i < d.length; i += 4) {
    const a = Math.round(d[i + 3] * (1 - (d[i] + d[i + 1] + d[i + 2]) / 765));
    d[i] = d[i + 1] = d[i + 2] = 0;
    d[i + 3] = a;
    if (a > 128) any = true;
  }
  if (!any && img) return logoMask(null, w, h);
  g.putImageData(im, 0, 0);
  return c;
}

// Points répartis sur la forme du logo, en unités « largeur du logo » (x de -0.5 à 0.5)
function sampleLogo(mask, count) {
  const sw = mask.width;
  const sh = mask.height;
  const data = mask.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, sw, sh).data;
  const on = (x, y) => x >= 0 && y >= 0 && x < sw && y < sh && data[(y * sw + x) * 4 + 3] > 128;

  // Les contours sont privilégiés : ce sont eux qui rendent le logo lisible
  const edge = [];
  const fill = [];
  for (let y = 0; y < sh; y++) {
    for (let x = 0; x < sw; x++) {
      if (!on(x, y)) continue;
      const inside = on(x - 1, y) && on(x + 1, y) && on(x, y - 1) && on(x, y + 1);
      (inside ? fill : edge).push(x, y);
    }
  }

  const points = [];
  const pick = (list, n, isEdge) => {
    const total = list.length / 2;
    for (let i = 0; i < n && total; i++) {
      const j = (Math.random() * total) | 0;
      points.push({
        u: (list[j * 2] + Math.random()) / sw - 0.5,
        v: ((list[j * 2 + 1] + Math.random()) / sh - 0.5) * LOGO_RATIO,
        edge: isEdge,
      });
    }
  };
  const nEdge = Math.min(edge.length / 2, Math.round(count * 0.5));
  pick(edge, nEdge, true);
  pick(fill.length ? fill : edge, count - nEdge, false);
  return points;
}

// Logo plein, préparé une fois : face argentée, tranche sombre pour le relief, halo flouté
function makeSolidLogo(mask) {
  const w = mask.width;
  const h = mask.height;
  const tint = (paint) => {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.drawImage(mask, 0, 0);
    g.globalCompositeOperation = 'source-in';
    g.fillStyle = paint(g);
    g.fillRect(0, 0, w, h);
    return c;
  };
  const face = tint((g) => {
    const grad = g.createLinearGradient(0, 0, w * 0.3, h);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.55, '#c9cdd6');
    grad.addColorStop(1, '#f2f3f6');
    return grad;
  });
  const sideNear = tint(() => '#4a4d55');
  const sideFar = tint(() => '#1d1f23');
  const pad = Math.round(w * 0.04);
  const glow = document.createElement('canvas');
  glow.width = w + pad * 2;
  glow.height = h + pad * 2;
  const gg = glow.getContext('2d');
  gg.filter = `blur(${Math.round(w * 0.014)}px)`;
  gg.drawImage(tint(() => '#ffffff'), pad, pad);
  // Toile de travail pour le reflet qui balaie la face
  const work = document.createElement('canvas');
  work.width = w;
  work.height = h;
  return { face, sideNear, sideFar, glow, pad, work, w, h };
}

export function initIntro() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Ajouter ?intro à l'adresse pour revoir l'animation
  const forced = new URLSearchParams(window.location.search).has('intro');

  let alreadySeen = false;
  try { alreadySeen = sessionStorage.getItem(STORAGE_KEY) === '1'; } catch (e) {}
  // Affiché une fois par visite (onglet), pas à chaque rechargement
  if (alreadySeen && !forced) return;
  try { sessionStorage.setItem(STORAGE_KEY, '1'); } catch (e) {}

  const root = document.documentElement;
  const letters = [...'Bienvenue'].map((l, i) => `<span style="--i:${i}">${l}</span>`).join('');

  const loader = document.createElement('div');
  loader.className = 'site-loader';
  loader.id = 'siteLoader';
  loader.setAttribute('role', 'status');
  loader.setAttribute('aria-label', 'Chargement de MLK Services');
  loader.innerHTML = `
    <div class="loader-bg" aria-hidden="true"></div>
    ${reduceMotion
      ? `<img class="loader-logo-static" src="${LOGO_SRC}" alt="">`
      : '<canvas class="loader-canvas" aria-hidden="true"></canvas>'}
    <div class="loader-msg">
      <p class="loader-msg__title" aria-label="Bienvenue">${letters}</p>
      <p class="loader-msg__sub">Création web<i></i>Visibilité<i></i>Performance</p>
    </div>
    <button class="loader-skip" type="button">Passer l'intro</button>
  `;
  document.body.appendChild(loader);

  root.style.overflow = 'hidden';
  // L'entrée en scène de l'accueil attend la fin du chargement
  root.classList.add('intro-playing');

  let released = false;
  function release() {
    if (released) return;
    released = true;
    root.style.overflow = '';
    root.classList.remove('intro-playing');
    window.dispatchEvent(new Event('intro:done'));
  }

  // ---------- Mouvement réduit : logo fixe, message, puis fondu ----------
  if (reduceMotion) {
    loader.classList.add('reduced', 'show-msg');
    const end = () => {
      loader.classList.add('is-done');
      release();
      setTimeout(() => loader.remove(), 600);
    };
    const timer = setTimeout(end, 1300);
    loader.querySelector('.loader-skip').addEventListener('click', () => { clearTimeout(timer); end(); });
    return;
  }

  // ---------- Scène ----------
  const canvas = loader.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  const sprites = [makeSprite(232, 238, 255), makeSprite(255, 224, 178)]; // blanc froid, blanc chaud

  let W = 0, H = 0, L = 0, cx = 0, cy = 0, kL = 1;
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    L = Math.min(520, W * 0.74, (H * 0.42) / LOGO_RATIO); // largeur du logo en pixels
    kL = L / 520;
    cx = W / 2;
    cy = H * 0.44;
    loader.style.setProperty('--msg-top', `${Math.round(cy + (L * LOGO_RATIO) / 2 + Math.max(30, L * 0.12))}px`);
  }
  resize();
  window.addEventListener('resize', resize);

  // Moins de particules sur téléphone et sur les petites machines
  const small = W < 700 || (navigator.hardwareConcurrency || 8) <= 4;
  const COUNT = small ? 1300 : 2400;
  const MAX = Math.round(COUNT * 1.8);

  // Braises qui montent doucement en arrière-plan, pendant toute l'intro
  const embers = Array.from({ length: small ? 28 : 60 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.2,
    vy: -(0.15 + Math.random() * 0.5),
    size: 0.5 + Math.random(),
    phase: Math.random() * TAU,
    tw: 1 + Math.random() * 3,
    sprite: Math.random() < 0.35 ? 1 : 0,
  }));

  let parts = [];
  let solid = null;
  // Dernière pose du logo, reprise au moment où il se brise
  let pose = { rotY: 0, rotX: 0, scale: L, fk: 0 };
  let ready = false;
  let t0 = 0;
  let exploded = false;
  let exploT = 0;
  let msgShown = false;
  let done = false;
  let raf = 0;
  let last = performance.now();
  let emberFade = 0;
  // Mesure de fluidité : si l'appareil peine, on allège la scène une fois
  let slowFrames = 0;
  let measured = 0;
  let lightened = false;

  // ---------- Construction des particules une fois la forme connue ----------
  function build(img) {
    const points = sampleLogo(logoMask(img, 360, Math.round(360 * LOGO_RATIO)), COUNT);
    solid = makeSolidLogo(logoMask(img, 1000, Math.round(1000 * LOGO_RATIO)));
    const spanX = (W / L) * 1.3;
    const spanY = (H / L) * 1.3;
    parts = points.map((pt) => ({
      // Point de départ : dispersé dans tout l'écran et en profondeur
      sx: (Math.random() - 0.5) * spanX,
      sy: (Math.random() - 0.5) * spanY,
      sz: (Math.random() - 0.5) * 1.6,
      // Place dans le logo, avec une épaisseur pour le relief
      tx: pt.u,
      ty: pt.v,
      tz: (Math.random() - 0.5) * 0.07,
      // De gauche à droite, avec du désordre
      delay: 0.2 + (pt.u + 0.5) * 0.8 + Math.random() * 0.6,
      dur: 1.5 + Math.random() * 0.7,
      swirl: (Math.random() - 0.5) * 0.7,
      size: (pt.edge ? 0.75 : 0.55) + Math.random() * 0.6,
      phase: Math.random() * TAU,
      tw: 2 + Math.random() * 4,
      sprite: Math.random() < 0.2 ? 1 : 0,
      px: NaN, py: NaN, x: 0, y: 0, z: 0,
    }));
  }

  function onReady(img) {
    if (ready || done) return;
    ready = true;
    build(img);
    t0 = performance.now();
  }
  // Le rassemblement attend que la page ait fini de charger (2 s au plus) : sinon le chargement
  // des scripts et des images du site provoque des à-coups. Les braises flottent en attendant.
  const pageLoaded = new Promise((resolve) => {
    if (document.readyState === 'complete') resolve();
    else window.addEventListener('load', resolve, { once: true });
  });
  const imgLoaded = new Promise((resolve) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = LOGO_SRC;
  });
  const settle = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  Promise.all([imgLoaded, Promise.race([pageLoaded, new Promise((r) => setTimeout(r, 2000))])])
    .then(([img]) => settle().then(() => onReady(img)));

  // ---------- Braises ----------
  function drawEmbers(dt, time) {
    const f = dt * 60;
    for (const e of embers) {
      e.x += e.vx * f + Math.sin(time * 0.8 + e.phase) * 0.15;
      e.y += e.vy * f;
      if (e.y < -10) { e.y = H + 10; e.x = Math.random() * W; }
      const a = (0.25 + 0.35 * Math.sin(time * e.tw + e.phase)) * emberFade;
      if (a <= 0.01) continue;
      const d = e.size * 9;
      ctx.globalAlpha = a;
      ctx.drawImage(sprites[e.sprite], e.x - d / 2, e.y - d / 2, d, d);
    }
  }

  // ---------- Logo plein, posé exactement là où sont les étincelles ----------
  // Une légère rotation se traduit par un écrasement horizontal et la tranche qui apparaît sur le côté.
  function drawSolid(alpha, rotY, rotX, w, glow, sweep, ox = 0, oy = 0) {
    if (!solid || alpha <= 0.01) return;
    const h = w * LOGO_RATIO;
    const fw = w * Math.cos(rotY);
    const fh = h * Math.cos(rotX);
    const half = w * 0.035; // demi-épaisseur, la même que celle du nuage de particules
    const shiftX = Math.sin(rotY) * half;
    const shiftY = -Math.sin(rotX) * half;
    const x0 = cx + ox - fw / 2;
    const y0 = cy + oy - fh / 2;

    ctx.save();
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;
    // Tranche : de l'arrière (sombre) vers l'avant
    const LAYERS = 7;
    for (let i = LAYERS; i >= 1; i--) {
      const k = (i / LAYERS) * 2 - 1; // 1 = arrière, -1 = avant
      ctx.drawImage(k > 0 ? solid.sideFar : solid.sideNear, x0 + shiftX * k, y0 + shiftY * k, fw, fh);
    }
    const fx = x0 - shiftX;
    const fy = y0 - shiftY;
    // Halo lumineux autour des lettres
    const mx = fw / solid.w;
    const my = fh / solid.h;
    ctx.globalCompositeOperation = 'lighter';
    ctx.globalAlpha = alpha * (0.3 + glow * 0.5);
    ctx.drawImage(solid.glow, fx - solid.pad * mx, fy - solid.pad * my, solid.glow.width * mx, solid.glow.height * my);
    // Face avant
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = alpha;
    ctx.drawImage(solid.face, fx, fy, fw, fh);
    // Reflet en biais qui balaie la face
    if (sweep !== null) {
      const g = solid.work.getContext('2d');
      const bx = (sweep + 0.5) * solid.w;
      g.globalCompositeOperation = 'source-over';
      g.clearRect(0, 0, solid.w, solid.h);
      g.drawImage(solid.face, 0, 0);
      g.globalCompositeOperation = 'source-in';
      const grad = g.createLinearGradient(bx - solid.w * 0.09, 0, bx + solid.w * 0.09, solid.h * 0.3);
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.95)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, solid.w, solid.h);
      ctx.drawImage(solid.work, fx, fy, fw, fh);
    }
    ctx.restore();
  }

  // ---------- Rassemblement : les étincelles forment le logo ----------
  function drawGather(t) {
    const gk = easeInOutCubic(clamp((t - 0.2) / T.gather));
    // Soudure : le logo devient plein, et son balancement se calme pour qu'on le lise bien
    const fk = easeInOutCubic(clamp((t - T.fuse) / T.fuseDur));
    const sway = 0.3 * (1 - 0.6 * fk);
    // Le logo arrive de biais puis se balance doucement
    const rotY = -0.95 * (1 - gk) + Math.sin(t * 1.05) * sway * gk;
    const rotX = 0.16 * (1 - gk) + (0.08 + Math.sin(t * 0.8) * 0.05 * (1 - 0.5 * fk)) * gk;
    const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
    const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

    const charge = clamp((t - T.charge) / (T.explode - T.charge));
    const scale = (1 - 0.08 * charge * charge) * L;
    const sweepOn = t > T.sweep && t < T.sweep + T.sweepDur;
    const sweep = -0.8 + ((t - T.sweep) / T.sweepDur) * 1.6;
    const fadeIn = clamp(t / 0.8);
    const tremble = charge * charge * 0.004;

    drawSolid(fk, rotY, rotX, scale, charge, sweepOn ? sweep : null,
      Math.sin(t * 47) * tremble * scale, Math.cos(t * 53) * tremble * scale);
    pose = { rotY, rotX, scale, fk };
    // Une fois soudées, les étincelles ne font plus que scintiller par-dessus
    const glitter = 1 - 0.5 * fk;
    const shrink = 1 - 0.3 * fk;

    ctx.beginPath();
    for (const p of parts) {
      const k = clamp((t - p.delay) / p.dur);
      const r = 1 - easeInOutCubic(k);
      // Trajet en spirale vers sa place
      const a = p.swirl * r * 3;
      const ca = Math.cos(a), sa = Math.sin(a);
      const dx = p.sx - p.tx, dy = p.sy - p.ty, dz = p.sz - p.tz;
      let lx = p.tx + (dx * ca - dz * sa) * r;
      let ly = p.ty + dy * r;
      const lz = p.tz + (dx * sa + dz * ca) * r;
      if (tremble) {
        // Le logo frémit juste avant d'exploser
        lx += Math.sin(t * 47 + p.phase) * tremble;
        ly += Math.cos(t * 53 + p.phase) * tremble;
      }
      // Rotation 3D puis projection
      const x = lx * scale, y = ly * scale, z = lz * scale;
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      const y1 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      const s = FOCALE / (FOCALE + z2);
      const px = cx + x1 * s, py = cy + y1 * s;
      p.x = x1; p.y = y1; p.z = z2;

      // Luminosité : scintillement, éclat à l'arrivée, reflet, montée avant l'explosion
      let b = (0.35 + 0.65 * (1 - r)) * (0.62 + 0.38 * Math.sin(t * p.tw + p.phase));
      const land = (t - p.delay - p.dur) * 7;
      b += Math.exp(-land * land) * 0.9;
      if (sweepOn) b += Math.max(0, 1 - Math.abs(p.tx - sweep) / 0.07) * 0.9;
      b = (b + charge * 0.6) * fadeIn;

      // Traînée pendant le vol
      if (k > 0 && k < 1 && p.px === p.px) { ctx.moveTo(p.px, p.py); ctx.lineTo(px, py); }
      p.px = px; p.py = py;

      const d = p.size * 9 * s * kL ** 0.5 * (1 + Math.min(b, 1.6) * 0.35) * shrink;
      ctx.globalAlpha = Math.min(b * glitter, 1);
      ctx.drawImage(sprites[p.sprite], px - d / 2, py - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(225,232,255,0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // ---------- Explosion ----------
  function explodeInit() {
    for (const p of parts) {
      const len = Math.hypot(p.x, p.y * 1.2, p.z) || 1;
      const sp = (2 + Math.pow(Math.random(), 1.6) * 17) * kL;
      p.vx = (p.x / len) * sp + (Math.random() - 0.5) * 2 * kL;
      p.vy = (p.y / len) * sp + (Math.random() - 0.5) * 2 * kL - 1.5 * kL;
      p.vz = (p.z / len) * sp + (Math.random() - 0.5) * 8 * kL;
      p.age = 0;
      p.life = 1.3 + Math.random() * 1.3;
      p.splitAt = Math.random() < 0.35 ? 0.15 + Math.random() * 0.45 : Infinity;
      p.gen = 0;
    }
  }

  // Une particule se divise en deux ou trois plus petites
  function split(p) {
    p.splitAt = Infinity;
    if (parts.length >= MAX) return;
    const n = 2;
    for (let i = 0; i < n; i++) {
      const th = Math.random() * TAU;
      const ph = Math.acos(2 * Math.random() - 1);
      const sp = (1.5 + Math.random() * 5) * kL;
      parts.push({
        x: p.x, y: p.y, z: p.z,
        vx: p.vx * 0.5 + Math.sin(ph) * Math.cos(th) * sp,
        vy: p.vy * 0.5 + Math.sin(ph) * Math.sin(th) * sp,
        vz: p.vz * 0.5 + Math.cos(ph) * sp,
        size: p.size * 0.65,
        age: 0,
        life: 0.6 + Math.random() * 0.9,
        splitAt: p.gen === 0 && Math.random() < 0.2 ? 0.2 + Math.random() * 0.3 : Infinity,
        gen: p.gen + 1,
        phase: Math.random() * TAU,
        sprite: p.sprite,
      });
    }
    p.size *= 0.75;
  }

  function stepExplosion(dt) {
    const f = dt * 60;
    const drag = Math.pow(0.972, f);
    const grav = 0.035 * kL * f;
    const trails = [new Path2D(), new Path2D(), new Path2D()];

    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i];
      p.age += dt;
      if (p.age >= p.life || FOCALE + p.z < 80) {
        parts[i] = parts[parts.length - 1];
        parts.pop();
        continue;
      }
      p.vx *= drag;
      p.vy = p.vy * drag + grav;
      p.vz *= drag;
      const ox = p.x, oy = p.y, oz = p.z;
      p.x += p.vx * f;
      p.y += p.vy * f;
      p.z += p.vz * f;
      if (p.age >= p.splitAt) split(p);

      const s = FOCALE / (FOCALE + p.z);
      const so = FOCALE / (FOCALE + oz);
      const X = cx + p.x * s, Y = cy + p.y * s;
      const OX = cx + ox * so, OY = cy + oy * so;
      const life = 1 - p.age / p.life;
      const a = Math.pow(life, 1.5) * (0.8 + 0.2 * Math.sin(p.age * 22 + p.phase));

      // Traînée lumineuse derrière chaque particule, regroupée par intensité
      const trail = trails[a > 0.6 ? 0 : a > 0.3 ? 1 : 2];
      trail.moveTo(X - (X - OX) * 2.5, Y - (Y - OY) * 2.5);
      trail.lineTo(X, Y);

      const d = p.size * 9 * s * kL ** 0.5 * (0.6 + 0.4 * life);
      ctx.globalAlpha = a;
      ctx.drawImage(sprites[p.sprite], X - d / 2, Y - d / 2, d, d);
    }
    ctx.globalAlpha = 1;
    ctx.lineCap = 'round';
    [[0.5, 1.4], [0.28, 1], [0.12, 0.7]].forEach(([alpha, width], i) => {
      ctx.strokeStyle = `rgba(235,240,255,${alpha})`;
      ctx.lineWidth = width;
      ctx.stroke(trails[i]);
    });
  }

  // Éclair au centre et onde de choc
  function drawFlash(te) {
    if (te < 0.7) {
      const k = te / 0.7;
      const r = L * (0.3 + k * 0.9);
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      grad.addColorStop(0, `rgba(255,255,255,${(1 - k) * (1 - k) * 0.85})`);
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = grad;
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    if (te < 1.2) {
      const k = te / 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, easeOutCubic(k) * Math.hypot(W, H) * 0.55, 0, TAU);
      ctx.strokeStyle = `rgba(255,255,255,${(1 - k) * 0.45})`;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  // ---------- Boucle ----------
  function frame(now) {
    if (done) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'lighter';

    emberFade = exploded ? Math.max(0, emberFade - dt * 1.2) : Math.min(1, emberFade + dt * 1.2);

    // Pendant le début du rassemblement, on vérifie que l'appareil suit (≈ 45 images par seconde)
    // (les toutes premières images, ralenties par le chargement de la page, ne comptent pas)
    if (ready && !lightened && measured < 60 && now - t0 > 600) {
      measured++;
      if (dt > 0.022) slowFrames++;
      if (slowFrames > 20) {
        lightened = true;
        parts = parts.filter((_, i) => i % 2 === 0);
        parts.forEach((p) => { p.size *= 1.25; });
      }
    }
    drawEmbers(dt, now / 1000);

    if (ready) {
      const t = (now - t0) / 1000;
      if (!msgShown && t >= T.message) {
        msgShown = true;
        loader.classList.add('show-msg');
      }
      if (!exploded) {
        drawGather(t);
        if (t >= T.explode) {
          exploded = true;
          exploT = now;
          explodeInit();
          loader.classList.add('is-exploding');
          // L'accueil commence son entrée quand les étincelles se sont dispersées
          setTimeout(release, T.release * 1000);
          setTimeout(finish, 9000); // filet de sécurité si l'animation est interrompue
        }
      } else {
        const te = (now - exploT) / 1000;
        // Le logo plein se brise : il s'efface en un éclair pendant que ses particules s'envolent
        if (te < 0.3) {
          const k = te / 0.3;
          drawSolid(pose.fk * (1 - k) * (1 - k), pose.rotY, pose.rotX, pose.scale * (1 + k * 0.15), 1, null);
        }
        stepExplosion(dt);
        drawFlash(te);
        if ((!parts.length && te > 1.2) || te > 4.5) { finish(); return; }
      }
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);

  function finish() {
    if (done) return;
    done = true;
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    window.removeEventListener('keydown', onKey);
    release();
    loader.remove();
  }

  // ---------- Passer l'intro ----------
  function skip() {
    if (exploded || done) return;
    if (ready) {
      // On saute directement à l'explosion
      t0 = performance.now() - T.explode * 1000;
    } else {
      loader.classList.add('is-done');
      release();
      setTimeout(finish, 600);
    }
  }
  function onKey(e) {
    if (e.key === 'Escape') skip();
  }
  loader.querySelector('.loader-skip').addEventListener('click', skip);
  window.addEventListener('keydown', onKey);
}
