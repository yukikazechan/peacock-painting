/* 24 Era-Specific 2.5D Standing Picture Frames / Portals for《孔雀穿画》 */
window.Frames = (function () {
  const { rgba, roundRectPath } = window.Util;

  function getGeometry(fx, groundY, H) {
    const topY = Math.max(46, groundY - Math.min(H * 0.62, 410));
    const botY = groundY + 12;
    const depthX = 34;     // 2.5D perspective slant
    const depthY = 20;
    const thickness = 26;
    return {
      fx, topY, botY, depthX, depthY, thickness,
      h: botY - topY,
      // Back post (further from camera, behind peacock)
      bxTop: fx - depthX,
      bxBot: fx - depthX,
      byTop: topY + depthY,
      byBot: botY - depthY,
      // Front post (closer to camera, in front of peacock)
      fxTop: fx + depthX,
      fxBot: fx + depthX,
      fyTop: topY - depthY,
      fyBot: botY + depthY
    };
  }

  function framePalette(station) {
    const s = station;
    const map = {
      stone: { main: '#6c3e26', hi: '#c9884c', dark: '#2b150b', glow: '#f3b772' },
      egypt: { main: '#c99b44', hi: '#f2d079', dark: '#225f6b', glow: '#4fd1c5' },
      greek: { main: '#1e1410', hi: '#d9713b', dark: '#0f0907', glow: '#f6b368' },
      han: { main: '#2a2c2f', hi: '#dcd7c9', dark: '#141517', glow: '#eae6da' },
      dunhuang: { main: '#9a3625', hi: '#f0cb6c', dark: '#235e5a', glow: '#ffd670' },
      scroll: { main: '#7a5c3c', hi: '#dcd1b4', dark: '#3d2c1b', glow: '#e8dec4' },
      gothic: { main: '#8a5d1c', hi: '#f7d560', dark: '#4a1b19', glow: '#ffe17d' },
      persian: { main: '#17447a', hi: '#f3c34d', dark: '#0b2240', glow: '#66d9e8' },
      wood: { main: '#7a5230', hi: '#c9a16d', dark: '#3f2614', glow: '#f0d4a0' },
      porcelain: { main: '#edf2f5', hi: '#1b509c', dark: '#113368', glow: '#6ba8f2' },
      theater: { main: '#7c1c16', hi: '#f7be59', dark: '#240b06', glow: '#ffdc7b' },
      ukiyoe: { main: '#2b435c', hi: '#f0dfbe', dark: '#14202b', glow: '#e05d40' },
      papercut: { main: '#c71d25', hi: '#ffe169', dark: '#7c0f15', glow: '#ff926b' },
      gilt: { main: '#b88a2e', hi: '#fbe496', dark: '#593d12', glow: '#fff0ad' },
      gilt_thick: { main: '#a87d22', hi: '#f7d348', dark: '#203b70', glow: '#ffe86e' },
      darkwood: { main: '#3d2028', hi: '#e87836', dark: '#1b0d14', glow: '#ff9a3c' },
      steel_red: { main: '#151515', hi: '#d62828', dark: '#090909', glow: '#ff4242' },
      draft: { main: '#0f4a92', hi: '#ffffff', dark: '#082752', glow: '#9fe2ff' },
      crt: { main: '#17231a', hi: '#3cff7e', dark: '#070f0a', glow: '#3cff7e' },
      terminal: { main: '#182419', hi: '#ffb443', dark: '#050806', glow: '#39f076' },
      pixel: { main: '#a65120', hi: '#f8d840', dark: '#30160a', glow: '#ffec70' },
      neon: { main: '#29124d', hi: '#ff4fa3', dark: '#120724', glow: '#39f7ff' },
      wire: { main: '#1a234d', hi: '#62f5d8', dark: '#0b0e24', glow: '#9f87ff' },
      ide: { main: '#252a38', hi: '#7dcfff', dark: '#13161f', glow: '#7dcfff' }
    };
    return map[s.frame] || { main: s.bg2, hi: s.accent, dark: s.ink, glow: s.accent };
  }

  // Draws the back half of the standing frame (behind peacock)
  function drawBack(ctx, fx, groundY, H, prevStation, nextStation, time, pulse) {
    const g = getGeometry(fx, groundY, H);
    const p1 = framePalette(prevStation);
    const p2 = framePalette(nextStation);

    ctx.save();
    // Ground contact shadow under frame
    const shGrad = ctx.createRadialGradient(fx, groundY + 6, 8, fx, groundY + 6, 95);
    shGrad.addColorStop(0, 'rgba(0,0,0,0.34)');
    shGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.ellipse(fx, groundY + 8, 92, 16, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner luminous portal plane aura (right at the slicing seam!)
    const auraW = 26 + pulse * 14;
    const aura = ctx.createLinearGradient(fx - auraW, 0, fx + auraW, 0);
    aura.addColorStop(0, rgba(p1.glow, 0));
    aura.addColorStop(0.5, rgba(p2.glow, 0.34 + pulse * 0.2));
    aura.addColorStop(1, rgba(p2.glow, 0));
    ctx.fillStyle = aura;
    ctx.fillRect(fx - auraW, g.topY - 12, auraW * 2, g.h + 24);

    // Back pillar (painted in previous era palette)
    const w = g.thickness * 0.72;
    ctx.fillStyle = p1.dark;
    ctx.fillRect(g.bxTop - w * 0.5, g.byTop - 10, w, g.byBot - g.byTop + 20);
    ctx.fillStyle = p1.main;
    ctx.fillRect(g.bxTop - w * 0.38, g.byTop - 8, w * 0.76, g.byBot - g.byTop + 16);
    // Highlight stripe on back pillar
    ctx.fillStyle = rgba(p1.hi, 0.65);
    ctx.fillRect(g.bxTop + w * 0.14, g.byTop - 4, 4, g.byBot - g.byTop + 8);

    // Top lintel back edge connecting back->front
    ctx.beginPath();
    ctx.moveTo(g.bxTop - 10, g.byTop - 16);
    ctx.lineTo(g.fxTop + 10, g.fyTop - 16);
    ctx.lineTo(g.fxTop + 10, g.fyTop + 8);
    ctx.lineTo(g.bxTop - 10, g.byTop + 8);
    ctx.closePath();
    ctx.fillStyle = p1.dark;
    ctx.fill();

    // Bottom threshold sill
    ctx.beginPath();
    ctx.moveTo(g.bxBot - 12, g.byBot - 6);
    ctx.lineTo(g.fxBot + 12, g.fyBot - 6);
    ctx.lineTo(g.fxBot + 12, g.fyBot + 16);
    ctx.lineTo(g.bxBot - 12, g.byBot + 16);
    ctx.closePath();
    const sillG = ctx.createLinearGradient(g.bxBot, 0, g.fxBot, 0);
    sillG.addColorStop(0, p1.main);
    sillG.addColorStop(0.5, p1.hi);
    sillG.addColorStop(1, p2.main);
    ctx.fillStyle = sillG;
    ctx.fill();

    // Thin vertical energy seam line (back half)
    ctx.save();
    ctx.strokeStyle = rgba(p2.glow, 0.7 + Math.sin(time * 8) * 0.2);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(fx, g.topY);
    ctx.lineTo(fx, g.botY);
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  // Draws the front half of the standing frame (in front of peacock, creating true 3D pass-through!)
  function drawFront(ctx, fx, groundY, H, prevStation, nextStation, time, pulse) {
    const g = getGeometry(fx, groundY, H);
    const p1 = framePalette(prevStation);
    const p2 = framePalette(nextStation);

    ctx.save();
    // Slanted top ornate molding
    ctx.beginPath();
    ctx.moveTo(g.bxTop - 14, g.byTop - 22);
    ctx.lineTo(g.fxTop + 16, g.fyTop - 24);
    ctx.lineTo(g.fxTop + 16, g.fyTop + 6);
    ctx.lineTo(g.bxTop - 14, g.byTop + 6);
    ctx.closePath();
    const topGrad = ctx.createLinearGradient(g.bxTop, 0, g.fxTop, 0);
    topGrad.addColorStop(0, p1.main);
    topGrad.addColorStop(0.5, p2.hi);
    topGrad.addColorStop(1, p2.main);
    ctx.fillStyle = topGrad;
    ctx.fill();
    ctx.strokeStyle = p2.dark;
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Glowing trim line along top aperture
    ctx.strokeStyle = rgba(p2.glow, 0.85);
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(g.bxTop - 6, g.byTop + 4);
    ctx.lineTo(g.fxTop + 8, g.fyTop + 4);
    ctx.stroke();

    // Front vertical pillar (painted in next era palette!)
    const w = g.thickness;
    const x0 = g.fxTop - w * 0.5;
    const y0 = g.fyTop - 22;
    const ph = g.fyBot - g.fyTop + 36;

    // Slight drop shadow onto the right scene
    ctx.fillStyle = 'rgba(0,0,0,0.24)';
    ctx.fillRect(x0 + 8, y0 + 6, w, ph);

    // Body
    if (nextStation.frame === 'neon' || nextStation.frame === 'crt' || nextStation.frame === 'wire') {
      ctx.shadowColor = p2.glow;
      ctx.shadowBlur = 18;
    }
    ctx.fillStyle = p2.dark;
    roundRectPath(ctx, x0, y0, w, ph, nextStation.frame === 'pixel' ? 0 : 4);
    ctx.fill();

    ctx.fillStyle = p2.main;
    roundRectPath(ctx, x0 + 3, y0 + 4, w - 6, ph - 8, nextStation.frame === 'pixel' ? 0 : 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Style-specific molding ornament along the front pillar!
    drawPillarOrnament(ctx, x0, y0, w, ph, nextStation, p2, time);

    // Glowing inner slice line on the leading edge of front pillar
    ctx.strokeStyle = rgba(p2.glow, 0.9);
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x0 + 2, y0 + 6);
    ctx.lineTo(x0 + 2, y0 + ph - 6);
    ctx.stroke();

    // Top-right corner medallion
    const mx = g.fxTop;
    const my = g.fyTop - 10;
    ctx.fillStyle = p2.hi;
    ctx.beginPath();
    if (nextStation.frame === 'pixel') {
      ctx.rect(mx - 10, my - 10, 20, 20);
    } else if (nextStation.frame === 'steel_red' || nextStation.frame === 'draft') {
      ctx.moveTo(mx, my - 13);
      ctx.lineTo(mx + 13, my);
      ctx.lineTo(mx, my + 13);
      ctx.lineTo(mx - 13, my);
      ctx.closePath();
    } else {
      ctx.arc(mx, my, 12, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.strokeStyle = p2.dark;
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = p2.dark;
    ctx.beginPath();
    ctx.arc(mx, my, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Floating gallery plaque on top of frame showing NEXT station!
    const px = fx + 8;
    const py = g.topY - 46;
    const label = `${nextStation.num} · ${nextStation.name}`;
    ctx.font = '600 13px "Noto Sans CJK SC", sans-serif';
    const tw = ctx.measureText(label).width;
    const pw = tw + 26;
    const phPlaque = 26;
    roundRectPath(ctx, px - pw / 2, py - phPlaque / 2, pw, phPlaque, nextStation.frame === 'pixel' ? 0 : 13);
    ctx.fillStyle = rgba(p2.dark, 0.9);
    ctx.fill();
    ctx.strokeStyle = p2.hi;
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = p2.hi;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, px, py + 0.5);

    // Subtle sparkle particles fluttering around the crossing seam
    for (let i = 0; i < 8; i++) {
      const sp = (time * 1.4 + i * 0.37) % 1;
      const sy = g.topY + 20 + sp * (g.h - 40);
      const sx = fx + Math.sin(time * 6 + i * 2.1) * (10 + pulse * 10);
      const r = (1.5 + Math.sin(sp * Math.PI) * 3) * (0.8 + pulse * 0.5);
      ctx.fillStyle = rgba(p2.glow, Math.sin(sp * Math.PI) * 0.9);
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  function drawPillarOrnament(ctx, x, y, w, h, station, p, time) {
    const cx = x + w / 2;
    ctx.save();
    ctx.strokeStyle = p.hi;
    ctx.fillStyle = p.hi;

    switch (station.frame) {
      case 'greek': // Meander key pattern!
        ctx.lineWidth = 1.6;
        for (let yy = y + 26; yy < y + h - 22; yy += 24) {
          ctx.strokeRect(x + 7, yy, w - 14, 14);
          ctx.strokeRect(x + 10, yy + 3, w - 20, 8);
        }
        break;
      case 'egypt': // Lotus bands
        for (let yy = y + 24; yy < y + h - 20; yy += 28) {
          ctx.fillStyle = yy % 56 < 28 ? '#1e6e7a' : '#f2d079';
          ctx.fillRect(x + 4, yy, w - 8, 8);
          ctx.fillStyle = '#a83324';
          ctx.fillRect(x + 4, yy + 9, w - 8, 4);
        }
        break;
      case 'dunhuang': // Golden lotus beads
        for (let yy = y + 26; yy < y + h - 20; yy += 26) {
          ctx.fillStyle = '#f0cb6c';
          ctx.beginPath();
          ctx.moveTo(cx, yy - 6); ctx.lineTo(cx + 6, yy);
          ctx.lineTo(cx, yy + 6); ctx.lineTo(cx - 6, yy);
          ctx.closePath(); ctx.fill();
        }
        break;
      case 'han': // Incised cloud scrolls
        ctx.lineWidth = 1.4;
        for (let yy = y + 28; yy < y + h - 24; yy += 30) {
          ctx.beginPath();
          ctx.arc(cx, yy, 6, 0, Math.PI * 1.4);
          ctx.stroke();
        }
        break;
      case 'porcelain': // Cobalt blue diamond medallions
        for (let yy = y + 26; yy < y + h - 22; yy += 28) {
          ctx.fillStyle = '#1b509c';
          ctx.beginPath();
          ctx.arc(cx, yy, 5.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#f4f8fb';
          ctx.beginPath();
          ctx.arc(cx, yy, 2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'papercut': // Sawtooth triangles
        for (let yy = y + 20; yy < y + h - 20; yy += 16) {
          ctx.fillStyle = '#ffe169';
          ctx.beginPath();
          ctx.moveTo(x + 5, yy);
          ctx.lineTo(cx, yy + 6);
          ctx.lineTo(x + w - 5, yy);
          ctx.closePath();
          ctx.fill();
        }
        break;
      case 'pixel': // Brick tiles
        ctx.fillStyle = '#f8d840';
        for (let yy = y + 24; yy < y + h - 18; yy += 24) {
          ctx.fillRect(x + 6, yy, w - 12, 12);
          ctx.fillStyle = '#a65120';
          ctx.fillRect(x + 9, yy + 3, w - 18, 6);
          ctx.fillStyle = '#f8d840';
        }
        break;
      case 'draft': // Tick marks & dimension dashes
        ctx.lineWidth = 1.2;
        for (let yy = y + 20; yy < y + h - 20; yy += 12) {
          const len = yy % 48 === 0 ? 10 : 5;
          ctx.beginPath();
          ctx.moveTo(x + 4, yy);
          ctx.lineTo(x + 4 + len, yy);
          ctx.stroke();
        }
        break;
      case 'crt':
      case 'terminal':
      case 'ide': // Glowing status LEDs
        for (let yy = y + 28; yy < y + h - 24; yy += 26) {
          const on = Math.sin(time * 7 + yy * 0.1) > 0;
          ctx.fillStyle = on ? p.glow : rgba(p.glow, 0.25);
          ctx.beginPath();
          ctx.arc(cx, yy, 3.2, 0, Math.PI * 2);
          ctx.fill();
        }
        break;
      case 'neon':
      case 'wire': // Diagonal cyber stripes
        ctx.lineWidth = 2;
        for (let yy = y + 24; yy < y + h - 20; yy += 20) {
          ctx.strokeStyle = yy % 40 < 20 ? '#39f7ff' : '#ff4fa3';
          ctx.beginPath();
          ctx.moveTo(x + 5, yy);
          ctx.lineTo(x + w - 5, yy + 8);
          ctx.stroke();
        }
        break;
      default: // Classic gilt inner beading
        ctx.lineWidth = 1.8;
        ctx.strokeRect(x + 6, y + 18, w - 12, h - 36);
        for (let yy = y + 28; yy < y + h - 28; yy += 26) {
          ctx.beginPath();
          ctx.arc(cx, yy, 3, 0, Math.PI * 2);
          ctx.fill();
        }
    }
    ctx.restore();
  }

  return { getGeometry, framePalette, drawBack, drawFront };
})();
