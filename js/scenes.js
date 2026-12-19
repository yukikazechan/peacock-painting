/* 24 Unmistakable Artistic World Backgrounds & Grounds for《孔雀穿画》 */
window.Scenes = (function () {
  const { rgba, mod, getPattern, mulberry32, roundRectPath } = window.Util;

  function draw(ctx, W, H, groundY, station, scrollX, time, beatPulse) {
    ctx.save();
    // Base backdrop gradient
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, station.bg);
    g.addColorStop(0.76, station.bg2);
    g.addColorStop(1, station.ground);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    // Call dedicated scene artist
    const fn = ARTISTS[station.key];
    if (fn) fn(ctx, W, H, groundY, station, scrollX, time, beatPulse);

    // Subtle procedural material overlay (paper / stone / porcelain / CRT scanlines)
    const pat = getPattern(ctx, station.paper);
    if (pat) {
      ctx.save();
      ctx.globalAlpha = station.paper === 'crt' ? 0.55 : station.paper === 'porcelain' ? 0.85 : 0.72;
      ctx.fillStyle = pat;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }

    ctx.restore();
  }

  function drawGroundBand(ctx, W, H, groundY, col, lineCol, scrollX, dashStyle) {
    ctx.fillStyle = col;
    ctx.fillRect(0, groundY, W, H - groundY);
    ctx.strokeStyle = lineCol;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();
    if (dashStyle === 'speed') {
      ctx.strokeStyle = rgba(lineCol, 0.35);
      ctx.lineWidth = 2;
      const off = mod(scrollX * 1.4, 90);
      for (let x = -off; x < W; x += 90) {
        ctx.beginPath(); ctx.moveTo(x, groundY + 18); ctx.lineTo(x + 42, groundY + 18); ctx.stroke();
      }
    }
  }

  const ARTISTS = {
    /* 01. 撒哈拉岩画 */
    sahara(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Warm torchlit cave vignette
      const rg = ctx.createRadialGradient(W * 0.5, H * 0.38, 60, W * 0.5, H * 0.45, W * 0.65);
      rg.addColorStop(0, 'rgba(255,190,110,0.22)');
      rg.addColorStop(1, 'rgba(24,8,2,0.55)');
      ctx.fillStyle = rg;
      ctx.fillRect(0, 0, W, H);

      // Ancient rock ridge silhouette
      const off1 = mod(scrollX * 0.25, W);
      ctx.fillStyle = '#5c2814';
      for (let rep = -1; rep <= 1; rep++) {
        ctx.beginPath();
        ctx.moveTo(rep * W - off1, groundY);
        for (let x = 0; x <= W; x += 120) {
          ctx.lineTo(rep * W - off1 + x, groundY - 85 - Math.sin(x * 0.012 + 1.2) * 45 - Math.cos(x * 0.025) * 20);
        }
        ctx.lineTo(rep * W - off1 + W, groundY);
        ctx.closePath(); ctx.fill();
      }

      // Ochre handprint stencils & primitive hunter/antelope/bull silhouettes!
      const off2 = mod(scrollX * 0.5, 420);
      for (let x = -off2; x < W + 420; x += 420) {
        // Prehistoric sun wheel
        ctx.save();
        ctx.translate(x + 120, groundY - 220);
        ctx.strokeStyle = rgba('#f0b878', 0.45 + pulse * 0.15);
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, 26, 0, Math.PI * 2); ctx.stroke();
        for (let i = 0; i < 10; i++) {
          const a = (i / 10) * Math.PI * 2 + time * 0.15;
          ctx.beginPath(); ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30);
          ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
        }
        ctx.restore();

        // Stylized giraffe / antelope rock carving
        ctx.save();
        ctx.translate(x + 290, groundY - 110);
        ctx.fillStyle = '#2d1208';
        ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#2d1208'; ctx.lineWidth = 7; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(16, -6); ctx.lineTo(34, -46); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-18, 8); ctx.lineTo(-24, 48); ctx.moveTo(14, 8); ctx.lineTo(22, 48); ctx.stroke();
        ctx.strokeStyle = rgba('#f0b878', 0.55); ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(6, -4); ctx.moveTo(-4, 4); ctx.lineTo(10, 4); ctx.stroke();
        ctx.restore();

        // Ochre cave handprint
        ctx.fillStyle = rgba('#d45b28', 0.42);
        ctx.beginPath(); ctx.arc(x + 40, groundY - 140, 12, 0, Math.PI * 2); ctx.fill();
        for (let f = -2; f <= 2; f++) {
          ctx.save(); ctx.translate(x + 40, groundY - 140); ctx.rotate(f * 0.25 - 0.1);
          ctx.fillRect(-2.5, -26, 5, 16); ctx.restore();
        }
      }
      drawGroundBand(ctx, W, H, groundY, '#3a180b', '#e89c52', scrollX, 'speed');
    },

    /* 02. 古埃及壁画 */
    egypt(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Top hieroglyph frieze band
      ctx.fillStyle = '#1e6e7a'; ctx.fillRect(0, 0, W, 38);
      ctx.fillStyle = '#a83324'; ctx.fillRect(0, 38, W, 8);
      ctx.fillStyle = '#f2d079';
      const offF = mod(scrollX * 0.2, 64);
      for (let x = -offF; x < W + 64; x += 64) {
        ctx.beginPath(); ctx.moveTo(x + 16, 8); ctx.lineTo(x + 32, 30); ctx.lineTo(x, 30); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#1e6e7a'; ctx.beginPath(); ctx.arc(x + 16, 22, 4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f2d079';
      }

      // Great Sun Disc + Eye of Horus in sky
      const sx = W * 0.72, sy = H * 0.24;
      ctx.fillStyle = '#b83524';
      ctx.beginPath(); ctx.arc(sx, sy, 48 + pulse * 4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#1e160d'; ctx.lineWidth = 3;
      // Eye of Horus
      ctx.fillStyle = '#f7e6bd';
      ctx.beginPath(); ctx.moveTo(sx - 34, sy); ctx.quadraticCurveTo(sx, sy - 22, sx + 34, sy);
      ctx.quadraticCurveTo(sx, sy + 20, sx - 34, sy); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1e160d'; ctx.beginPath(); ctx.arc(sx, sy, 9, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.moveTo(sx + 34, sy); ctx.lineTo(sx + 48, sy + 12);
      ctx.moveTo(sx - 8, sy + 14); ctx.lineTo(sx - 18, sy + 30); ctx.stroke();

      // Parallax Pyramids & Lotus Columns
      const off1 = mod(scrollX * 0.22, 560);
      for (let x = -off1; x < W + 560; x += 560) {
        ctx.fillStyle = '#c89b52';
        ctx.beginPath(); ctx.moveTo(x + 40, groundY); ctx.lineTo(x + 190, groundY - 210); ctx.lineTo(x + 340, groundY); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ad7f39';
        ctx.beginPath(); ctx.moveTo(x + 190, groundY - 210); ctx.lineTo(x + 340, groundY); ctx.lineTo(x + 210, groundY); ctx.closePath(); ctx.fill();
        // Papyrus column
        ctx.fillStyle = '#d9b56e'; ctx.fillRect(x + 430, groundY - 260, 26, 260);
        ctx.fillStyle = '#1e6e7a'; ctx.fillRect(x + 422, groundY - 275, 42, 20);
        // Cartouche glyphs floating
        ctx.strokeStyle = rgba('#2e1d0f', 0.45); ctx.lineWidth = 2;
        roundRectPath(ctx, x + 365, groundY - 215, 34, 62, 16); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + 382, groundY - 196, 6, 0, Math.PI * 2);
        ctx.moveTo(x + 374, groundY - 178); ctx.lineTo(x + 390, groundY - 178);
        ctx.moveTo(x + 374, groundY - 168); ctx.lineTo(x + 390, groundY - 168); ctx.stroke();
      }
      drawGroundBand(ctx, W, H, groundY, '#b68a44', '#1e6e7a', scrollX, 'speed');
    },

    /* 03. 希腊黑绘陶瓶 */
    greek(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Amphora curved black frame border top & bottom
      ctx.fillStyle = '#17100c';
      ctx.fillRect(0, 0, W, 30);
      // Iconic Greek Meander key pattern frieze!
      const offM = mod(scrollX * 0.35, 36);
      ctx.strokeStyle = '#cb6336'; ctx.lineWidth = 3;
      for (let x = -offM; x < W + 36; x += 36) {
        ctx.strokeRect(x + 4, 5, 24, 18);
        ctx.strokeRect(x + 9, 9, 14, 10);
      }
      // Subtle vase curvature shading at sides
      const vg = ctx.createLinearGradient(0, 0, W, 0);
      vg.addColorStop(0, 'rgba(20,10,6,0.48)');
      vg.addColorStop(0.22, 'rgba(20,10,6,0)');
      vg.addColorStop(0.78, 'rgba(20,10,6,0)');
      vg.addColorStop(1, 'rgba(20,10,6,0.48)');
      ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);

      // Black-figure Doric columns & olive trees & amphora urns
      const off1 = mod(scrollX * 0.4, 460);
      for (let x = -off1; x < W + 460; x += 460) {
        ctx.fillStyle = '#17100c';
        // Doric column
        ctx.fillRect(x + 60, groundY - 250, 34, 250);
        ctx.fillRect(x + 46, groundY - 266, 62, 16);
        ctx.strokeStyle = '#cb6336'; ctx.lineWidth = 2;
        for (let k = 0; k < 3; k++) {
          ctx.beginPath(); ctx.moveTo(x + 68 + k * 9, groundY - 246); ctx.lineTo(x + 68 + k * 9, groundY); ctx.stroke();
        }
        // Classical vase silhouette
        ctx.fillStyle = '#17100c';
        ctx.beginPath();
        ctx.ellipse(x + 290, groundY - 62, 34, 52, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(x + 276, groundY - 135, 28, 30);
        ctx.fillRect(x + 266, groundY - 142, 48, 8);
        ctx.strokeStyle = '#f3be7a'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(x + 290, groundY - 64, 18, 0, Math.PI * 2); ctx.stroke();
      }
      // Subtle sunburst rays
      drawGroundBand(ctx, W, H, groundY, '#17100c', '#f3be7a', scrollX, 'speed');
      // Bottom Greek key
      for (let x = -offM; x < W + 36; x += 36) {
        ctx.strokeStyle = '#cb6336'; ctx.lineWidth = 2.5;
        ctx.strokeRect(x + 4, groundY + 14, 24, 18);
      }
    },

    /* 04. 汉画像石 */
    han(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Engraved stone slab border lines
      ctx.strokeStyle = rgba('#e5e0d3', 0.42); ctx.lineWidth = 3;
      ctx.strokeRect(16, 16, W - 32, H - 32);
      ctx.lineWidth = 1.2;
      ctx.strokeRect(24, 24, W - 48, H - 48);

      // Iconic Han swirling cloud scrolls (云气纹) & stone-rubbing chariot silhouettes!
      const offC = mod(scrollX * 0.3, 380);
      ctx.strokeStyle = rgba('#e5e0d3', 0.65); ctx.lineWidth = 3.2;
      for (let x = -offC; x < W + 380; x += 380) {
        // Cloud ribbon
        ctx.beginPath();
        ctx.moveTo(x, groundY - 220);
        ctx.bezierCurveTo(x + 80, groundY - 290, x + 160, groundY - 160, x + 260, groundY - 235);
        ctx.bezierCurveTo(x + 310, groundY - 270, x + 340, groundY - 210, x + 380, groundY - 220);
        ctx.stroke();
        // Spiral curls
        ctx.beginPath(); ctx.arc(x + 115, groundY - 240, 14, 0, Math.PI * 1.6); ctx.stroke();
        ctx.beginPath(); ctx.arc(x + 250, groundY - 220, 16, Math.PI, Math.PI * 2.7); ctx.stroke();

        // Han watchtower / que pillar (汉阙) relief silhouette
        ctx.fillStyle = rgba('#e5e0d3', 0.16);
        ctx.fillRect(x + 170, groundY - 165, 48, 165);
        ctx.strokeStyle = '#e5e0d3'; ctx.lineWidth = 2.2;
        ctx.strokeRect(x + 170, groundY - 165, 48, 165);
        // Upturned roof
        ctx.beginPath();
        ctx.moveTo(x + 142, groundY - 165);
        ctx.quadraticCurveTo(x + 194, groundY - 196, x + 246, groundY - 165);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      // Sun with three-legged crow motif
      ctx.strokeStyle = '#e5e0d3'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.arc(W * 0.22, H * 0.22, 34 + pulse * 3, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(W * 0.22, H * 0.22, 12, 0, Math.PI * 2); ctx.fillStyle = rgba('#e5e0d3', 0.65); ctx.fill();
      drawGroundBand(ctx, W, H, groundY, '#1b1d1f', '#e5e0d3', scrollX, 'speed');
    },

    /* 05. 敦煌壁画 */
    dunhuang(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Glowing caisson ceiling lotus medallion (藻井莲花纹) centered high!
      const lx = W * 0.5, ly = H * 0.16;
      ctx.save(); ctx.translate(lx, ly); ctx.rotate(time * 0.12);
      for (let i = 0; i < 12; i++) {
        ctx.rotate((Math.PI * 2) / 12);
        ctx.fillStyle = i % 2 === 0 ? '#2a8f84' : '#e8c469';
        ctx.beginPath(); ctx.ellipse(0, 42, 12, 32, 0, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#d45138'; ctx.beginPath(); ctx.arc(0, 0, 26 + pulse * 3, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#f2cb63'; ctx.lineWidth = 3; ctx.stroke();
      ctx.restore();

      // Flowing celestial Apsara ribbons across the sky (飞天飘带)!
      const offR = mod(scrollX * 0.35, 520);
      for (let x = -offR; x < W + 520; x += 520) {
        ctx.strokeStyle = rgba('#f2cb63', 0.78); ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(x - 40, groundY - 250 + Math.sin(time * 2) * 18);
        ctx.bezierCurveTo(x + 120, groundY - 340, x + 280, groundY - 140, x + 520, groundY - 250);
        ctx.stroke();
        ctx.strokeStyle = rgba('#2a8f84', 0.75); ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x - 40, groundY - 230 + Math.cos(time * 2.2) * 18);
        ctx.bezierCurveTo(x + 140, groundY - 150, x + 310, groundY - 330, x + 520, groundY - 230);
        ctx.stroke();
        // Distant Buddhist halo & pagoda
        ctx.fillStyle = rgba('#f2cb63', 0.25);
        ctx.beginPath(); ctx.arc(x + 260, groundY - 130, 56, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f2cb63'; ctx.lineWidth = 2; ctx.stroke();
      }
      // Mineral green-and-gold layered Silk Road dunes
      drawGroundBand(ctx, W, H, groundY, '#265c59', '#f2cb63', scrollX, 'speed');
    },

    /* 06. 宋代山水 (Minimalist Xuan paper, misty ink washes, distant peaks, red seal!) */
    song(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Generous negative space (留白!) + soft ink wash misty peaks
      const layers = [
        { speed: 0.12, y: groundY - 175, amp: 85, alpha: 0.22 },
        { speed: 0.22, y: groundY - 115, amp: 60, alpha: 0.36 },
        { speed: 0.38, y: groundY - 58, amp: 36, alpha: 0.56 }
      ];
      layers.forEach((L, idx) => {
        const off = mod(scrollX * L.speed, W);
        ctx.fillStyle = rgba('#232624', L.alpha);
        for (let rep = -1; rep <= 1; rep++) {
          ctx.beginPath();
          ctx.moveTo(rep * W - off, groundY + 10);
          for (let x = 0; x <= W; x += 60) {
            const h = Math.sin(x * 0.008 + idx * 2.1) * L.amp + Math.cos(x * 0.019 + idx) * (L.amp * 0.35);
            ctx.lineTo(rep * W - off + x, L.y - Math.max(0, h));
          }
          ctx.lineTo(rep * W - off + W, groundY + 10);
          ctx.closePath(); ctx.fill();
        }
        // Misty white fog band hovering at mountain base
        const fog = ctx.createLinearGradient(0, L.y - 10, 0, groundY);
        fog.addColorStop(0, 'rgba(235,228,210,0)');
        fog.addColorStop(1, 'rgba(235,228,210,0.65)');
        ctx.fillStyle = fog; ctx.fillRect(0, L.y - 10, W, groundY - L.y + 10);
      });

      // Signature Song vermilion artist seal (朱文印章)!
      const sx = W - 88, sy = 76;
      ctx.fillStyle = '#9c2d23';
      roundRectPath(ctx, sx, sy, 34, 34, 3); ctx.fill();
      ctx.fillStyle = '#ebe4d2';
      ctx.font = 'bold 14px "Noto Serif CJK SC", serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('孔', sx + 17, sy + 11);
      ctx.fillText('雀', sx + 17, sy + 24);

      // Vertical poetic calligraphy hint
      ctx.fillStyle = rgba('#222422', 0.6);
      ctx.font = '15px "Noto Serif CJK SC", serif';
      ['穿', '画', '游', '春'].forEach((ch, i) => ctx.fillText(ch, sx + 17, sy + 58 + i * 22));

      // Calligraphic dry-brush horizon line
      drawGroundBand(ctx, W, H, groundY, '#cfc5aa', '#1f2120', scrollX, 'none');
    },

    /* 07. 泥金手抄本 */
    illuminated(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Ornate gold-leaf manuscript frame borders top & left
      ctx.strokeStyle = '#d4a337'; ctx.lineWidth = 6;
      ctx.strokeRect(14, 14, W - 28, H - 28);
      ctx.strokeStyle = '#8a2323'; ctx.lineWidth = 2;
      ctx.strokeRect(22, 22, W - 44, H - 44);
      // Shimmering gold leaf stars & floral vines
      const offV = mod(scrollX * 0.25, 240);
      for (let x = -offV; x < W + 240; x += 240) {
        ctx.strokeStyle = '#257a55'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x, 60); ctx.bezierCurveTo(x + 80, 120, x + 160, 20, x + 240, 60); ctx.stroke();
        // Gold leaf disc
        ctx.fillStyle = '#f2c64b';
        ctx.beginPath(); ctx.arc(x + 120, 64, 10 + pulse * 2, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#8a2323'; ctx.lineWidth = 1.5; ctx.stroke();
        // Gothic castle arch silhouette
        ctx.fillStyle = rgba('#1d4d8f', 0.28);
        ctx.fillRect(x + 60, groundY - 190, 90, 190);
        ctx.beginPath(); ctx.arc(x + 105, groundY - 190, 45, Math.PI, 0); ctx.fill();
        ctx.strokeStyle = '#d4a337'; ctx.lineWidth = 2; ctx.stroke();
      }
      // Illuminated drop cap 'P'
      ctx.fillStyle = '#8a2323'; ctx.fillRect(46, 56, 56, 56);
      ctx.strokeStyle = '#f2c64b'; ctx.lineWidth = 3; ctx.strokeRect(46, 56, 56, 56);
      ctx.fillStyle = '#f2c64b'; ctx.font = 'bold 42px "Noto Serif CJK SC", serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('P', 74, 86);
      drawGroundBand(ctx, W, H, groundY, '#7c2b27', '#f2c64b', scrollX, 'speed');
    },

    /* 08. 波斯细密画 */
    persian(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Jewel-toned pointed Islamic arches & paradise garden!
      const offA = mod(scrollX * 0.28, 340);
      for (let x = -offA; x < W + 340; x += 340) {
        ctx.save();
        ctx.strokeStyle = '#f3c34d'; ctx.lineWidth = 3.5;
        ctx.fillStyle = rgba('#0d3b66', 0.55);
        ctx.beginPath();
        ctx.moveTo(x + 20, groundY);
        ctx.lineTo(x + 20, groundY - 190);
        ctx.quadraticCurveTo(x + 170, groundY - 340, x + 320, groundY - 190);
        ctx.lineTo(x + 320, groundY);
        ctx.closePath(); ctx.fill(); ctx.stroke();

        // Cypress tree symmetry inside garden
        ctx.fillStyle = '#0f8c73';
        ctx.beginPath();
        ctx.moveTo(x + 170, groundY - 190);
        ctx.quadraticCurveTo(x + 202, groundY - 90, x + 170, groundY);
        ctx.quadraticCurveTo(x + 138, groundY - 90, x + 170, groundY - 190);
        ctx.fill();
        // Tiny golden blossoms
        ctx.fillStyle = '#f3c34d';
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.arc(x + 160 + (i % 2) * 20, groundY - 40 - i * 22, 3.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
      }
      // Golden geometric diamond stars in sky
      for (let i = 0; i < 8; i++) {
        const sx = mod(i * 190 - scrollX * 0.1, W);
        const sy = 65 + (i % 3) * 38;
        ctx.fillStyle = '#f3c34d';
        ctx.beginPath(); ctx.moveTo(sx, sy - 7); ctx.lineTo(sx + 7, sy); ctx.lineTo(sx, sy + 7); ctx.lineTo(sx - 7, sy); ctx.closePath(); ctx.fill();
      }
      drawGroundBand(ctx, W, H, groundY, '#1f6344', '#f3c34d', scrollX, 'speed');
    },

    /* 09. 文艺复兴手稿 */
    renaissance(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Da Vinci perspective grid vanishing to right horizon!
      ctx.strokeStyle = rgba('#704b2a', 0.24); ctx.lineWidth = 1.2;
      const vx = W * 0.65, vy = groundY - 70;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx + i * 190, H); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx + i * 190, 0); ctx.stroke();
      }
      // Vitruvian circle & rotating sketched gears!
      const gx = W * 0.28, gy = H * 0.34;
      ctx.save(); ctx.translate(gx, gy);
      ctx.strokeStyle = rgba('#4d321c', 0.45); ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, 78, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeRect(-62, -62, 124, 124);
      // Rotating drafting gear
      ctx.rotate(time * 0.4);
      ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.stroke();
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(Math.cos(a) * 32, Math.sin(a) * 32);
        ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.stroke();
      }
      ctx.restore();

      // Mirror-script Leonardo notebook hints!
      ctx.save();
      ctx.translate(W - 60, 86); ctx.scale(-1, 1);
      ctx.fillStyle = rgba('#4d321c', 0.5);
      ctx.font = 'italic 16px "Noto Serif CJK SC", serif';
      ctx.fillText('Studio della ruota & piuma', 0, 0);
      ctx.fillText('ratio 1 : 1.618', 0, 26);
      ctx.restore();
      drawGroundBand(ctx, W, H, groundY, '#b69969', '#4d321c', scrollX, 'speed');
    },

    /* 10. 青花瓷 */
    bluewhite(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Glossy diagonal ceramic sheen
      const sheen = ctx.createLinearGradient(0, 0, W, H);
      sheen.addColorStop(0, 'rgba(255,255,255,0.65)');
      sheen.addColorStop(0.35, 'rgba(255,255,255,0)');
      sheen.addColorStop(0.5, 'rgba(255,255,255,0.45)');
      sheen.addColorStop(1, 'rgba(200,220,240,0.2)');
      ctx.fillStyle = sheen; ctx.fillRect(0, 0, W, H);

      // Top cobalt lotus petal rim!
      ctx.fillStyle = '#1a498f'; ctx.fillRect(0, 0, W, 14);
      const offL = mod(scrollX * 0.25, 80);
      for (let x = -offL; x < W + 80; x += 80) {
        ctx.strokeStyle = '#1a498f'; ctx.lineWidth = 2.6;
        ctx.beginPath(); ctx.arc(x + 40, 14, 28, 0, Math.PI); ctx.stroke();
      }

      // Cobalt-blue scrolling lotus vines (缠枝莲)!
      const offV = mod(scrollX * 0.35, 340);
      for (let x = -offV; x < W + 340; x += 340) {
        ctx.strokeStyle = '#1d52a1'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x, groundY - 120);
        ctx.bezierCurveTo(x + 90, groundY - 220, x + 230, groundY - 30, x + 340, groundY - 120);
        ctx.stroke();
        // Lotus blossom
        ctx.save(); ctx.translate(x + 170, groundY - 145);
        for (let p = 0; p < 8; p++) {
          ctx.rotate(Math.PI / 4);
          ctx.fillStyle = p % 2 === 0 ? '#1a498f' : '#3a78cc';
          ctx.beginPath(); ctx.ellipse(0, 22, 8, 18, 0, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#f2f5f7'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      drawGroundBand(ctx, W, H, groundY, '#1a498f', '#dce8f7', scrollX, 'speed');
    },

    /* 11. 皮影戏 */
    shadow(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Glowing warm oiled-silk lamp hotspot behind the screen!
      const lamp = ctx.createRadialGradient(W * 0.48, H * 0.44, 30, W * 0.5, H * 0.5, W * 0.58);
      lamp.addColorStop(0, 'rgba(255,244,185,0.75)');
      lamp.addColorStop(0.55, 'rgba(235,165,62,0.22)');
      lamp.addColorStop(1, 'rgba(55,22,8,0.65)');
      ctx.fillStyle = lamp; ctx.fillRect(0, 0, W, H);

      // Crimson theater valance top curtain
      ctx.fillStyle = '#4a140c'; ctx.fillRect(0, 0, W, 34);
      const offC = mod(scrollX * 0.15, 90);
      for (let x = -offC; x < W + 90; x += 90) {
        ctx.fillStyle = '#7c1e15';
        ctx.beginPath(); ctx.arc(x + 45, 34, 32, 0, Math.PI); ctx.fill();
        ctx.strokeStyle = '#f7be59'; ctx.lineWidth = 2; ctx.stroke();
      }

      // Traditional backlit cloud & pavilion cutouts
      const off1 = mod(scrollX * 0.32, 420);
      for (let x = -off1; x < W + 420; x += 420) {
        ctx.fillStyle = 'rgba(46,16,8,0.72)';
        ctx.beginPath();
        ctx.moveTo(x + 80, groundY); ctx.lineTo(x + 80, groundY - 125);
        ctx.lineTo(x + 40, groundY - 125); ctx.quadraticCurveTo(x + 125, groundY - 185, x + 210, groundY - 125);
        ctx.lineTo(x + 170, groundY - 125); ctx.lineTo(x + 170, groundY); ctx.closePath(); ctx.fill();
        // Cutout glowing window holes!
        ctx.fillStyle = '#f7d586';
        ctx.fillRect(x + 108, groundY - 92, 34, 34);
      }
      drawGroundBand(ctx, W, H, groundY, '#2b1108', '#f7be59', scrollX, 'speed');
    },

    /* 12. 浮世绘 (Mt. Fuji + Hokusai Great Wave!) */
    ukiyoe(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Mount Fuji!
      const fx = W * 0.72;
      ctx.fillStyle = '#2a567a';
      ctx.beginPath();
      ctx.moveTo(fx - 260, groundY);
      ctx.quadraticCurveTo(fx - 90, groundY - 160, fx - 44, groundY - 265);
      ctx.lineTo(fx + 44, groundY - 265);
      ctx.quadraticCurveTo(fx + 90, groundY - 160, fx + 260, groundY);
      ctx.closePath(); ctx.fill();
      // Snow cap
      ctx.fillStyle = '#f5eedc';
      ctx.beginPath();
      ctx.moveTo(fx - 76, groundY - 205); ctx.lineTo(fx - 44, groundY - 265);
      ctx.lineTo(fx + 44, groundY - 265); ctx.lineTo(fx + 76, groundY - 205);
      ctx.lineTo(fx + 35, groundY - 185); ctx.lineTo(fx, groundY - 205);
      ctx.lineTo(fx - 38, groundY - 185); ctx.closePath(); ctx.fill();

      // Vermilion rising sun
      ctx.fillStyle = '#d8553b';
      ctx.beginPath(); ctx.arc(W * 0.24, H * 0.28, 48 + pulse * 4, 0, Math.PI * 2); ctx.fill();

      // Rolling Hokusai Great Wave curls!
      const offW = mod(scrollX * 0.55, 220);
      for (let x = -offW; x < W + 220; x += 220) {
        ctx.fillStyle = '#1d456b';
        ctx.strokeStyle = '#f5eedc';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(x - 20, groundY + 10);
        ctx.quadraticCurveTo(x + 70, groundY - 95, x + 130, groundY - 38);
        ctx.quadraticCurveTo(x + 175, groundY + 8, x + 220, groundY + 10);
        ctx.closePath(); ctx.fill(); ctx.stroke();
        // Foam claw curl!
        ctx.fillStyle = '#f5eedc';
        ctx.beginPath(); ctx.arc(x + 104, groundY - 56, 12, 0, Math.PI * 2); ctx.fill();
      }
      drawGroundBand(ctx, W, H, groundY, '#143352', '#f5eedc', scrollX, 'speed');
    },

    /* 13. 民间剪纸 (Festive Chinese Red Paper-cut!) */
    papercut(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Subtle crisp cream xuan paper fold & vignette
      const fold = ctx.createLinearGradient(0, 0, W, 0);
      fold.addColorStop(0, 'rgba(200,29,37,0.06)');
      fold.addColorStop(0.5, 'rgba(255,255,255,0.2)');
      fold.addColorStop(1, 'rgba(200,29,37,0.06)');
      ctx.fillStyle = fold;
      ctx.fillRect(0, 0, W, H);

      // Helper: sawtooth notched ring
      const drawSawCircle = (cx, cy, r, teeth, depth, fill) => {
        ctx.fillStyle = fill;
        ctx.beginPath();
        for (let i = 0; i < teeth * 2; i++) {
          const a = (i / (teeth * 2)) * Math.PI * 2;
          const rr = i % 2 === 0 ? r : r - depth;
          const x = cx + Math.cos(a) * rr;
          const y = cy + Math.sin(a) * rr;
          if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.fill();
      };

      // Red outer lattice border frame with sawtooth inner edge
      ctx.fillStyle = '#c81d25';
      ctx.fillRect(0, 0, W, 12);
      for (let x = 0; x < W; x += 18) {
        ctx.beginPath();
        ctx.moveTo(x, 12); ctx.lineTo(x + 9, 24); ctx.lineTo(x + 18, 12);
        ctx.closePath(); ctx.fill();
      }
      // Corner symmetrical window-flower cutouts (窗花四角)
      const drawCorner = (cx, cy, sx, sy) => {
        ctx.save(); ctx.translate(cx, cy); ctx.scale(sx, sy);
        ctx.fillStyle = '#c81d25';
        ctx.beginPath();
        ctx.moveTo(0, 0); ctx.lineTo(155, 0);
        for (let i = 0; i <= 10; i++) {
          const t = i / 10;
          const ang = t * Math.PI * 0.5;
          const rad = 148 + (i % 2 === 0 ? 8 : -8);
          ctx.lineTo(Math.cos(ang) * rad, Math.sin(ang) * rad);
        }
        ctx.lineTo(0, 155); ctx.closePath(); ctx.fill();
        // Hollow crescent & floral cutouts
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath(); ctx.arc(34, 34, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c81d25';
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          ctx.beginPath(); ctx.ellipse(34 + Math.cos(a) * 6, 34 + Math.sin(a) * 6, 4.5, 2, a, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#fff8ee';
        [[78, 22, 10], [22, 78, 10], [64, 58, 9], [108, 18, 6], [18, 108, 6]].forEach(([x, y, r]) => {
          ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.restore();
      };
      drawCorner(0, 0, 1, 1);
      drawCorner(W, 0, -1, 1);

      // Giant symmetrical window-flower medallion (剪纸大窗花) drifting behind
      const wx = W * 0.76, wy = H * 0.36;
      ctx.save();
      ctx.translate(wx, wy);
      ctx.rotate(time * 0.08);
      drawSawCircle(0, 0, 118 + pulse * 5, 36, 9, rgba('#c81d25', 0.92));
      // 8-fold radial hollow petals
      for (let i = 0; i < 8; i++) {
        ctx.save();
        ctx.rotate((i / 8) * Math.PI * 2);
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath(); ctx.ellipse(0, -68, 14, 32, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c81d25';
        ctx.beginPath(); ctx.ellipse(0, -68, 6, 18, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath(); ctx.moveTo(-10, -28); ctx.lineTo(0, -44); ctx.lineTo(10, -28); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.arc(24, -84, 7, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
      drawSawCircle(0, 0, 28, 12, 4, '#fff8ee');
      drawSawCircle(0, 0, 18, 8, 3, '#c81d25');
      ctx.fillStyle = '#f7c948';
      ctx.beginPath(); ctx.arc(0, 0, 7, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Scrolling auspicious clouds, double-happiness hints & swinging red lanterns
      const offP = mod(scrollX * 0.35, 380);
      for (let x = -offP; x < W + 380; x += 380) {
        // Paper-cut cloud with crescent hollow
        ctx.fillStyle = '#c81d25';
        ctx.beginPath();
        ctx.arc(x + 110, groundY - 210, 22, 0, Math.PI * 2);
        ctx.arc(x + 138, groundY - 224, 30, 0, Math.PI * 2);
        ctx.arc(x + 170, groundY - 210, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath(); ctx.arc(x + 138, groundY - 222, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c81d25';
        ctx.beginPath(); ctx.arc(x + 134, groundY - 220, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath(); ctx.arc(x + 110, groundY - 210, 6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(x + 170, groundY - 210, 6, 0, Math.PI * 2); ctx.fill();

        // Hanging red lantern with sawtooth tassel
        const sway = Math.sin(time * 3 + x * 0.01) * 7;
        const lx = x + 280 + sway;
        ctx.strokeStyle = '#c81d25'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(x + 280, 12); ctx.lineTo(lx, 90); ctx.stroke();
        drawSawCircle(lx, 118, 28, 16, 3, '#c81d25');
        ctx.fillStyle = '#f7c948';
        ctx.fillRect(lx - 12, 88, 24, 6);
        ctx.fillRect(lx - 12, 142, 24, 6);
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath(); ctx.ellipse(lx, 118, 10, 16, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#c81d25';
        ctx.beginPath(); ctx.ellipse(lx, 118, 4, 12, 0, 0, Math.PI * 2); ctx.fill();
        // Tassel
        ctx.strokeStyle = '#c81d25'; ctx.lineWidth = 2.5;
        ctx.beginPath(); ctx.moveTo(lx, 148); ctx.lineTo(lx + sway * 0.4, 176); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(lx - 5, 148); ctx.lineTo(lx - 7 + sway * 0.3, 172);
        ctx.moveTo(lx + 5, 148); ctx.lineTo(lx + 7 + sway * 0.3, 172); ctx.stroke();
      }

      // Red paper-cut sawtooth horizon ground band
      drawGroundBand(ctx, W, H, groundY, '#c81d25', '#f7c948', scrollX, 'none');
      const offG = mod(scrollX * 1.1, 48);
      for (let x = -offG; x < W + 48; x += 48) {
        ctx.fillStyle = '#fff8ee';
        ctx.beginPath();
        ctx.moveTo(x + 12, groundY + 18); ctx.lineTo(x + 24, groundY + 8);
        ctx.lineTo(x + 36, groundY + 18); ctx.lineTo(x + 24, groundY + 28);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#c81d25';
        ctx.beginPath(); ctx.arc(x + 24, groundY + 18, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = '#f7c948';
      for (let x = -offG; x < W + 48; x += 24) {
        ctx.beginPath();
        ctx.moveTo(x, groundY); ctx.lineTo(x + 12, groundY - 7); ctx.lineTo(x + 24, groundY);
        ctx.closePath(); ctx.fill();
      }
    },

    /* 14. 点彩 (Seurat pure color optical juxtaposition dots!) */
    pointillism(ctx, W, H, groundY, s, scrollX, time, pulse) {
      const rng = mulberry32(1886);
      // Pure warm sunlit sky wash
      const skyG = ctx.createLinearGradient(0, 0, 0, groundY);
      skyG.addColorStop(0, '#eef4f9');
      skyG.addColorStop(0.55, '#dcebf2');
      skyG.addColorStop(1, '#f4eed2');
      ctx.fillStyle = skyG;
      ctx.fillRect(0, 0, W, groundY);

      // Dense Seurat optical dot grid across sky (blue / violet / yellow / pink juxtaposed!)
      const skyPal = ['#4a90d9', '#8ec5f0', '#b592e6', '#ffe45e', '#f7b2ad', '#7fd4b8'];
      const offSky = mod(scrollX * 0.18, 220);
      const step = 18;
      for (let y = 10; y < groundY - 75; y += step) {
        const band = y / (groundY - 75);
        for (let x = -offSky - step; x < W + step; x += step) {
          const idx = Math.floor((x + offSky) / step) * 7 + Math.floor(y / step) * 13;
          const jx = ((idx * 19) % 9) - 4;
          const jy = ((idx * 23) % 9) - 4;
          const col = skyPal[(Math.abs(idx) + (band > 0.6 ? 3 : 0)) % skyPal.length];
          ctx.fillStyle = rgba(col, 0.72);
          ctx.beginPath();
          ctx.arc(x + jx, y + jy, 4.2 + (Math.abs(idx) % 3) * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shimmering pointillist sun halo with concentric optical rings
      const sx = W * 0.74, sy = H * 0.24;
      const sunPal = ['#ffdf2b', '#ff9e2c', '#fff3a1', '#f778a1'];
      for (let r = 8; r <= 76; r += 11) {
        const cnt = Math.max(8, Math.round(r * 0.55));
        for (let k = 0; k < cnt; k++) {
          const a = (k / cnt) * Math.PI * 2 + r * 0.1 + time * 0.2;
          ctx.fillStyle = sunPal[(k + Math.floor(r / 11)) % sunPal.length];
          ctx.beginPath();
          ctx.arc(sx + Math.cos(a) * r, sy + Math.sin(a) * r, 4.6 + pulse * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shimmering Seine river band made of horizontal pure-color dabs
      const riverY = groundY - 68;
      const rivPal = ['#2364aa', '#3da5d9', '#fec601', '#ea7317', '#c5e4f5', '#7b61ff'];
      const offR = mod(scrollX * 0.3, 180);
      for (let y = riverY; y < groundY; y += 9) {
        for (let x = -offR - 18; x < W + 18; x += 15) {
          const h = Math.abs(Math.sin(x * 0.08 + y * 0.3));
          const col = rivPal[Math.floor(h * rivPal.length) % rivPal.length];
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.ellipse(x + Math.sin(time * 2 + y) * 3, y, 5.2, 2.8, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Lush La Grande Jatte dotted park trees (multi-hue green/yellow/blue canopy dots!)
      const offT = mod(scrollX * 0.42, 310);
      const treePal = ['#1f6f3d', '#3db34a', '#a7d930', '#ffe135', '#2a7f9e', '#6f42c1'];
      for (let x = -offT; x < W + 310; x += 310) {
        // Trunk in brown/purple dots
        for (let ty = riverY; ty > riverY - 68; ty -= 7) {
          ctx.fillStyle = ty % 14 === 0 ? '#5c3d2e' : '#7b5276';
          ctx.beginPath(); ctx.arc(x + 120 + ((ty % 3) - 1) * 3, ty, 5.2, 0, Math.PI * 2); ctx.fill();
        }
        // Canopy cluster
        for (let j = 0; j < 78; j++) {
          const a = (j / 78) * Math.PI * 2 * 3 + x * 0.001;
          const rad = Math.sqrt((j + 1) / 78) * 62;
          const px = x + 120 + Math.cos(a) * rad * 1.15;
          const py = riverY - 110 + Math.sin(a) * rad * 0.88;
          ctx.fillStyle = treePal[j % treePal.length];
          ctx.beginPath(); ctx.arc(px, py, 4.8 + (j % 3) * 0.9, 0, Math.PI * 2); ctx.fill();
        }
      }

      // Rich stippled foreground meadow
      drawGroundBand(ctx, W, H, groundY, '#49823a', '#ffcb2f', scrollX, 'none');
      const gCols = ['#206a2e', '#6ac43b', '#ffdf2b', '#2b6cb0', '#f07167', '#8b5cf6'];
      const offG = mod(scrollX * 1.0, 240);
      for (let y = groundY + 7; y < H; y += 11) {
        for (let x = -offG - 16; x < W + 16; x += 14) {
          const idx = Math.floor((x + offG) / 14) * 5 + Math.floor(y / 11) * 11;
          ctx.fillStyle = gCols[Math.abs(idx) % gCols.length];
          ctx.beginPath(); ctx.arc(x + (idx % 5) - 2, y + ((idx * 3) % 5) - 2, 4.3, 0, Math.PI * 2); ctx.fill();
        }
      }
      // Subtle Seurat pointillist border edge
      rng();
    },

    /* 15. 旋涡星夜 (Van Gogh thick impasto swirling night sky!) */
    starry(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Deep ultramarine night wash
      const bg = ctx.createLinearGradient(0, 0, 0, groundY);
      bg.addColorStop(0, '#0c1c42');
      bg.addColorStop(0.55, '#193b78');
      bg.addColorStop(1, '#265396');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, groundY);

      // Thick impasto flowing wind brushstrokes across entire sky
      const windCols = ['#2c6cb0', '#4895d9', '#7ac7f5', '#e8d97c', '#1e4280'];
      const offW = mod(scrollX * 0.22, 180);
      ctx.lineCap = 'round';
      for (let row = 0; row < 11; row++) {
        const baseY = 34 + row * ((groundY - 60) / 11);
        for (let x = -offW - 60; x < W + 80; x += 34) {
          const ang = Math.sin((x + offW) * 0.01 + row * 0.7 + time * 0.4) * 0.48;
          const dy = Math.sin((x + offW) * 0.012 + row * 0.9) * 16;
          ctx.strokeStyle = rgba(windCols[(row + Math.floor((x + offW) / 34) + 50) % windCols.length], 0.58);
          ctx.lineWidth = 4.6 + (row % 2) * 1.4;
          ctx.beginPath();
          ctx.moveTo(x - Math.cos(ang) * 12, baseY + dy - Math.sin(ang) * 12);
          ctx.lineTo(x + Math.cos(ang) * 12, baseY + dy + Math.sin(ang) * 12);
          ctx.stroke();
        }
      }

      // Dramatic Van Gogh multi-ring short-dash vortexes!
      const drawSwirl = (cx, cy, maxR, pal) => {
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * 0.32);
        for (let r = 14; r < maxR; r += 13) {
          const segs = Math.max(8, Math.round(r * 0.24));
          for (let k = 0; k < segs; k++) {
            const a0 = (k / segs) * Math.PI * 2 + r * 0.06;
            const a1 = a0 + (Math.PI * 1.45) / segs;
            ctx.strokeStyle = pal[(k + Math.floor(r / 13)) % pal.length];
            ctx.lineWidth = 5.8 - (r / maxR) * 1.4;
            ctx.beginPath();
            ctx.arc(0, 0, r, a0, a1);
            ctx.stroke();
          }
        }
        ctx.restore();
      };
      drawSwirl(W * 0.30, H * 0.31, 128, ['#5aa4e6', '#8cd4ff', '#2d68b8', '#e6f3ff']);
      drawSwirl(W * 0.58, H * 0.24, 96, ['#f5d049', '#6ab0f2', '#fff0a6', '#3d79c9']);

      // Thick impasto crescent moon in upper-right with concentric halo dashes
      const mx = W * 0.84, my = H * 0.22;
      for (let r = 34; r <= 78; r += 14) {
        ctx.strokeStyle = rgba('#f7d84d', 0.82 - r / 110);
        ctx.lineWidth = 4.8;
        ctx.setLineDash([12, 8]);
        ctx.beginPath(); ctx.arc(mx, my, r + pulse * 3, time * 0.3, Math.PI * 2 + time * 0.3); ctx.stroke();
      }
      ctx.setLineDash([]);
      ctx.fillStyle = '#ffe55c';
      ctx.beginPath(); ctx.arc(mx, my, 28, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#1b3e7a';
      ctx.beginPath(); ctx.arc(mx - 12, my - 7, 23, 0, Math.PI * 2); ctx.fill();

      // Radiant stars with dashed impasto rings
      const stars = [[0.14, 0.17], [0.43, 0.13], [0.71, 0.40], [0.19, 0.44], [0.68, 0.12]];
      stars.forEach(([sx, sy], idx) => {
        const px = sx * W, py = sy * H;
        const r = 13 + (idx % 2) * 5 + pulse * 3;
        ctx.strokeStyle = rgba('#fff29c', 0.72);
        ctx.lineWidth = 3.5;
        ctx.setLineDash([8, 6]);
        ctx.beginPath(); ctx.arc(px, py, r * 1.9, time * 0.4 + idx, time * 0.4 + idx + Math.PI * 2); ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = rgba('#f5d049', 0.35);
        ctx.beginPath(); ctx.arc(px, py, r * 1.35, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff5b0';
        ctx.beginPath(); ctx.arc(px, py, r * 0.65, 0, Math.PI * 2); ctx.fill();
      });

      // Rolling alpine hills + village steeple + flaming cypress silhouettes
      const offH = mod(scrollX * 0.28, 420);
      ctx.fillStyle = '#132752';
      for (let x = -offH; x < W + 420; x += 420) {
        ctx.beginPath();
        ctx.moveTo(x - 40, groundY);
        ctx.quadraticCurveTo(x + 90, groundY - 120, x + 210, groundY - 65);
        ctx.quadraticCurveTo(x + 330, groundY - 145, x + 460, groundY);
        ctx.closePath(); ctx.fill();
        // Village warm yellow windows
        ctx.fillStyle = '#f5d049';
        ctx.fillRect(x + 245, groundY - 24, 6, 8);
        ctx.fillRect(x + 262, groundY - 28, 6, 8);
        ctx.fillRect(x + 286, groundY - 20, 7, 7);
        // Church spire
        ctx.fillStyle = '#0c1833';
        ctx.beginPath();
        ctx.moveTo(x + 305, groundY); ctx.lineTo(x + 312, groundY - 92); ctx.lineTo(x + 320, groundY);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#132752';
      }
      const offC = mod(scrollX * 0.42, 460);
      for (let x = -offC; x < W + 460; x += 460) {
        ctx.fillStyle = '#0a162b';
        ctx.beginPath();
        ctx.moveTo(x + 76, groundY);
        ctx.bezierCurveTo(x + 42, groundY - 110, x + 108, groundY - 205, x + 88, groundY - 275);
        ctx.bezierCurveTo(x + 124, groundY - 190, x + 148, groundY - 105, x + 118, groundY);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = rgba('#2d5a42', 0.55); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(x + 92, groundY - 20); ctx.quadraticCurveTo(x + 76, groundY - 140, x + 90, groundY - 250); ctx.stroke();
      }
      drawGroundBand(ctx, W, H, groundY, '#0d1930', '#f5d049', scrollX, 'speed');
    },

    /* 16. 扭曲的天空 (Munch Expressionism — visceral blood-orange sky waves & skewed bridge!) */
    scream(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Intense layered wavy sky ribbons in blood red, fiery orange, acid yellow & bruised violet
      const bands = [
        { y: -10, col: '#b5172e', amp: 24, freq: 0.011, spd: 2.0 },
        { y: 42, col: '#e84a27', amp: 28, freq: 0.013, spd: -2.4 },
        { y: 102, col: '#ff7b24', amp: 26, freq: 0.012, spd: 2.6 },
        { y: 162, col: '#ffd23f', amp: 22, freq: 0.015, spd: -2.2 },
        { y: 218, col: '#d63e3e', amp: 24, freq: 0.013, spd: 2.1 },
        { y: 274, col: '#6e235c', amp: 22, freq: 0.014, spd: -1.9 },
        { y: 332, col: '#2b325c', amp: 18, freq: 0.012, spd: 1.5 }
      ];
      bands.forEach((b, idx) => {
        ctx.fillStyle = b.col;
        ctx.beginPath();
        ctx.moveTo(0, b.y);
        for (let x = 0; x <= W; x += 28) {
          const wave = Math.sin(x * b.freq + time * b.spd + idx * 1.1) * (b.amp + pulse * 6)
                     + Math.cos(x * 0.024 - time * 1.5 + idx) * 8;
          ctx.lineTo(x, b.y + wave);
        }
        ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
        // Bold dark expressionist outline ridge between ribbons
        ctx.strokeStyle = rgba('#ffef9f', idx === 2 || idx === 3 ? 0.55 : 0.18);
        ctx.lineWidth = idx === 2 ? 4.5 : 2.5;
        ctx.stroke();
      });

      // Swirling dark blue fjord eddy beneath the sky
      ctx.save();
      ctx.strokeStyle = rgba('#53d8fb', 0.45);
      ctx.lineWidth = 4;
      for (let i = 0; i < 4; i++) {
        ctx.beginPath();
        const sy = groundY - 125 + i * 24;
        for (let x = 0; x <= W; x += 30) {
          const y = sy + Math.sin(x * 0.02 + time * 2.5 + i) * 10;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Expressionist crimson sun vortex
      const sx = W * 0.72, sy = H * 0.23;
      ctx.fillStyle = '#fff08a';
      ctx.beginPath(); ctx.arc(sx, sy, 28 + pulse * 5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#ff4d29'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(sx, sy, 44 + pulse * 6, 0.2, Math.PI * 1.7); ctx.stroke();

      // Dramatic skewed perspective fjord bridge railings slashing diagonally
      ctx.fillStyle = '#23132b';
      ctx.beginPath();
      ctx.moveTo(0, groundY - 96); ctx.lineTo(W, groundY - 12);
      ctx.lineTo(W, groundY + 14); ctx.lineTo(0, groundY - 64);
      ctx.closePath(); ctx.fill();

      ctx.strokeStyle = '#140819'; ctx.lineWidth = 7;
      ctx.beginPath(); ctx.moveTo(0, groundY - 128); ctx.lineTo(W, groundY - 26); ctx.stroke();
      ctx.strokeStyle = '#ffcb47'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(0, groundY - 124); ctx.lineTo(W, groundY - 22); ctx.stroke();

      const offP = mod(scrollX * 0.52, 92);
      ctx.strokeStyle = '#140819'; ctx.lineWidth = 6;
      for (let x = -offP; x < W + 92; x += 92) {
        const ty = groundY - 124 + (x / W) * 100;
        ctx.beginPath(); ctx.moveTo(x, ty); ctx.lineTo(x - 18, groundY + 26); ctx.stroke();
      }
      drawGroundBand(ctx, W, H, groundY, '#26142e', '#ffcb47', scrollX, 'speed');
    },

    /* 17. 构成主义海报 (Russian Constructivism — El Lissitzky bold red/black/cream geometry!) */
    constructivist(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Cream aged poster field
      ctx.fillStyle = '#ede5d2';
      ctx.fillRect(0, 0, W, groundY);

      // Diagonal black industrial grid stripes in background
      ctx.save();
      ctx.strokeStyle = rgba('#151515', 0.08);
      ctx.lineWidth = 2;
      for (let i = -H; i < W + H; i += 64) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - H * 0.6, groundY); ctx.stroke();
      }
      ctx.restore();

      // Dynamic sunburst propaganda rays radiating from off-center red disc
      const cx = W * 0.72, cy = H * 0.34;
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(time * 0.09);
      for (let i = 0; i < 16; i++) {
        ctx.rotate((Math.PI * 2) / 16);
        ctx.fillStyle = i % 2 === 0 ? 'rgba(214,40,40,0.24)' : 'rgba(21,21,21,0.09)';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(1400, -48); ctx.lineTo(1400, 48); ctx.closePath(); ctx.fill();
      }
      ctx.restore();

      // Giant red sun disc & bold black concentric ring
      ctx.fillStyle = '#d62828';
      ctx.beginPath(); ctx.arc(cx, cy, 102 + pulse * 8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#151515'; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(cx, cy, 126, Math.PI * 0.5, Math.PI * 1.65); ctx.stroke();

      // Sharp black wedge piercing right toward the red disc (Beat the Whites motif!)
      ctx.fillStyle = '#151515';
      ctx.beginPath();
      ctx.moveTo(0, H * 0.56); ctx.lineTo(cx - 42, cy + 4); ctx.lineTo(0, H * 0.36);
      ctx.closePath(); ctx.fill();

      // Bold angled red girder bar + halftone dots
      ctx.save();
      ctx.translate(W * 0.22, H * 0.24);
      ctx.rotate(-0.18);
      ctx.fillStyle = '#d62828';
      ctx.fillRect(-120, 0, W * 0.44, 42);
      ctx.fillStyle = '#ede5d2';
      ctx.font = '900 22px "Noto Sans CJK SC", sans-serif';
      ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText('ВПЕРЕД · 向前! 24', 28, 22);
      ctx.restore();

      // Rotating black industrial cogwheel
      const gx = W * 0.16, gy = H * 0.62;
      ctx.save(); ctx.translate(gx, gy); ctx.rotate(time * 0.5);
      ctx.fillStyle = '#151515';
      ctx.beginPath(); ctx.arc(0, 0, 44, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        ctx.save(); ctx.rotate(a);
        ctx.fillRect(-9, -58, 18, 20);
        ctx.restore();
      }
      ctx.fillStyle = '#ede5d2';
      ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Vertical poster typography bar right edge
      ctx.fillStyle = '#151515';
      ctx.fillRect(W - 42, 0, 42, groundY);
      ctx.fillStyle = '#ede5d2';
      ctx.font = '900 13px "Noto Sans Mono CJK SC", monospace';
      ctx.save();
      ctx.translate(W - 21, groundY - 24);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('KINO · ART · 1924 // NO.17', 0, 4);
      ctx.restore();

      // Bold poster border stripe & black-red ground
      drawGroundBand(ctx, W, H, groundY, '#151515', '#d62828', scrollX, 'none');
      const offB = mod(scrollX * 1.1, 80);
      ctx.fillStyle = '#d62828';
      for (let x = -offB; x < W + 80; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, groundY + 12); ctx.lineTo(x + 36, groundY + 12);
        ctx.lineTo(x + 22, groundY + 34); ctx.lineTo(x - 14, groundY + 34);
        ctx.closePath(); ctx.fill();
      }
    },

    /* 18. 工程蓝图 (Prussian Blue CAD Drafting Sheet!) */
    blueprint(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Prussian blue drafting paper gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#0a356e');
      bg.addColorStop(1, '#07244d');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Fine minor grid (20px) + crisp major grid (80px)
      const off = mod(scrollX * 0.45, 80);
      ctx.strokeStyle = rgba('#9fe2ff', 0.11); ctx.lineWidth = 1;
      for (let x = -off; x < W; x += 20) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 20) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      ctx.strokeStyle = rgba('#cceeff', 0.24); ctx.lineWidth = 1.3;
      for (let x = -off; x < W; x += 80) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 80) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      // Outer CAD border frame with reference ticks
      ctx.strokeStyle = rgba('#eef7ff', 0.65); ctx.lineWidth = 2;
      ctx.strokeRect(14, 14, W - 28, H - 28);

      // Auxiliary compass arcs & rotating orthographic crosshair
      const cx = W * 0.44, cy = groundY - 96;
      ctx.strokeStyle = rgba('#eef7ff', 0.34); ctx.lineWidth = 1.4;
      ctx.setLineDash([10, 6]);
      ctx.beginPath(); ctx.arc(cx, cy, 185 + pulse * 8, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, cy, 240, -Math.PI * 0.85, -Math.PI * 0.15); ctx.stroke();
      ctx.setLineDash([]);
      // Center axis crosshair extending across sheet
      ctx.strokeStyle = rgba('#9fe2ff', 0.38); ctx.lineWidth = 1;
      ctx.setLineDash([14, 5, 3, 5]);
      ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(W, cy); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, groundY); ctx.stroke();
      ctx.setLineDash([]);

      // Angle callout arc on upper left
      ctx.strokeStyle = '#9fe2ff'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(cx, cy, 145, -Math.PI * 0.92, -Math.PI * 0.62); ctx.stroke();
      ctx.fillStyle = '#eef7ff'; ctx.font = '11px "Noto Sans Mono CJK SC", monospace';
      ctx.fillText('α = 360° BACKFLIP', cx - 185, cy - 118);

      // Exploded wheel detail callout inset on right
      const ix = W * 0.78, iy = H * 0.34;
      ctx.strokeStyle = rgba('#eef7ff', 0.55); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(ix, iy, 54, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.arc(ix, iy, 38, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 6; i++) {
        const a = time * 0.9 + (i / 6) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(ix, iy); ctx.lineTo(ix + Math.cos(a) * 54, iy + Math.sin(a) * 54); ctx.stroke();
      }
      ctx.beginPath(); ctx.moveTo(ix + 40, iy - 40); ctx.lineTo(ix + 68, iy - 64); ctx.lineTo(ix + 118, iy - 64); ctx.stroke();
      ctx.fillStyle = '#9fe2ff'; ctx.font = '11px "Noto Sans Mono CJK SC", monospace';
      ctx.fillText('Ø60 ±0.05', ix + 70, iy - 70);
      ctx.fillText('SEC A-A', ix - 22, iy + 72);

      // Classic drafting title block (shifted clear of top-right UI button)
      const tx = W - 240, ty = groundY + 14;
      if (H - groundY > 72) {
        ctx.strokeStyle = '#eef7ff'; ctx.lineWidth = 1.6;
        ctx.strokeRect(tx, ty, 214, 52);
        ctx.fillStyle = '#eef7ff'; ctx.font = '11px "Noto Sans Mono CJK SC", monospace';
        ctx.fillText('DWG NO. PCK-2025-18', tx + 10, ty + 20);
        ctx.fillText('SCALE 1:1   TOL ±0.1mm', tx + 10, ty + 38);
      }

      drawGroundBand(ctx, W, H, groundY, '#062042', '#eef7ff', scrollX, 'speed');
      ctx.fillStyle = rgba('#9fe2ff', 0.72); ctx.font = '10px "Noto Sans Mono CJK SC", monospace';
      for (let x = 80; x < W - 250; x += 160) {
        ctx.fillText(`${x}mm`, x + 4, groundY - 6);
      }
    },

    /* 19. 示波器 (Deep CRT Phosphor Scope with Multi-Layer Afterglow & Lissajous Tails!) */
    oscilloscope(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Deep phosphor black with subtle green tube curvature glow
      const tube = ctx.createRadialGradient(W * 0.5, H * 0.44, 40, W * 0.5, H * 0.46, W * 0.62);
      tube.addColorStop(0, '#072413');
      tube.addColorStop(0.65, '#031209');
      tube.addColorStop(1, '#010603');
      ctx.fillStyle = tube;
      ctx.fillRect(0, 0, W, H);

      // Authentic CRT calibrated graticule grid with center crosshair sub-ticks
      ctx.strokeStyle = rgba('#3cff7e', 0.14); ctx.lineWidth = 1;
      for (let x = 0; x < W; x += 56) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y < H; y += 56) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }
      const midX = Math.round(W * 0.5), midY = Math.round(groundY * 0.52);
      ctx.strokeStyle = rgba('#3cff7e', 0.34); ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(0, midY); ctx.lineTo(W, midY); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(midX, 0); ctx.lineTo(midX, groundY); ctx.stroke();
      for (let x = 0; x < W; x += 14) {
        ctx.beginPath(); ctx.moveTo(x, midY - 4); ctx.lineTo(x, midY + 4); ctx.stroke();
      }

      // MULTI-LAYER PHOSPHOR AFTERGLOW CARRIER WAVES (persistent trailing ghost echoes!)
      ctx.save();
      for (let trail = 5; trail >= 0; trail--) {
        const lag = trail * 0.11;
        const alpha = trail === 0 ? 1.0 : Math.pow(0.62, trail) * 0.65;
        ctx.strokeStyle = trail === 0 ? '#a8ffbf' : rgba('#3cff7e', alpha);
        ctx.lineWidth = trail === 0 ? 3.2 : 2.2 - trail * 0.2;
        ctx.shadowColor = '#3cff7e';
        ctx.shadowBlur = trail === 0 ? 22 : 10;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 8) {
          const y = H * 0.36 + Math.sin(x * 0.015 + (time - lag) * 5.2) * (54 + pulse * 26)
                  + Math.sin(x * 0.031 - (time - lag) * 2.8) * 14;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Secondary harmonic CH2 phosphor wave
      for (let trail = 3; trail >= 0; trail--) {
        const lag = trail * 0.14;
        ctx.strokeStyle = trail === 0 ? '#3cff7e' : rgba('#3cff7e', 0.25 - trail * 0.06);
        ctx.lineWidth = trail === 0 ? 2.0 : 1.4;
        ctx.shadowBlur = trail === 0 ? 16 : 6;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 10) {
          const y = H * 0.60 + Math.cos(x * 0.023 + (time - lag) * 4.1) * (24 + pulse * 14);
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Luminous rotating Lissajous XY scope display on right side!
      const isNarrow = W < 600;
      const lHalf = isNarrow ? Math.min(58, Math.round(W * 0.15)) : 86;
      const lAmp = Math.round(lHalf * 0.79);
      const lx = isNarrow ? W - lHalf - 16 : W * 0.78;
      const ly = isNarrow ? H * 0.22 : H * 0.34;
      ctx.strokeStyle = rgba('#3cff7e', 0.25); ctx.lineWidth = 1.4;
      ctx.shadowBlur = 0;
      ctx.strokeRect(lx - lHalf, ly - lHalf, lHalf * 2, lHalf * 2);
      for (let trail = 4; trail >= 0; trail--) {
        const lag = trail * 0.09;
        ctx.strokeStyle = trail === 0 ? '#d8ffe3' : rgba('#3cff7e', 0.55 - trail * 0.1);
        ctx.lineWidth = trail === 0 ? 2.8 : 1.6;
        ctx.shadowColor = '#3cff7e';
        ctx.shadowBlur = trail === 0 ? 18 : 8;
        ctx.beginPath();
        for (let i = 0; i <= 90; i++) {
          const a = (i / 90) * Math.PI * 2;
          const px = lx + Math.sin(a * 3 + (time - lag) * 1.9) * lAmp;
          const py = ly + Math.sin(a * 2 + (time - lag) * 1.4) * lAmp;
          if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Subtle CRT corner bezel vignette + bottom telemetry (clear of top UI badges)
      const vig = ctx.createRadialGradient(W * 0.5, H * 0.5, W * 0.28, W * 0.5, H * 0.5, W * 0.65);
      vig.addColorStop(0, 'rgba(0,0,0,0)');
      vig.addColorStop(1, 'rgba(0,0,0,0.68)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      drawGroundBand(ctx, W, H, groundY, '#031208', '#3cff7e', scrollX, 'speed');
      ctx.fillStyle = '#3cff7e'; ctx.font = isNarrow ? '11px "Noto Sans Mono CJK SC", monospace' : '12px "Noto Sans Mono CJK SC", monospace';
      const scopeStatus = isNarrow
        ? 'CH1: 440Hz  CH2: 3:2  2ms/div  AUTO'
        : 'CH1: 440Hz   CH2: LISSAJOUS 3:2   TIME: 2ms/div   TRIG: AUTO';
      ctx.fillText(scopeStatus, isNarrow ? 16 : 24, groundY + 26);
    },

    /* 20. ASCII 终端 (Dense Live Monospace Character Matrix & Prompt!) */
    ascii(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Deep phosphor terminal backdrop
      ctx.fillStyle = '#050907';
      ctx.fillRect(0, 0, W, H);

      // Subtle terminal green ambient glow
      const glow = ctx.createRadialGradient(W * 0.44, groundY - 90, 20, W * 0.44, groundY - 90, W * 0.45);
      glow.addColorStop(0, 'rgba(57,240,118,0.16)');
      glow.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, W, H);

      // Dense falling character streams
      const cols = Math.ceil(W / 20);
      const rows = Math.ceil(groundY / 22);
      const glyphs = ['0', '1', ':', '.', '+', '*', '=', '/', '\\', '#', '%', '@', '$'];
      ctx.font = '14px "Noto Sans Mono CJK SC", monospace';
      for (let c = 0; c < cols; c++) {
        const speedCol = 2.6 + (c % 5) * 0.9;
        const drop = (time * speedCol + c * 2.3) % rows;
        for (let r = 0; r < rows; r++) {
          const dist = mod(drop - r, rows);
          if (dist > 11) continue;
          const alpha = (1 - dist / 11) * (dist < 1.3 ? 1.0 : 0.62);
          ctx.fillStyle = dist < 1.3 ? rgba('#ffb443', alpha) : rgba('#39f076', alpha);
          const ch = glyphs[(c * 7 + r * 3 + Math.floor(time * 7)) % glyphs.length];
          ctx.fillText(ch, c * 20 + 2, r * 22 + 20);
        }
      }

      // ASCII mountain skyline silhouette built from characters
      ctx.fillStyle = rgba('#39f076', 0.42);
      const offM = mod(scrollX * 0.25, 420);
      for (let x = -offM; x < W + 20; x += 20) {
        const peak = Math.floor(3 + Math.abs(Math.sin((x + offM) * 0.012)) * 4);
        for (let p = 0; p < peak; p++) {
          ctx.fillText(p === peak - 1 ? '^' : '#', x, groundY - 10 - p * 18);
        }
      }

      // Terminal command prompt below ground bar (clear of top UI badges!)
      drawGroundBand(ctx, W, H, groundY, '#051209', '#39f076', scrollX, 'none');
      ctx.fillStyle = '#ffb443'; ctx.font = 'bold 15px "Noto Sans Mono CJK SC", monospace';
      const offA = mod(scrollX * 1.25, 56);
      for (let x = -offA; x < W + 56; x += 56) {
        ctx.fillText('===', x, groundY + 22);
      }
      const blink = Math.floor(time * 2.5) % 2 === 0 ? '█' : '';
      ctx.fillStyle = '#39f076'; ctx.font = '13px "Noto Sans Mono CJK SC", monospace';
      ctx.fillText(`user@art-history:~$ ./ride_peacock --era=20/24 --fps=60 ${blink}`, 24, groundY + 46);

      // Faint CRT phosphor bezel pulse border
      ctx.strokeStyle = rgba('#39f076', 0.22 + pulse * 0.12);
      ctx.lineWidth = 2;
      ctx.strokeRect(10, 10, W - 20, H - 20);
    },

    /* 21. 8-bit 游戏 (Authentic NES Crisp Pixel Blocks, Limited Palette, Coins & Health HUD!) */
    eightbit(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Flat NES sky + distant pixel hills
      ctx.fillStyle = '#5c94fc';
      ctx.fillRect(0, 0, W, groundY);

      // Stepped pixel mountain hills (classic SMB style)
      const offH = mod(scrollX * 0.28, 380);
      for (let x = -offH; x < W + 380; x += 380) {
        ctx.fillStyle = '#00a800';
        ctx.fillRect(x + 20, groundY - 24, 128, 24);
        ctx.fillRect(x + 36, groundY - 48, 96, 24);
        ctx.fillRect(x + 52, groundY - 72, 64, 24);
        ctx.fillRect(x + 68, groundY - 88, 32, 16);
        // Pixel eyes on hill
        ctx.fillStyle = '#141226';
        ctx.fillRect(x + 76, groundY - 56, 6, 14);
        ctx.fillRect(x + 92, groundY - 56, 6, 14);
        // Small rounded pixel bush
        ctx.fillStyle = '#58d854';
        ctx.fillRect(x + 210, groundY - 20, 72, 20);
        ctx.fillRect(x + 226, groundY - 36, 40, 16);
      }

      // Chunky white pixel clouds with blue shading
      const offC = mod(scrollX * 0.22, 340);
      for (let x = -offC; x < W + 340; x += 340) {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(x + 40, 108, 96, 24);
        ctx.fillRect(x + 56, 84, 64, 24);
        ctx.fillStyle = '#9cc0fc';
        ctx.fillRect(x + 40, 126, 96, 6);
      }

      // Floating brick & '?' coin blocks + spinning pixel coins + warp pipe!
      const offB = mod(scrollX * 0.65, 380);
      for (let x = -offB; x < W + 380; x += 380) {
        const by = groundY - 178;
        // Brick block
        ctx.fillStyle = '#c84c0c'; ctx.fillRect(x + 100, by, 44, 44);
        ctx.strokeStyle = '#141226'; ctx.lineWidth = 4; ctx.strokeRect(x + 100, by, 44, 44);
        ctx.fillStyle = '#fc9838'; ctx.fillRect(x + 104, by + 4, 36, 6);
        ctx.fillStyle = '#141226'; ctx.fillRect(x + 100, by + 20, 44, 4);
        // '?' Coin block
        const qGlow = pulse > 0.5 ? '#fff080' : '#f8b800';
        ctx.fillStyle = qGlow; ctx.fillRect(x + 144, by, 44, 44);
        ctx.strokeStyle = '#141226'; ctx.lineWidth = 4; ctx.strokeRect(x + 144, by, 44, 44);
        ctx.fillStyle = '#141226'; ctx.font = 'bold 28px monospace'; ctx.textAlign = 'center';
        ctx.fillText('?', x + 166, by + 32);
        // Another brick block
        ctx.fillStyle = '#c84c0c'; ctx.fillRect(x + 188, by, 44, 44);
        ctx.strokeRect(x + 188, by, 44, 44);
        // Spinning pixel coin bobbing above!
        const cw = Math.max(8, Math.round(Math.abs(Math.cos(time * 5 + x * 0.01)) * 24 / 4) * 4);
        const cy = by - 52 + Math.round(Math.sin(time * 6) * 2) * 4;
        ctx.fillStyle = '#f8d840'; ctx.fillRect(x + 166 - cw / 2, cy, cw, 28);
        ctx.fillStyle = '#141226'; ctx.strokeRect(x + 166 - cw / 2, cy, cw, 28);
        // Classic green warp pipe
        ctx.fillStyle = '#00a800'; ctx.fillRect(x + 300, groundY - 82, 56, 82);
        ctx.fillStyle = '#58d854'; ctx.fillRect(x + 308, groundY - 82, 12, 82);
        ctx.strokeStyle = '#141226'; ctx.lineWidth = 4; ctx.strokeRect(x + 300, groundY - 82, 56, 82);
        ctx.fillStyle = '#00e800'; ctx.fillRect(x + 292, groundY - 106, 72, 24);
        ctx.strokeRect(x + 292, groundY - 106, 72, 24);
      }

      // Chunky tiled brick ground!
      drawGroundBand(ctx, W, H, groundY, '#b65b23', '#141226', scrollX, 'none');
      const offT = mod(scrollX, 44);
      ctx.strokeStyle = '#3b1808'; ctx.lineWidth = 3;
      for (let x = -offT; x < W + 44; x += 44) {
        ctx.fillStyle = '#d87028';
        ctx.fillRect(x + 2, groundY + 4, 40, 20);
        ctx.strokeRect(x, groundY + 4, 44, 24);
        ctx.fillStyle = '#a04418';
        ctx.fillRect(x + 24, groundY + 28, 40, 20);
        ctx.strokeRect(x + 22, groundY + 28, 44, 24);
      }

      // Crisp retro Arcade HUD (placed safely on ground bar below gameplay so top badge never overlaps!)
      ctx.textAlign = 'left';
      const hudY = groundY + 26;
      ctx.fillStyle = '#141226';
      ctx.fillRect(16, groundY + 8, Math.min(W - 32, 580), 30);
      ctx.strokeStyle = '#f8d840'; ctx.lineWidth = 2;
      ctx.strokeRect(16, groundY + 8, Math.min(W - 32, 580), 30);
      ctx.fillStyle = '#ffffff'; ctx.font = 'bold 14px monospace';
      ctx.fillText(`SCORE ${String(Math.floor(scrollX * 2)).padStart(6, '0')}   COIN×21   W21`, 28, hudY + 2);
      // Pixel Health Bar hearts/blocks
      ctx.fillStyle = '#f83800';
      const hpX = Math.min(W - 140, 360);
      ctx.fillText('HP', hpX - 24, hudY + 2);
      for (let h = 0; h < 5; h++) {
        ctx.fillRect(hpX + h * 18, groundY + 16, 14, 14);
        ctx.fillStyle = '#ff9888';
        ctx.fillRect(hpX + h * 18 + 2, groundY + 18, 4, 4);
        ctx.fillStyle = '#f83800';
      }
    },

    /* 22. 蒸汽波 (Vaporwave Striped Sunset + 3D Magenta/Cyan Grid + Columns & Palms!) */
    vaporwave(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Deep purple to neon pink twilight sky
      const sky = ctx.createLinearGradient(0, 0, 0, groundY);
      sky.addColorStop(0, '#12052e');
      sky.addColorStop(0.45, '#3b126e');
      sky.addColorStop(0.78, '#b5298f');
      sky.addColorStop(1, '#ff5aa5');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, W, groundY);

      // Subtle synthwave starfield
      const rng = mulberry32(1989);
      for (let i = 0; i < 42; i++) {
        const sx = rng() * W, sy = rng() * (groundY * 0.55);
        ctx.fillStyle = rgba(i % 2 === 0 ? '#39f7ff' : '#ffffff', 0.45 + Math.sin(time * 3 + i) * 0.3);
        ctx.fillRect(sx, sy, 2.5, 2.5);
      }

      // Giant glowing striped outrun sunset!
      const sx = W * 0.5, sy = groundY - 98;
      ctx.save();
      ctx.shadowColor = '#ff4fa3'; ctx.shadowBlur = 42;
      const sg = ctx.createLinearGradient(0, sy - 140, 0, sy + 140);
      sg.addColorStop(0, '#fff06e');
      sg.addColorStop(0.48, '#ff73b3');
      sg.addColorStop(1, '#842ce8');
      ctx.fillStyle = sg;
      ctx.beginPath(); ctx.arc(sx, sy, 138 + pulse * 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // Sunset slice cuts
      ctx.fillStyle = '#501570';
      for (let i = 0; i < 7; i++) {
        ctx.fillRect(sx - 146, sy + 12 + i * 18, 292, 5 + i * 1.5);
      }

      // Distant wireframe neon mountains on horizon
      ctx.fillStyle = '#1b0736';
      ctx.strokeStyle = '#39f7ff'; ctx.lineWidth = 1.6;
      const offM = mod(scrollX * 0.18, 320);
      ctx.beginPath(); ctx.moveTo(0, groundY);
      for (let x = -offM; x <= W + 320; x += 80) {
        ctx.lineTo(x, groundY - 40 - Math.abs(Math.sin((x + offM) * 0.015)) * 75);
      }
      ctx.lineTo(W, groundY); ctx.closePath(); ctx.fill(); ctx.stroke();

      // Classical marble Roman columns & crisp palm silhouettes
      const offP = mod(scrollX * 0.42, 420);
      for (let x = -offP; x < W + 420; x += 420) {
        // Fluted marble Roman column
        ctx.fillStyle = '#250e4a';
        ctx.fillRect(x + 68, groundY - 175, 34, 175);
        ctx.strokeStyle = '#39f7ff'; ctx.lineWidth = 1.6;
        for (let k = 0; k < 4; k++) {
          ctx.beginPath(); ctx.moveTo(x + 74 + k * 7, groundY - 175); ctx.lineTo(x + 74 + k * 7, groundY); ctx.stroke();
        }
        ctx.fillStyle = '#e8d9f5';
        ctx.fillRect(x + 58, groundY - 189, 54, 14);
        ctx.strokeStyle = '#ff4fa3'; ctx.strokeRect(x + 58, groundY - 189, 54, 14);

        // Palm tree silhouette with glowing neon magenta fronds
        ctx.strokeStyle = '#0e041f'; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.moveTo(x + 310, groundY); ctx.quadraticCurveTo(x + 292, groundY - 108, x + 324, groundY - 196); ctx.stroke();
        for (let f = -3; f <= 3; f++) {
          ctx.save();
          ctx.translate(x + 324, groundY - 196);
          ctx.rotate(f * 0.42 + Math.sin(time * 2 + f) * 0.04);
          ctx.fillStyle = f % 2 === 0 ? '#140529' : '#ff4fa3';
          ctx.beginPath(); ctx.ellipse(26, 4, 28, 7, 0.15, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        }
      }

      // 3D perspective scrolling magenta & cyan outrun grid floor!
      ctx.fillStyle = '#110424'; ctx.fillRect(0, groundY, W, H - groundY);
      const vx = W * 0.5;
      ctx.strokeStyle = '#ff4fa3'; ctx.lineWidth = 2.2;
      for (let i = -14; i <= 14; i++) {
        ctx.beginPath(); ctx.moveTo(vx + i * 38, groundY); ctx.lineTo(vx + i * 240, H); ctx.stroke();
      }
      const offZ = mod(scrollX * 0.09, 1);
      for (let i = 0; i < 9; i++) {
        const p = (i + offZ) / 9;
        const gy = groundY + p * p * (H - groundY);
        ctx.strokeStyle = rgba('#39f7ff', 0.35 + p * 0.65);
        ctx.lineWidth = 1.2 + p * 1.6;
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
      }
      ctx.save();
      ctx.shadowColor = '#39f7ff'; ctx.shadowBlur = 16;
      ctx.strokeStyle = '#39f7ff'; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();
      ctx.restore();
    },

    /* 23. 低多边形线框 (3D Projected Triangle Mesh Horizon + Glowing Nodes!) */
    lowpoly(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Deep space indigo gradient
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#070b1f');
      bg.addColorStop(0.68, '#141d42');
      bg.addColorStop(1, '#0b1029');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Layered 3D triangulated mountain mesh
      const off = mod(scrollX * 0.42, 140);
      const cols = Math.ceil(W / 140) + 3;
      const topPts = [], midPts = [];
      for (let c = -1; c <= cols; c++) {
        const x = c * 140 - off;
        const h1 = Math.sin(c * 1.2 + time * 1.15) * 46 + 150;
        const h2 = Math.cos(c * 1.8 - time * 0.85) * 30 + 68;
        topPts.push({ x, y: groundY - h1 });
        midPts.push({ x: x + 70, y: groundY - h2 });
      }
      for (let i = 0; i < topPts.length - 1; i++) {
        const a = topPts[i], b = topPts[i + 1], m = midPts[i];
        // Upper sky facet
        ctx.fillStyle = i % 2 === 0 ? 'rgba(98,245,216,0.12)' : 'rgba(159,135,255,0.18)';
        ctx.strokeStyle = '#62f5d8'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.lineTo(m.x, m.y); ctx.closePath();
        ctx.fill(); ctx.stroke();
        // Lower facets to ground
        ctx.fillStyle = i % 2 === 0 ? 'rgba(159,135,255,0.22)' : 'rgba(255,107,166,0.16)';
        ctx.beginPath(); ctx.moveTo(a.x, groundY); ctx.lineTo(a.x, a.y); ctx.lineTo(m.x, m.y); ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.fillStyle = 'rgba(98,245,216,0.16)';
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(b.x, b.y); ctx.lineTo(b.x, groundY); ctx.closePath();
        ctx.fill(); ctx.stroke();

        // Glowing vertices with halo rings
        [a, m].forEach((pt, idx) => {
          ctx.fillStyle = rgba(idx === 0 ? '#62f5d8' : '#ff6ba6', 0.32);
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 7 + pulse * 3, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(pt.x, pt.y, 2.8, 0, Math.PI * 2); ctx.fill();
        });
      }

      // True 3D rotating wireframe octahedron floating in sky
      const ox = W * 0.74, oy = H * 0.25;
      const verts = [[0, -56, 0], [50, 0, 0], [0, 0, 50], [-50, 0, 0], [0, 0, -50], [0, 56, 0]];
      const proj = verts.map(([x, y, z]) => {
        const rx = x * Math.cos(time * 0.9) - z * Math.sin(time * 0.9);
        const rz = x * Math.sin(time * 0.9) + z * Math.cos(time * 0.9);
        const ry = y * Math.cos(0.45) - rz * Math.sin(0.45);
        const persp = 260 / (260 + rz);
        return { x: ox + rx * persp, y: oy + ry * persp };
      });
      const edges = [[0,1],[0,2],[0,3],[0,4],[5,1],[5,2],[5,3],[5,4],[1,2],[2,3],[3,4],[4,1]];
      ctx.save();
      ctx.strokeStyle = '#9f87ff'; ctx.lineWidth = 2;
      ctx.shadowColor = '#62f5d8'; ctx.shadowBlur = 10;
      edges.forEach(([i, j]) => {
        ctx.beginPath(); ctx.moveTo(proj[i].x, proj[i].y); ctx.lineTo(proj[j].x, proj[j].y); ctx.stroke();
      });
      ctx.fillStyle = '#ffffff';
      proj.forEach(p => { ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2); ctx.fill(); });
      ctx.restore();

      // Triangulated perspective wireframe floor
      ctx.fillStyle = '#0d1330'; ctx.fillRect(0, groundY, W, H - groundY);
      ctx.strokeStyle = rgba('#62f5d8', 0.45); ctx.lineWidth = 1.4;
      const offF = mod(scrollX * 0.95, 96);
      for (let x = -offF - 96; x < W + 96; x += 96) {
        ctx.beginPath();
        ctx.moveTo(x, groundY); ctx.lineTo(x + 48, H); ctx.lineTo(x + 96, groundY);
        ctx.stroke();
      }
      ctx.strokeStyle = '#62f5d8'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, groundY); ctx.lineTo(W, groundY); ctx.stroke();
    },

    /* 24. 代码编辑器 (Modern Dark IDE Workspace with Tabs, Gutter, Highlighted Code & Cursor!) */
    ide(ctx, W, H, groundY, s, scrollX, time, pulse) {
      // Sleek Tokyo-Night inspired editor canvas
      ctx.fillStyle = '#181b24';
      ctx.fillRect(0, 0, W, H);

      // Subtle Top Tab Bar (sits cleanly beneath top-left floating badge height)
      const isNarrow = W < 600;
      const tabY = 0, tabH = 38;
      const gutterW = isNarrow ? 34 : 56;
      const codeX = isNarrow ? 44 : 76;
      ctx.fillStyle = '#12151c'; ctx.fillRect(0, tabY, W, tabH);
      if (!isNarrow) {
        ctx.fillStyle = '#1f2433'; ctx.fillRect(58, 4, 212, 34);
        ctx.fillStyle = '#181b24'; ctx.fillRect(274, 4, 152, 34);
        ctx.strokeStyle = '#7dcfff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(58, 37); ctx.lineTo(270, 37); ctx.stroke();
        ctx.font = '12.5px "Noto Sans Mono CJK SC", monospace';
        ctx.fillStyle = '#c0caf5';
        ctx.fillText('● peacock_through_art.js', 72, 25);
        ctx.fillStyle = '#565f89';
        ctx.fillText('stations.json', 294, 25);
      }

      // Subtle right-side minimap preview column
      if (W > 700) {
        const mw = 92;
        ctx.fillStyle = '#141720';
        ctx.fillRect(W - mw, tabH, mw, groundY - tabH);
        for (let i = 0; i < 20; i++) {
          ctx.fillStyle = i % 3 === 0 ? rgba('#bb9af7', 0.35) : i % 3 === 1 ? rgba('#7dcfff', 0.32) : rgba('#9ece6a', 0.28);
          const barW = 22 + ((i * 29) % 52);
          ctx.fillRect(W - mw + 12, tabH + 26 + i * 11, barW, 4);
        }
      }

      // Left Gutter with Line Numbers
      ctx.fillStyle = '#141720'; ctx.fillRect(0, tabH, gutterW, groundY - tabH);

      // Syntax-highlighted code lines clearly visible & offset beneath top badge
      const codeLines = [
        [['import ', '#bb9af7'], ['{ Peacock, BMX, Canvas } ', '#c0caf5'], ['from ', '#bb9af7'], ["'./history'", '#9ece6a']],
        [['const ', '#bb9af7'], ['STATIONS ', '#7dcfff'], ['= ', '#89ddff'], ['24', '#ff9e64'], ['; // 撒哈拉岩画 → IDE', '#565f89']],
        [['function ', '#bb9af7'], ['jumpThroughFrame', '#7aa2f7'], ['(', '#c0caf5'], ['era, beat', '#e0af68'], [') {', '#c0caf5']],
        [['  ', '#c0caf5'], ['const ', '#bb9af7'], ['flip ', '#7dcfff'], ['= ', '#89ddff'], ['backflip360', '#7aa2f7'], ['(beat);', '#c0caf5']],
        [['  ', '#c0caf5'], ['clipWorld', '#7aa2f7'], ['(frameX, era - 1, era);', '#c0caf5']],
        [['  ', '#c0caf5'], ['return ', '#bb9af7'], ['tailFeathers', '#7dcfff'], ['.springRebound();', '#c0caf5']],
        [['}', '#c0caf5']],
        [['// ♫ BPM: 120 · D Major · All 24 eras in sync!', '#565f89']],
        [['export default ', '#bb9af7'], ['runPeacockGallery', '#7aa2f7'], ['({ loop: ', '#c0caf5'], ['true', '#ff9e64'], [' });', '#c0caf5']]
      ];

      ctx.font = isNarrow ? '10.5px "Noto Sans Mono CJK SC", monospace' : '15px "Noto Sans Mono CJK SC", monospace';
      const lineH = isNarrow ? 24 : 29;
      const startY = isNarrow ? 92 : 96;
      const activeIdx = 4;
      codeLines.forEach((tokens, i) => {
        const y = startY + i * lineH;
        if (y > groundY - 14) return;
        // Highlight current execution line with subtle beat pulse
        if (i === activeIdx) {
          ctx.fillStyle = rgba('#7dcfff', 0.08 + pulse * 0.06);
          ctx.fillRect(gutterW, y - (isNarrow ? 15 : 18), W - (W > 700 ? 148 : gutterW), lineH);
          ctx.fillStyle = '#7dcfff';
          ctx.fillRect(gutterW, y - (isNarrow ? 15 : 18), 3, lineH);
        }
        ctx.fillStyle = i === activeIdx ? '#7dcfff' : '#4a5270';
        ctx.fillText(String(i + 1).padStart(2, ' '), isNarrow ? 10 : 18, y);

        let x = codeX;
        tokens.forEach(([text, color]) => {
          ctx.fillStyle = color;
          ctx.fillText(text, x, y);
          x += ctx.measureText(text).width;
        });
        // Blinking IDE cursor
        if (i === 5 && Math.floor(time * 2.2) % 2 === 0) {
          ctx.fillStyle = '#7dcfff';
          ctx.fillRect(x + 2, y - (isNarrow ? 11 : 14), isNarrow ? 2 : 3, isNarrow ? 14 : 19);
        }
        // Matching bracket highlight boxes on line 3
        if (i === 2) {
          ctx.strokeStyle = rgba('#e0af68', 0.8); ctx.lineWidth = 1.4;
          const b1 = codeX + ctx.measureText('function jumpThroughFrame').width;
          const b2 = codeX + ctx.measureText('function jumpThroughFrame(era, beat').width;
          const bw = isNarrow ? 8 : 11;
          const bh = isNarrow ? 14 : 19;
          ctx.strokeRect(b1 - 1, y - (isNarrow ? 11 : 14), bw, bh);
          ctx.strokeRect(b2 - 1, y - (isNarrow ? 11 : 14), bw, bh);
        }
      });

      // Editor floor & status bar
      drawGroundBand(ctx, W, H, groundY, '#202534', '#7dcfff', scrollX, 'speed');
      ctx.fillStyle = '#7dcfff'; ctx.font = isNarrow ? '11px "Noto Sans Mono CJK SC", monospace' : '12px "Noto Sans Mono CJK SC", monospace';
      const statusText = isNarrow ? 'JS · UTF-8 · ✓ 0 err' : 'UTF-8   JavaScript   Ln 24, Col 24   ✓ 0 errors   ♫ 120 BPM';
      ctx.fillText(statusText, Math.max(16, W - (isNarrow ? 156 : 410)), groundY + 26);
    }
  };

  return { draw };
})();
