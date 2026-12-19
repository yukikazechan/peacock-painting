/* Shared math, seeded PRNG, easing, and procedural surface textures */
window.Util = (function () {
  function clamp(v, a, b) {
    return v < a ? a : v > b ? b : v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(a, b, x) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - clamp(t, 0, 1), 3);
  }

  function easeInOutCubic(t) {
    t = clamp(t, 0, 1);
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function easeOutBack(t) {
    t = clamp(t, 0, 1);
    const c1 = 1.70158;
    const c3 = c1 + 1;
    return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
  }

  function easeOutElastic(t) {
    t = clamp(t, 0, 1);
    if (t === 0 || t === 1) return t;
    return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (2 * Math.PI) / 3) + 1;
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function hash2(x, y) {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    return s - Math.floor(s);
  }

  function mod(n, m) {
    return ((n % m) + m) % m;
  }

  function hexToRgb(hex) {
    const h = hex.replace('#', '');
    const n = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  function rgba(hex, a) {
    const [r, g, b] = hexToRgb(hex);
    return `rgba(${r},${g},${b},${a})`;
  }

  function roundRectPath(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  // Two-bone 2D IK solver (returns knee position given hip, ankle, l1, l2, bendSign)
  function solveIK(hx, hy, ax, ay, l1, l2, bendSign) {
    const dx = ax - hx;
    const dy = ay - hy;
    const d = clamp(Math.hypot(dx, dy), 0.001, l1 + l2 - 0.5);
    const cosA = clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1);
    const baseAngle = Math.atan2(dy, dx);
    const angle = baseAngle + bendSign * Math.acos(cosA);
    return {
      x: hx + Math.cos(angle) * l1,
      y: hy + Math.sin(angle) * l1
    };
  }

  // Procedural cached textures
  const textureCache = {};

  function makeCanvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    return c;
  }

  function getPattern(ctx, type) {
    if (!type || type === 'none') return null;
    if (!textureCache[type]) {
      textureCache[type] = buildTexture(type);
    }
    return ctx.createPattern(textureCache[type], 'repeat');
  }

  function buildTexture(type) {
    const size = 256;
    const c = makeCanvas(size, size);
    const g = c.getContext('2d');
    const rng = mulberry32(type.split('').reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7));

    if (type === 'stone' || type === 'rubbing') {
      const dark = type === 'rubbing';
      for (let i = 0; i < 4200; i++) {
        const x = rng() * size;
        const y = rng() * size;
        const r = 0.6 + rng() * 2.2;
        const light = rng() > 0.5;
        g.fillStyle = dark
          ? (light ? 'rgba(235,230,215,0.08)' : 'rgba(0,0,0,0.22)')
          : (light ? 'rgba(255,215,165,0.07)' : 'rgba(25,8,2,0.12)');
        g.fillRect(x, y, r, r);
      }
      g.strokeStyle = dark ? 'rgba(230,225,210,0.09)' : 'rgba(40,15,5,0.14)';
      g.lineWidth = 1;
      for (let i = 0; i < 18; i++) {
        let x = rng() * size, y = rng() * size;
        g.beginPath();
        g.moveTo(x, y);
        for (let s = 0; s < 6; s++) {
          x += (rng() - 0.5) * 38;
          y += (rng() - 0.5) * 26;
          g.lineTo(x, y);
        }
        g.stroke();
      }
    } else if (type === 'papyrus' || type === 'washi' || type === 'xuan' || type === 'parchment' || type === 'plaster' || type === 'paper') {
      const count = type === 'papyrus' ? 180 : 120;
      for (let i = 0; i < count; i++) {
        const horiz = type !== 'papyrus' || rng() > 0.45;
        g.strokeStyle = rng() > 0.5 ? 'rgba(95,62,25,0.055)' : 'rgba(255,250,235,0.07)';
        g.lineWidth = 0.7 + rng() * 1.4;
        g.beginPath();
        if (horiz) {
          const y = rng() * size;
          g.moveTo(0, y);
          g.bezierCurveTo(size * 0.3, y + (rng() - 0.5) * 6, size * 0.7, y + (rng() - 0.5) * 6, size, y);
        } else {
          const x = rng() * size;
          g.moveTo(x, 0);
          g.bezierCurveTo(x + (rng() - 0.5) * 6, size * 0.3, x + (rng() - 0.5) * 6, size * 0.7, x, size);
        }
        g.stroke();
      }
      for (let i = 0; i < 1400; i++) {
        g.fillStyle = rng() > 0.5 ? 'rgba(80,50,20,0.05)' : 'rgba(255,255,245,0.05)';
        g.fillRect(rng() * size, rng() * size, 1.5, 1.5);
      }
      if (type === 'plaster') {
        for (let i = 0; i < 14; i++) {
          g.fillStyle = 'rgba(235,205,155,0.08)';
          g.beginPath();
          g.arc(rng() * size, rng() * size, 6 + rng() * 20, 0, Math.PI * 2);
          g.fill();
        }
      }
    } else if (type === 'porcelain') {
      // Subtle ice-crackle (冰裂开片)
      const pts = [];
      for (let i = 0; i < 24; i++) pts.push([rng() * size, rng() * size]);
      g.strokeStyle = 'rgba(70,105,148,0.14)';
      g.lineWidth = 0.9;
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i][0] - pts[j][0], pts[i][1] - pts[j][1]);
          if (d < 85 && rng() > 0.25) {
            g.beginPath();
            g.moveTo(pts[i][0], pts[i][1]);
            const mx = (pts[i][0] + pts[j][0]) / 2 + (rng() - 0.5) * 14;
            const my = (pts[i][1] + pts[j][1]) / 2 + (rng() - 0.5) * 14;
            g.quadraticCurveTo(mx, my, pts[j][0], pts[j][1]);
            g.stroke();
          }
        }
      }
      for (let i = 0; i < 600; i++) {
        g.fillStyle = 'rgba(255,255,255,0.12)';
        g.fillRect(rng() * size, rng() * size, 2, 2);
      }
    } else if (type === 'canvas' || type === 'impasto') {
      g.lineWidth = 1;
      for (let x = 0; x < size; x += 4) {
        g.strokeStyle = x % 8 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.045)';
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, size); g.stroke();
      }
      for (let y = 0; y < size; y += 4) {
        g.strokeStyle = y % 8 === 0 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.04)';
        g.beginPath(); g.moveTo(0, y); g.lineTo(size, y); g.stroke();
      }
    } else if (type === 'terracotta') {
      for (let i = 0; i < 1800; i++) {
        g.fillStyle = rng() > 0.5 ? 'rgba(30,10,5,0.06)' : 'rgba(255,205,150,0.06)';
        g.fillRect(rng() * size, rng() * size, 1.5, 1.5);
      }
      for (let y = 0; y < size; y += 6) {
        g.strokeStyle = 'rgba(25,10,5,0.03)';
        g.beginPath(); g.moveTo(0, y); g.lineTo(size, y); g.stroke();
      }
    } else if (type === 'crt' || type === 'vhs') {
      for (let y = 0; y < size; y += 3) {
        g.fillStyle = type === 'crt' ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.12)';
        g.fillRect(0, y, size, 1.2);
      }
    } else if (type === 'poster' || type === 'screen') {
      for (let i = 0; i < 1800; i++) {
        g.fillStyle = rng() > 0.5 ? 'rgba(255,245,220,0.04)' : 'rgba(30,15,5,0.045)';
        g.fillRect(rng() * size, rng() * size, 1.8, 1.8);
      }
    } else if (type === 'blueprint') {
      for (let i = 0; i < 900; i++) {
        g.fillStyle = 'rgba(255,255,255,0.025)';
        g.fillRect(rng() * size, rng() * size, 1.2, 1.2);
      }
    }
    return c;
  }

  return {
    clamp, lerp, smoothstep, easeOutCubic, easeInOutCubic, easeOutBack, easeOutElastic,
    mulberry32, hash2, mod, hexToRgb, rgba, roundRectPath, solveIK, getPattern
  };
})();
