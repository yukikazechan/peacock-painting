/* Articulated Peacock + BMX Bike Renderer & Kinematics Engine (24 Art Styles) */
window.Peacock = (function () {
  const { rgba, solveIK, clamp, lerp } = window.Util;

  // Color & line palettes for each of the 24 stations
  const STYLE_THEME = {
    sahara: {
      body: '#2a1208', body2: '#6e3418', neck: '#d89b5a', beak: '#f0b878',
      crest: '#f0b878', leg: '#2a1208', bike: '#3b1c0c', rim: '#f0b878',
      feathers: ['#e89c52', '#c85a2c', '#f5cb8d', '#4a1c0e'], eye: '#f7d9a8'
    },
    egypt: {
      body: '#1e6e7a', body2: '#134e59', neck: '#c99b44', beak: '#e6b84f',
      crest: '#e6b84f', leg: '#a36b2c', bike: '#c99b44', rim: '#1e6e7a',
      feathers: ['#1e6e7a', '#d9a441', '#a83324', '#2d8a6e'], eye: '#1e160d'
    },
    greek: {
      body: '#17100c', body2: '#17100c', neck: '#17100c', beak: '#d9713b',
      crest: '#17100c', leg: '#17100c', bike: '#17100c', rim: '#d9713b',
      feathers: ['#17100c', '#2a1912', '#17100c', '#17100c'], eye: '#f0a668'
    },
    han: {
      body: '#e5e0d3', body2: '#b8b2a4', neck: '#e5e0d3', beak: '#f2eee4',
      crest: '#e5e0d3', leg: '#e5e0d3', bike: '#d9d4c7', rim: '#f2eee4',
      feathers: ['#e5e0d3', '#cbc5b6', '#f2eee4', '#9e988a'], eye: '#222426'
    },
    dunhuang: {
      body: '#1d6b66', body2: '#b93f2b', neck: '#257d76', beak: '#f0c85f',
      crest: '#f0c85f', leg: '#a8422b', bike: '#d8a642', rim: '#b93f2b',
      feathers: ['#2a8f84', '#d45138', '#f2cb63', '#2d5796'], eye: '#f7d972'
    },
    song: {
      body: '#1f2120', body2: '#464945', neck: '#1b1d1c', beak: '#9c2d23',
      crest: '#9c2d23', leg: '#2a2c2b', bike: '#2a2c2b', rim: '#3c3e3b',
      feathers: ['#1b1d1c', '#3d403c', '#5e615c', '#9c2d23'], eye: '#f0ead8'
    },
    illuminated: {
      body: '#1d4d8f', body2: '#8a2323', neck: '#1a427a', beak: '#f2c64b',
      crest: '#f2c64b', leg: '#7a2220', bike: '#d4a337', rim: '#1d4d8f',
      feathers: ['#f2c64b', '#1d4d8f', '#8a2323', '#257a55'], eye: '#1b120c'
    },
    persian: {
      body: '#0f7a68', body2: '#1c4f8a', neck: '#0e6659', beak: '#f3c34d',
      crest: '#f3c34d', leg: '#a34a2b', bike: '#e6b843', rim: '#1c4f8a',
      feathers: ['#f3c34d', '#1c4f8a', '#0f8c73', '#c83e4d'], eye: '#f3c34d'
    },
    renaissance: {
      body: '#8b633c', body2: '#5c3c22', neck: '#704b2a', beak: '#3f2715',
      crest: '#5c3c22', leg: '#4d321c', bike: '#5a3a20', rim: '#784c27',
      feathers: ['#8e4526', '#694426', '#b58b57', '#4a2e18'], eye: '#2b1b0f'
    },
    bluewhite: {
      body: '#f4f8fb', body2: '#1a4b94', neck: '#1c52a3', beak: '#143c7a',
      crest: '#1a4b94', leg: '#1a4b94', bike: '#1a4b94', rim: '#2664bf',
      feathers: ['#1a4b94', '#3875c9', '#f4f8fb', '#113368'], eye: '#102e61'
    },
    shadow: {
      body: '#b8281c', body2: '#1f7a4d', neck: '#d87d24', beak: '#f7c959',
      crest: '#c92e22', leg: '#331409', bike: '#2a1107', rim: '#b8281c',
      feathers: ['#d93824', '#228a56', '#e69b2a', '#261008'], eye: '#ffeb99'
    },
    ukiyoe: {
      body: '#1e5078', body2: '#d9573b', neck: '#1a4468', beak: '#f0c35e',
      crest: '#d9573b', leg: '#1c242b', bike: '#1e3a54', rim: '#d9573b',
      feathers: ['#1d4f7a', '#3c859e', '#d9573b', '#f0dfbe'], eye: '#141a20'
    },
    papercut: {
      body: '#cc1b24', body2: '#a8121a', neck: '#cc1b24', beak: '#f7c948',
      crest: '#cc1b24', leg: '#b8161e', bike: '#cc1b24', rim: '#f7c948',
      feathers: ['#cc1b24', '#e02f36', '#a8121a', '#fff5e6'], eye: '#fff5e6'
    },
    pointillism: {
      body: '#1e78a8', body2: '#2d9e66', neck: '#1d589e', beak: '#f7a625',
      crest: '#f7cb2f', leg: '#8c4b75', bike: '#3b518c', rim: '#f7cb2f',
      feathers: ['#1e78a8', '#2eb872', '#f7cb2f', '#d94d7a'], eye: '#1b2b4a'
    },
    starry: {
      body: '#1e4e94', body2: '#f5d049', neck: '#2560b0', beak: '#ffba33',
      crest: '#f5d049', leg: '#102447', bike: '#f5d049', rim: '#60b0f4',
      feathers: ['#f5d049', '#3876c9', '#7ad0f5', '#21417d'], eye: '#0d1b36'
    },
    scream: {
      body: '#2a1d3d', body2: '#e85b2c', neck: '#3c2552', beak: '#ffcb47',
      crest: '#ff7034', leg: '#1c1228', bike: '#f07834', rim: '#ffcb47',
      feathers: ['#ffcb47', '#e85b2c', '#7a2c6b', '#39b5a3'], eye: '#ffeb80'
    },
    constructivist: {
      body: '#d62828', body2: '#151515', neck: '#151515', beak: '#d62828',
      crest: '#d62828', leg: '#151515', bike: '#151515', rim: '#d62828',
      feathers: ['#d62828', '#151515', '#ede5d2', '#d62828'], eye: '#ede5d2'
    },
    blueprint: {
      body: '#0f4a92', body2: '#0c3b75', neck: '#0f4a92', beak: '#eef7ff',
      crest: '#eef7ff', leg: '#eef7ff', bike: '#eef7ff', rim: '#9fe2ff',
      feathers: ['#9fe2ff', '#eef7ff', '#48a4f0', '#eef7ff'], eye: '#eef7ff'
    },
    oscilloscope: {
      body: '#051f0e', body2: '#0b381b', neck: '#3cff7e', beak: '#9fffbc',
      crest: '#3cff7e', leg: '#3cff7e', bike: '#3cff7e', rim: '#3cff7e',
      feathers: ['#3cff7e', '#9fffbc', '#1cd960', '#c8ffda'], eye: '#c8ffda'
    },
    ascii: {
      body: '#39f076', body2: '#1c9e49', neck: '#39f076', beak: '#ffb443',
      crest: '#ffb443', leg: '#39f076', bike: '#ffb443', rim: '#39f076',
      feathers: ['#39f076', '#ffb443', '#7dffaa', '#26b857'], eye: '#ffb443'
    },
    eightbit: {
      body: '#00a8e8', body2: '#00d860', neck: '#0078f8', beak: '#f8b800',
      crest: '#f8d840', leg: '#f87818', bike: '#f83800', rim: '#f8d840',
      feathers: ['#00d860', '#f8d840', '#00a8f8', '#f85898'], eye: '#141226'
    },
    vaporwave: {
      body: '#482080', body2: '#ff4fa3', neck: '#39f7ff', beak: '#ffe169',
      crest: '#ff7be5', leg: '#39f7ff', bike: '#ff4fa3', rim: '#39f7ff',
      feathers: ['#39f7ff', '#ff4fa3', '#b86bff', '#ffe169'], eye: '#ffffff'
    },
    lowpoly: {
      body: '#2a9d8f', body2: '#6c63ff', neck: '#43d9bd', beak: '#ffd166',
      crest: '#62f5d8', leg: '#9f87ff', bike: '#62f5d8', rim: '#ff6ba6',
      feathers: ['#62f5d8', '#7d73ff', '#ff6ba6', '#ffd166'], eye: '#ffffff'
    },
    ide: {
      body: '#7aa2f7', body2: '#bb9af7', neck: '#7dcfff', beak: '#e0af68',
      crest: '#9ece6a', leg: '#7dcfff', bike: '#7dcfff', rim: '#bb9af7',
      feathers: ['#7dcfff', '#bb9af7', '#9ece6a', '#f7768e'], eye: '#ffffff'
    }
  };

  function getTheme(station) {
    return STYLE_THEME[station.key] || STYLE_THEME.ide;
  }

  // Draws the complete articulated Peacock + BMX bike centered at (cx, groundY - jumpY)
  function draw(ctx, cx, groundY, state, station, time) {
    const key = station.key;
    const t = getTheme(station);
    const scale = state.scale || 1;
    const jumpY = state.jumpY || 0;
    const flipAngle = state.flipAngle || 0;      // 0..2PI backflip (negative = nose up!)
    const shock = clamp(state.shock || 0, -0.3, 1.2); // wheel suspension dip
    const wheelAngle = state.wheelAngle || 0;
    const crankAngle = wheelAngle * 0.52;
    const tailSpread = state.tailSpread || 1.0;  // 1 normal, >1.5 midair flare!
    const tailBounce = state.tailBounce || 0;    // damped secondary spring angle
    const bodyPitch = state.bodyPitch || 0.14;   // leaning forward pedal impulse
    const crouch = state.crouch || 0;

    // For special full-matrix modes (8-bit, ASCII), we can render into a crisp offscreen style OR custom draw
    if (key === 'eightbit') {
      drawPixelMode(ctx, cx, groundY, state, station, time, t);
      return;
    }

    ctx.save();
    // Ground contact shadow (shrinks & softens as peacock jumps higher!)
    if (key !== 'blueprint' && key !== 'oscilloscope' && key !== 'ascii') {
      const shScale = clamp(1 - jumpY / 280, 0.25, 1);
      ctx.save();
      ctx.translate(cx, groundY + 4);
      const sg = ctx.createRadialGradient(0, 0, 12, 0, 0, 92 * scale * shScale);
      sg.addColorStop(0, key === 'shadow' ? 'rgba(0,0,0,0.22)' : 'rgba(0,0,0,0.34)');
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 94 * scale * shScale, 12 * scale * shScale, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Pivot around bike+rider center of mass during backflip!
    const pivotY = groundY - jumpY - 62 * scale;
    ctx.translate(cx, pivotY);
    ctx.rotate(-flipAngle); // negative angle = nose-up counter-clockwise backflip!
    ctx.scale(scale, scale);
    ctx.translate(0, 62); // back down to y=0 at wheel contact plane

    // Apply suspension & crouch compression
    const frameDrop = shock * 13 + crouch * 11;
    const wheelR = 30;
    const rearX = -48;
    const frontX = 52;
    const wheelY = -wheelR;
    const tireSquash = 1 - Math.max(0, shock) * 0.14;

    // Key bike joints
    const bbX = -2, bbY = -30 + frameDrop * 0.8;
    const seatX = -24, seatY = -74 + frameDrop;
    const headTopX = 32, headTopY = -78 + frameDrop;
    const headBotX = 39, headBotY = -60 + frameDrop;
    const gripX = 30, gripY = -95 + frameDrop;

    // Back pedal (180 deg behind front pedal)
    const armLen = 15;
    const backPedalX = bbX + Math.cos(crankAngle + Math.PI) * armLen;
    const backPedalY = bbY + Math.sin(crankAngle + Math.PI) * armLen;
    const frontPedalX = bbX + Math.cos(crankAngle) * armLen;
    const frontPedalY = bbY + Math.sin(crankAngle) * armLen;

    // Hip on saddle (bobbing slightly with pedal impulse!)
    const pedalBob = Math.sin(crankAngle * 2) * 2.2;
    const hipX = seatX + 10 + bodyPitch * 12;
    const hipY = seatY - 12 + pedalBob - crouch * 4;

    // Torso center & shoulder
    const shoulderX = hipX + 26 + bodyPitch * 18;
    const shoulderY = hipY - 15 + crouch * 8;

    // Neck & Head
    const headBob = Math.sin(crankAngle * 2 + 0.6) * 2.5 + tailBounce * 8;
    const headX = shoulderX + 24;
    const headY = shoulderY - 34 + headBob;

    // 1. Style pre-effects (neon glow / CRT phosphor)
    if (key === 'oscilloscope' || key === 'vaporwave' || key === 'ide') {
      ctx.shadowColor = key === 'oscilloscope' ? '#3cff7e' : t.rim;
      ctx.shadowBlur = key === 'oscilloscope' ? 14 : 10;
    }

    // 2. Render lush dynamic TAIL FEATHERS behind the body!
    drawTail(ctx, hipX - 10, hipY - 2, state, station, t, time, tailSpread, tailBounce, bodyPitch);

    // 3. Back leg (IK to back pedal)
    drawLeg(ctx, hipX - 2, hipY + 4, backPedalX, backPedalY, t, station, true);

    // 4. Back pedal crank arm
    drawCrankArm(ctx, bbX, bbY, backPedalX, backPedalY, t, station, true);

    // 5. BMX Wheels (Rear + Front)
    drawWheel(ctx, rearX, wheelY, wheelR, tireSquash, wheelAngle, t, station, time);
    drawWheel(ctx, frontX, wheelY, wheelR, tireSquash, wheelAngle, t, station, time);

    // 6. BMX Chain & Chainrings
    drawChain(ctx, rearX, wheelY, bbX, bbY, wheelAngle, t, station);

    // 7. BMX Frame & Handlebars
    drawBikeFrame(ctx, rearX, frontX, wheelY, bbX, bbY, seatX, seatY, headTopX, headTopY, headBotX, headBotY, gripX, gripY, t, station);

    // 8. Peacock Body, Neck, Wing, Head, Crest & Beak
    drawPeacockBody(ctx, hipX, hipY, shoulderX, shoulderY, headX, headY, gripX, gripY, t, station, time, state);

    // 9. Front Crank Arm & Front Leg (IK to front pedal)
    drawCrankArm(ctx, bbX, bbY, frontPedalX, frontPedalY, t, station, false);
    drawLeg(ctx, hipX + 2, hipY + 5, frontPedalX, frontPedalY, t, station, false);

    // 10. Style overlays (blueprint dimensions / shadow puppet brass rods / ASCII overlay)
    if (key === 'blueprint') drawBlueprintCallouts(ctx, rearX, frontX, wheelY, wheelR, hipX, headY);
    if (key === 'shadow') drawPuppetRods(ctx, hipX, hipY, headX, headY, frontPedalX, frontPedalY, gripX, gripY);
    if (key === 'ascii') drawAsciiOverlay(ctx, rearX, frontX, wheelY, wheelR, hipX, shoulderX, headX, headY, tailSpread, tailBounce, time);

    ctx.shadowBlur = 0;
    ctx.restore();
  }

  function drawWheel(ctx, wx, wy, r, squashY, angle, t, station, time) {
    const key = station.key;
    ctx.save();
    ctx.translate(wx, wy + r * (1 - squashY));
    ctx.scale(1 / Math.sqrt(squashY), squashY);

    if (key === 'blueprint') {
      ctx.strokeStyle = '#eef7ff';
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([4, 3]);
      ctx.strokeStyle = '#9fe2ff';
      ctx.beginPath(); ctx.arc(0, 0, r - 6, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      for (let i = 0; i < 8; i++) {
        const a = angle + i * (Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(a) * (r - 6), Math.sin(a) * (r - 6));
        ctx.stroke();
      }
      // Crosshair center
      ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.moveTo(0, -6); ctx.lineTo(0, 6); ctx.stroke();
      ctx.restore();
      return;
    }

    if (key === 'oscilloscope') {
      ctx.strokeStyle = '#3cff7e';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (let i = 0; i <= 32; i++) {
        const a = (i / 32) * Math.PI * 2;
        const wob = Math.sin(a * 6 + time * 14) * 1.4;
        const px = Math.cos(a) * (r + wob);
        const py = Math.sin(a) * (r + wob);
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.strokeStyle = rgba('#3cff7e', 0.6);
      ctx.lineWidth = 1.2;
      for (let i = 0; i < 6; i++) {
        const a = angle + i * (Math.PI / 3);
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
      }
      ctx.restore();
      return;
    }

    if (key === 'lowpoly') {
      const sides = 8;
      ctx.fillStyle = rgba(t.bike, 0.25);
      ctx.strokeStyle = t.rim;
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (let i = 0; i < sides; i++) {
        const a = angle + (i / sides) * Math.PI * 2;
        const px = Math.cos(a) * r, py = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      for (let i = 0; i < sides; i++) {
        const a = angle + (i / sides) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
      }
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < sides; i++) {
        const a = angle + (i / sides) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 2.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      return;
    }

    // Standard BMX wheel tailored to style!
    const spokeCount = key === 'papercut' ? 6 : key === 'song' ? 5 : 8;
    // Spokes
    ctx.strokeStyle = key === 'pointillism' ? t.rim : rgba(t.rim, 0.72);
    ctx.lineWidth = key === 'greek' || key === 'han' ? 2 : 1.5;
    for (let i = 0; i < spokeCount; i++) {
      const a = angle + (i / spokeCount) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(a) * (r - 4), Math.sin(a) * (r - 4));
      ctx.stroke();
    }

    // Tire outer
    if (key === 'song') {
      // Calligraphic dry-brush wheel ring!
      ctx.strokeStyle = '#1b1d1c';
      ctx.lineWidth = 4.6;
      ctx.beginPath(); ctx.arc(0, 0, r - 1, angle, angle + Math.PI * 1.85); ctx.stroke();
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(0, 0, r - 4, angle + 0.4, angle + Math.PI * 2.1); ctx.stroke();
    } else if (key === 'pointillism') {
      for (let i = 0; i < 20; i++) {
        const a = angle + (i / 20) * Math.PI * 2;
        ctx.fillStyle = t.feathers[i % t.feathers.length];
        ctx.beginPath(); ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 3.6, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.strokeStyle = key === 'bluewhite' ? '#1a4b94' : t.bike;
      ctx.lineWidth = key === 'constructivist' ? 7 : 6;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();

      // Inner accent rim
      ctx.strokeStyle = t.rim;
      ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(0, 0, r - 4.5, 0, Math.PI * 2); ctx.stroke();

      // Tire spin marker (makes rolling speed SUPER readable!)
      ctx.fillStyle = t.beak;
      const mx = Math.cos(angle) * (r - 4.5);
      const my = Math.sin(angle) * (r - 4.5);
      ctx.beginPath(); ctx.arc(mx, my, 3.2, 0, Math.PI * 2); ctx.fill();
    }

    // Center hub
    ctx.fillStyle = t.rim;
    ctx.beginPath(); ctx.arc(0, 0, 5.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = t.bike;
    ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();

    ctx.restore();
  }

  function drawChain(ctx, rearX, rearY, bbX, bbY, wheelAngle, t, station) {
    const key = station.key;
    ctx.save();
    // Moving dashed chain between bottom bracket & rear hub
    ctx.strokeStyle = key === 'blueprint' ? '#9fe2ff' : key === 'oscilloscope' ? '#3cff7e' : rgba(t.rim, 0.85);
    ctx.lineWidth = 2.2;
    ctx.setLineDash([4, 3]);
    ctx.lineDashOffset = -wheelAngle * 14;
    ctx.beginPath();
    ctx.moveTo(rearX, rearY - 6);
    ctx.lineTo(bbX, bbY - 10);
    ctx.moveTo(rearX, rearY + 6);
    ctx.lineTo(bbX, bbY + 10);
    ctx.stroke();
    ctx.setLineDash([]);

    // Front chainring gear
    ctx.fillStyle = key === 'oscilloscope' ? '#082411' : t.bike;
    ctx.strokeStyle = t.rim;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(bbX, bbY, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Gear rotation notches
    ctx.strokeStyle = t.beak;
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a = wheelAngle * 0.52 + i * (Math.PI / 2);
      ctx.beginPath();
      ctx.moveTo(bbX + Math.cos(a) * 3, bbY + Math.sin(a) * 3);
      ctx.lineTo(bbX + Math.cos(a) * 8.5, bbY + Math.sin(a) * 8.5);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawBikeFrame(ctx, rearX, frontX, wheelY, bbX, bbY, seatX, seatY, headTopX, headTopY, headBotX, headBotY, gripX, gripY, t, station) {
    const key = station.key;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const frameColor = key === 'oscilloscope' ? '#3cff7e' : key === 'blueprint' ? '#eef7ff' : t.bike;
    const accentColor = t.rim;

    // Thick structural tubes (classic crisp BMX diamond!)
    const lw = key === 'blueprint' || key === 'oscilloscope' || key === 'lowpoly' ? 2.8 : 6.2;
    ctx.strokeStyle = frameColor;
    ctx.lineWidth = lw;
    ctx.beginPath();
    // Chainstay + Seatstay
    ctx.moveTo(rearX, wheelY); ctx.lineTo(bbX, bbY);
    ctx.moveTo(rearX, wheelY); ctx.lineTo(seatX + 3, seatY + 8);
    // Seat tube
    ctx.moveTo(bbX, bbY); ctx.lineTo(seatX, seatY);
    // Down tube
    ctx.moveTo(bbX, bbY); ctx.lineTo(headBotX, headBotY);
    // Top tube
    ctx.moveTo(seatX + 3, seatY + 8); ctx.lineTo(headTopX, headTopY);
    // Head tube + Fork
    ctx.moveTo(headTopX, headTopY); ctx.lineTo(frontX, wheelY);
    // Stem + BMX high handlebars
    ctx.moveTo(headTopX, headTopY); ctx.lineTo(headTopX + 2, gripY - 2);
    ctx.lineTo(gripX, gripY);
    ctx.stroke();

    // Inner highlight tube line for lush graphic feel
    if (key !== 'greek' && key !== 'song' && key !== 'blueprint' && key !== 'oscilloscope') {
      ctx.strokeStyle = rgba(accentColor, 0.72);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(seatX + 4, seatY + 7); ctx.lineTo(headTopX - 2, headTopY);
      ctx.moveTo(bbX + 2, bbY - 2); ctx.lineTo(headBotX - 2, headBotY);
      ctx.stroke();
    }

    // Saddle
    ctx.fillStyle = accentColor;
    ctx.beginPath();
    ctx.ellipse(seatX - 2, seatY - 3, 13, 5, -0.08, 0, Math.PI * 2);
    ctx.fill();

    // Handlebar grip cap
    ctx.fillStyle = t.beak;
    ctx.beginPath();
    ctx.arc(gripX, gripY, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawCrankArm(ctx, bbX, bbY, px, py, t, station, isBack) {
    ctx.save();
    ctx.strokeStyle = isBack ? rgba(t.rim, 0.55) : t.rim;
    ctx.lineWidth = isBack ? 3.2 : 3.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(bbX, bbY);
    ctx.lineTo(px, py);
    ctx.stroke();
    // Pedal bar
    ctx.fillStyle = isBack ? t.bike : t.beak;
    ctx.fillRect(px - 7, py - 2.5, 14, 5);
    ctx.restore();
  }

  function drawLeg(ctx, hx, hy, px, py, t, station, isBack) {
    const key = station.key;
    const knee = solveIK(hx, hy, px, py - 3, 27, 29, 1); // knee bends forward (+1)
    ctx.save();
    ctx.strokeStyle = key === 'oscilloscope' ? '#3cff7e'
      : key === 'blueprint' ? '#eef7ff'
        : isBack ? rgba(t.leg, 0.72) : t.leg;
    ctx.lineWidth = key === 'blueprint' || key === 'oscilloscope' ? 2.2 : 4.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(knee.x, knee.y);
    ctx.lineTo(px, py - 2);
    ctx.stroke();

    // Cute 3-toed claw gripping pedal
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(px - 4, py - 1); ctx.lineTo(px + 6, py - 2);
    ctx.moveTo(px, py - 2); ctx.lineTo(px + 7, py + 1);
    ctx.stroke();
    ctx.restore();
  }

  function drawTail(ctx, baseX, baseY, state, station, t, time, spread, bounce, pitch) {
    const key = station.key;
    const count = key === 'song' ? 6 : key === 'papercut' ? 7 : 9;
    const baseLen = key === 'song' ? 148 : 132;

    ctx.save();
    ctx.translate(baseX, baseY);

    // Overall tail elevation angle reacts to bike pitch, crouch, airborne flare & spring rebound!
    const centerAngle = Math.PI + 0.12 - pitch * 0.65 + bounce * 0.95;

    for (let i = 0; i < count; i++) {
      const u = count === 1 ? 0 : (i / (count - 1)) * 2 - 1; // -1..+1
      const fanSpan = 0.42 * spread;
      const flutter = Math.sin(time * 9.5 + i * 0.9) * (0.045 + 0.03 * Math.abs(u));
      const ang = centerAngle + u * fanSpan + flutter;
      const len = baseLen * (0.76 + (1 - Math.abs(u)) * 0.34);
      const col = t.feathers[i % t.feathers.length];

      // End point with gentle curved droop/lag behind motion
      const droop = Math.sin(time * 7 + i * 1.1) * 12 + bounce * 38;
      const tipX = Math.cos(ang) * len;
      const tipY = Math.sin(ang) * len + droop * (0.5 + 0.5 * (1 - Math.abs(u)));
      const ctrlX = Math.cos(ang) * len * 0.55;
      const ctrlY = Math.sin(ang) * len * 0.55 - 12 * Math.sin(u * 1.5) + droop * 0.35;

      if (key === 'song') {
        // ICONIC Song Dynasty Flying-White (飞白) dry brush tail strokes!
        ctx.save();
        ctx.strokeStyle = i === 0 || i === count - 1 ? '#1b1d1c' : rgba('#222524', 0.85 - Math.abs(u) * 0.25);
        ctx.lineCap = 'round';
        // Thick ink start tapering to broken dry-brush strands!
        ctx.lineWidth = 7.5 - Math.abs(u) * 2.5;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ctrlX * 0.6, ctrlY * 0.6, lerp(0, tipX, 0.55), lerp(0, tipY, 0.55));
        ctx.stroke();

        // Broken flying-white split filaments at tip
        for (let f = -1; f <= 1; f++) {
          ctx.lineWidth = f === 0 ? 2.4 : 1.1;
          ctx.strokeStyle = rgba('#1b1d1c', f === 0 ? 0.72 : 0.42);
          ctx.beginPath();
          ctx.moveTo(ctrlX * 0.82, ctrlY * 0.82 + f * 3);
          ctx.quadraticCurveTo(ctrlX * 1.15, ctrlY * 1.15 + f * 6, tipX + f * 5, tipY + f * 7);
          ctx.stroke();
        }
        // Subtle vermilion or dark ink dot eye!
        ctx.fillStyle = i % 3 === 1 ? '#9c2d23' : '#1b1d1c';
        ctx.beginPath(); ctx.arc(tipX, tipY, 4.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ebe4d2';
        ctx.beginPath(); ctx.arc(tipX + 1, tipY - 1, 1.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        continue;
      }

      if (key === 'oscilloscope') {
        // ICONIC Lissajous glowing green harmonic tail beams with multi-layer phosphor afterglow!
        ctx.save();
        for (let trail = 3; trail >= 0; trail--) {
          const lag = trail * 0.14;
          const a = trail === 0 ? 1.0 : 0.42 - trail * 0.1;
          ctx.strokeStyle = trail === 0 ? '#d8ffe3' : rgba('#3cff7e', a);
          ctx.lineWidth = trail === 0 ? 2.6 : 1.8 - trail * 0.25;
          ctx.shadowColor = '#3cff7e';
          ctx.shadowBlur = trail === 0 ? 18 : 8;
          ctx.beginPath();
          for (let s = 0; s <= 28; s++) {
            const p = s / 28;
            const bx = lerp(0, tipX, p);
            const by = lerp(0, tipY, p) + Math.sin(p * Math.PI * (3 + (i % 3)) + (time - lag) * 10 + i) * 9 * p;
            if (s === 0) ctx.moveTo(bx, by); else ctx.lineTo(bx, by);
          }
          ctx.stroke();
        }
        // Bright Lissajous figure-8 ocellus at tip with persistent echo!
        ctx.translate(tipX, tipY);
        ctx.rotate(ang);
        for (let trail = 2; trail >= 0; trail--) {
          const lag = trail * 0.12;
          ctx.strokeStyle = trail === 0 ? '#e8fff0' : rgba('#3cff7e', 0.45 - trail * 0.14);
          ctx.lineWidth = trail === 0 ? 2.0 : 1.2;
          ctx.beginPath();
          for (let s = 0; s <= 24; s++) {
            const a = (s / 24) * Math.PI * 2;
            const lx = Math.sin(a * 2 + (time - lag) * 6.5) * 13;
            const ly = Math.sin(a * 3 + (time - lag) * 5.2) * 8.5;
            if (s === 0) ctx.moveTo(lx, ly); else ctx.lineTo(lx, ly);
          }
          ctx.stroke();
        }
        ctx.restore();
        continue;
      }

      if (key === 'papercut') {
        // ICONIC Chinese Paper-cut: solid red feather with sawtooth edges & hollowed white flower eye!
        ctx.save();
        ctx.strokeStyle = '#cc1b24';
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY); ctx.stroke();

        // Sawtooth red barbs
        for (let s = 0.25; s < 0.9; s += 0.14) {
          const sx = (1 - s) * (1 - s) * 0 + 2 * (1 - s) * s * ctrlX + s * s * tipX;
          const sy = (1 - s) * (1 - s) * 0 + 2 * (1 - s) * s * ctrlY + s * s * tipY;
          const nx = Math.cos(ang + Math.PI / 2), ny = Math.sin(ang + Math.PI / 2);
          ctx.fillStyle = '#cc1b24';
          ctx.beginPath();
          ctx.moveTo(sx - Math.cos(ang) * 5, sy - Math.sin(ang) * 5);
          ctx.lineTo(sx + nx * 10, sy + ny * 10);
          ctx.lineTo(sx + Math.cos(ang) * 5, sy + Math.sin(ang) * 5);
          ctx.lineTo(sx - nx * 10, sy - ny * 10);
          ctx.closePath(); ctx.fill();
        }
        // Hollowed flower-eye medallion!
        ctx.translate(tipX, tipY);
        ctx.rotate(ang);
        ctx.fillStyle = '#cc1b24';
        ctx.beginPath(); ctx.ellipse(0, 0, 17.5, 12.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#f7c948'; ctx.lineWidth = 1.2; ctx.stroke();
        // Cutout white flower-eye petals
        ctx.fillStyle = '#fff8ee';
        for (let p = 0; p < 8; p++) {
          const pa = (p / 8) * Math.PI * 2;
          ctx.beginPath(); ctx.ellipse(Math.cos(pa) * 7.2, Math.sin(pa) * 5.2, 4.5, 2.0, pa, 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#c81d25';
        ctx.beginPath(); ctx.arc(0, 0, 4.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f7c948';
        ctx.beginPath(); ctx.arc(0, 0, 2.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        continue;
      }

      if (key === 'pointillism') {
        // Seurat dot-stippled tail!
        for (let s = 0; s <= 16; s++) {
          const p = s / 16;
          const sx = 2 * (1 - p) * p * ctrlX + p * p * tipX;
          const sy = 2 * (1 - p) * p * ctrlY + p * p * tipY;
          ctx.fillStyle = t.feathers[(i + s) % t.feathers.length];
          ctx.beginPath(); ctx.arc(sx, sy, 3.2 + (s % 2), 0, Math.PI * 2); ctx.fill();
        }
        ctx.fillStyle = '#ffcb2f';
        ctx.beginPath(); ctx.arc(tipX, tipY, 10, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#1e78a8';
        ctx.beginPath(); ctx.arc(tipX, tipY, 6, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath(); ctx.arc(tipX - 2, tipY - 2, 2.2, 0, Math.PI * 2); ctx.fill();
        continue;
      }

      if (key === 'blueprint') {
        ctx.strokeStyle = i % 2 === 0 ? '#eef7ff' : '#9fe2ff';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY); ctx.stroke();
        ctx.beginPath(); ctx.arc(tipX, tipY, 10, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(tipX, tipY, 5, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tipX - 13, tipY); ctx.lineTo(tipX + 13, tipY); ctx.stroke();
        continue;
      }

      if (key === 'lowpoly') {
        ctx.fillStyle = rgba(col, 0.52);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(ctrlX - 6, ctrlY + 12);
        ctx.lineTo(tipX, tipY);
        ctx.lineTo(ctrlX + 6, ctrlY - 12);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        continue;
      }

      if (key === 'dunhuang') {
        // Silky celestial ribbon + glowing mineral ocellus!
        ctx.strokeStyle = i % 2 === 0 ? '#f2cb63' : '#2a8f84';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(ctrlX * 0.7, ctrlY - 14, ctrlX * 1.1, ctrlY + 14, tipX, tipY);
        ctx.stroke();
      } else {
        // Lush tapered feather shaft
        ctx.strokeStyle = key === 'greek' ? '#17100c' : col;
        ctx.lineWidth = key === 'constructivist' ? 5.5 : 3.2;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
        ctx.stroke();

        // Subtle barbs along shaft
        if (key !== 'constructivist' && key !== 'greek') {
          ctx.strokeStyle = rgba(col, 0.65);
          ctx.lineWidth = 1.5;
          for (let s = 0.45; s < 0.88; s += 0.18) {
            const sx = 2 * (1 - s) * s * ctrlX + s * s * tipX;
            const sy = 2 * (1 - s) * s * ctrlY + s * s * tipY;
            const nx = Math.cos(ang + 1.3), ny = Math.sin(ang + 1.3);
            ctx.beginPath();
            ctx.moveTo(sx - nx * 8, sy - ny * 8);
            ctx.lineTo(sx, sy);
            ctx.lineTo(sx + nx * 8, sy + ny * 8);
            ctx.stroke();
          }
        }
      }

      // Ocellus ("peacock eye") at tip — distinct shapes per era!
      ctx.save();
      ctx.translate(tipX, tipY);
      ctx.rotate(ang);
      if (key === 'constructivist') {
        ctx.fillStyle = i % 2 === 0 ? '#d62828' : '#151515';
        ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(14, 0); ctx.lineTo(-12, 8); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ede5d2';
        ctx.beginPath(); ctx.arc(0, 0, 3.8, 0, Math.PI * 2); ctx.fill();
      } else if (key === 'greek') {
        ctx.fillStyle = '#17100c';
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 9.5, 0, 0, Math.PI * 2); ctx.fill();
        // Incised terracotta ring inside!
        ctx.strokeStyle = '#d9713b';
        ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.ellipse(0, 0, 9, 5.5, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(2, 0, 2.5, 0, Math.PI * 2); ctx.stroke();
      } else if (key === 'han') {
        ctx.strokeStyle = '#e5e0d3';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.ellipse(0, 0, 12, 8, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(2, 0, 3.5, 0, Math.PI * 2); ctx.stroke();
      } else if (key === 'ide') {
        // Modern syntax-highlighted code glyph feathers!
        ctx.fillStyle = rgba(col, 0.25);
        ctx.strokeStyle = col;
        ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.ellipse(0, 0, 14, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 10px "Noto Sans Mono CJK SC", monospace';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const glyphs = ['{ }', '=>', '()', '<>', '[]', ';;', '++'];
        ctx.fillText(glyphs[i % glyphs.length], 0, 0.5);
      } else {
        // Classic layered jewel ocellus!
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(0, 0, 13.5, 9.5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = key === 'starry' ? '#f5d049' : key === 'bluewhite' ? '#f4f8fb' : t.rim;
        ctx.beginPath(); ctx.ellipse(1.5, 0, 8.5, 6, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = key === 'shadow' ? '#ffe599' : t.eye;
        ctx.beginPath(); ctx.ellipse(2.5, 0, 4.5, 3.5, 0, 0, Math.PI * 2); ctx.fill();
        // Tiny catchlight sparkle
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath(); ctx.arc(4, -1.6, 1.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    ctx.restore();
  }

  function drawPeacockBody(ctx, hipX, hipY, sx, sy, hx, hy, gripX, gripY, t, station, time, state) {
    const key = station.key;
    ctx.save();

    const outlineOnly = key === 'blueprint' || key === 'oscilloscope';
    const bodyCol = outlineOnly ? 'transparent' : t.body;
    const strokeCol = key === 'blueprint' ? '#eef7ff' : key === 'oscilloscope' ? '#3cff7e'
      : key === 'greek' ? '#d9713b' : key === 'han' ? '#222426'
        : key === 'ukiyoe' ? '#141a20' : key === 'vaporwave' ? '#39f7ff' : rgba('#000000', 0.28);

    // 1. Graceful curved S-neck from shoulder -> head
    ctx.lineCap = 'round';
    if (!outlineOnly) {
      ctx.strokeStyle = t.neck;
      ctx.lineWidth = 13.5;
      ctx.beginPath();
      ctx.moveTo(sx - 2, sy + 2);
      ctx.bezierCurveTo(sx + 10, sy - 6, hx - 14, hy + 14, hx, hy);
      ctx.stroke();
    }
    if (outlineOnly || key === 'ukiyoe' || key === 'vaporwave' || key === 'ide') {
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = outlineOnly ? 2.4 : 2.2;
      ctx.beginPath();
      ctx.moveTo(sx - 2, sy + 2);
      ctx.bezierCurveTo(sx + 10, sy - 6, hx - 14, hy + 14, hx, hy);
      ctx.stroke();
    }

    // 2. Torso (sleek teardrop body leaning forward!)
    const midX = (hipX + sx) * 0.5;
    const midY = (hipY + sy) * 0.5;
    const bodyAng = Math.atan2(sy - hipY, sx - hipX);
    ctx.save();
    ctx.translate(midX, midY);
    ctx.rotate(bodyAng);

    if (key === 'song') {
      // Calligraphic bold ink brush torso!
      ctx.fillStyle = '#1d1f1e';
      ctx.beginPath();
      ctx.ellipse(0, 0, 27, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(235,228,210,0.35)';
      ctx.beginPath();
      ctx.ellipse(-4, 5, 16, 6, 0.2, 0, Math.PI * 2);
      ctx.fill();
    } else if (key === 'pointillism') {
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        const rx = Math.cos(a) * (10 + (i % 3) * 6);
        const ry = Math.sin(a) * (6 + (i % 2) * 5);
        ctx.fillStyle = t.feathers[i % t.feathers.length];
        ctx.beginPath(); ctx.arc(rx, ry, 4.2, 0, Math.PI * 2); ctx.fill();
      }
    } else if (key === 'lowpoly') {
      ctx.fillStyle = t.body;
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-26, -2); ctx.lineTo(-4, -16); ctx.lineTo(24, -4); ctx.lineTo(4, 15); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-4, -16); ctx.lineTo(4, 15); ctx.stroke();
    } else if (key === 'constructivist') {
      ctx.fillStyle = t.body;
      ctx.beginPath(); ctx.moveTo(-28, 4); ctx.lineTo(-6, -17); ctx.lineTo(27, -2); ctx.lineTo(10, 14); ctx.closePath(); ctx.fill();
    } else {
      ctx.fillStyle = bodyCol;
      ctx.strokeStyle = strokeCol;
      ctx.lineWidth = outlineOnly ? 2.2 : 2;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26, 15.5, 0, 0, Math.PI * 2);
      if (!outlineOnly) ctx.fill();
      ctx.stroke();

      // Secondary breast/wing highlight
      if (!outlineOnly) {
        ctx.fillStyle = key === 'papercut' ? '#fff5e6' : t.body2;
        ctx.beginPath();
        ctx.ellipse(-2, -1, 14, 7.5, -0.1, 0, Math.PI * 2);
        ctx.fill();
        if (key === 'bluewhite') {
          // Porcelain glaze highlight streak
          ctx.fillStyle = 'rgba(255,255,255,0.85)';
          ctx.beginPath(); ctx.ellipse(4, -7, 10, 3, -0.2, 0, Math.PI * 2); ctx.fill();
        }
        if (key === 'egypt') {
          // Golden Usekh collar stripes!
          ctx.strokeStyle = '#f2d079';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(14, -2, 10, 0.9, 2.3); ctx.stroke();
        }
      }
    }
    ctx.restore();

    // 3. Charming outstretched wing reaching toward the BMX handlebars!
    ctx.save();
    ctx.strokeStyle = key === 'oscilloscope' ? '#3cff7e' : key === 'blueprint' ? '#9fe2ff' : t.body2;
    ctx.lineWidth = key === 'blueprint' || key === 'oscilloscope' ? 2.2 : 7;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx - 4, sy + 2);
    ctx.quadraticCurveTo((sx + gripX) * 0.5 + 8, (sy + gripY) * 0.5 - 6, gripX, gripY - 2);
    ctx.stroke();
    ctx.restore();

    // 4. Head
    ctx.save();
    ctx.translate(hx, hy);
    ctx.fillStyle = outlineOnly ? 'transparent' : t.neck;
    ctx.strokeStyle = strokeCol;
    ctx.lineWidth = outlineOnly ? 2.2 : 1.6;
    ctx.beginPath(); ctx.arc(0, 0, 10.5, 0, Math.PI * 2);
    if (!outlineOnly) ctx.fill();
    ctx.stroke();

    // Iconic Beak
    ctx.fillStyle = t.beak;
    ctx.beginPath();
    ctx.moveTo(8, -3.5);
    ctx.lineTo(22, 1.5);
    ctx.lineTo(8, 5);
    ctx.closePath();
    ctx.fill();

    // Expressive Eye (blinks briefly or sparkles mid-flip!)
    ctx.fillStyle = key === 'greek' ? '#f3be7a' : key === 'song' ? '#ebe4d2' : '#ffffff';
    ctx.beginPath(); ctx.arc(3.5, -2.5, 3.6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = key === 'oscilloscope' ? '#041209' : key === 'egypt' ? '#120d08' : '#11161f';
    ctx.beginPath(); ctx.arc(4.4, -2.5, 1.8, 0, Math.PI * 2); ctx.fill();
    if (key === 'egypt') {
      // Classic kohl eye eyeliner flourish!
      ctx.strokeStyle = '#120d08';
      ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-1, -2.5); ctx.lineTo(-6, -2.2); ctx.stroke();
    }

    // Proud 3-plume Crown Crest (bobs dynamically with spring!)
    const crestBob = Math.sin(time * 12) * 0.08 + (state.tailBounce || 0) * 0.4;
    for (let c = -1; c <= 1; c++) {
      const ca = -Math.PI * 0.62 + c * 0.28 + crestBob;
      const cl = 17 + (c === 0 ? 4 : 0);
      const cx2 = Math.cos(ca) * cl;
      const cy2 = Math.sin(ca) * cl;
      ctx.strokeStyle = t.crest;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(-1, -8); ctx.lineTo(cx2, cy2); ctx.stroke();
      ctx.fillStyle = key === 'song' ? '#9c2d23' : t.beak;
      ctx.beginPath(); ctx.arc(cx2, cy2, 2.8, 0, Math.PI * 2); ctx.fill();
    }

    ctx.restore();
    ctx.restore();
  }

  function drawBlueprintCallouts(ctx, rearX, frontX, wheelY, wheelR, hipX, headY) {
    ctx.save();
    ctx.strokeStyle = rgba('#9fe2ff', 0.85);
    ctx.fillStyle = '#eef7ff';
    ctx.lineWidth = 1;
    ctx.font = '10px "Noto Sans Mono CJK SC", monospace';
    // Wheelbase dimension line below tires
    const y = 18;
    ctx.beginPath();
    ctx.moveTo(rearX, 4); ctx.lineTo(rearX, y + 6);
    ctx.moveTo(frontX, 4); ctx.lineTo(frontX, y + 6);
    ctx.moveTo(rearX, y); ctx.lineTo(frontX, y);
    ctx.stroke();
    // Dimension arrows
    ctx.beginPath();
    ctx.moveTo(rearX + 7, y - 3.5); ctx.lineTo(rearX, y); ctx.lineTo(rearX + 7, y + 3.5);
    ctx.moveTo(frontX - 7, y - 3.5); ctx.lineTo(frontX, y); ctx.lineTo(frontX - 7, y + 3.5);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText('L = 100.0mm ±0.1', (rearX + frontX) / 2, y - 5);
    // Wheel radius callout
    ctx.beginPath(); ctx.moveTo(frontX + wheelR + 4, wheelY); ctx.lineTo(frontX + wheelR + 24, wheelY - 20); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillText('Ø60 ±0.1', frontX + wheelR + 26, wheelY - 18);
    // Center of mass arc
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.arc(hipX, headY + 26, 26, -Math.PI * 0.8, 0.2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawPuppetRods(ctx, hipX, hipY, headX, headY, px, py, gx, gy) {
    ctx.save();
    ctx.strokeStyle = 'rgba(42,16,8,0.62)';
    ctx.lineWidth = 1.6;
    // Authentic shadow-puppet bamboo control rods reaching down/offscreen!
    [[hipX, hipY], [headX, headY], [px, py], [gx, gy]].forEach(([x, y]) => {
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 12, 95); ctx.stroke();
      // Tiny brass pin joint rivet!
      ctx.fillStyle = '#f7c959';
      ctx.beginPath(); ctx.arc(x, y, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#321409';
      ctx.lineWidth = 1;
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawAsciiOverlay(ctx, rearX, frontX, wheelY, wheelR, hipX, sx, hx, hy, spread, bounce, time) {
    ctx.save();
    ctx.font = 'bold 11px "Noto Sans Mono CJK SC", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const chars = ['@', '#', '%', '*', '+', '=', ':', '-'];
    // Plot shimmering ASCII glyphs over wheels & body!
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2 + time * 4;
      ctx.fillStyle = i % 2 === 0 ? '#39f076' : '#ffb443';
      ctx.fillText(chars[(i + Math.floor(time * 8)) % chars.length], rearX + Math.cos(a) * wheelR, wheelY + Math.sin(a) * wheelR);
      ctx.fillText(chars[(i + 2 + Math.floor(time * 8)) % chars.length], frontX + Math.cos(a) * wheelR, wheelY + Math.sin(a) * wheelR);
    }
    ctx.fillStyle = '#ffb443';
    ctx.fillText('>o)', hx + 12, hy - 14);
    ctx.fillStyle = '#39f076';
    ctx.fillText('PEACOCK.EXE', (hipX + sx) / 2, hy - 34);
    ctx.restore();
  }

  // Dedicated chunky NES-era 8-bit pixel rendering mode!
  function drawPixelMode(ctx, cx, groundY, state, station, time, t) {
    const px = 6; // crisp 6px pixel block size
    const jumpY = state.jumpY || 0;
    const scale = state.scale || 1;
    const wheelAngle = state.wheelAngle || 0;
    const flip = state.flipAngle || 0;

    ctx.save();
    ctx.translate(Math.round(cx / px) * px, Math.round((groundY - jumpY - 56 * scale) / px) * px);
    ctx.rotate(-Math.round(flip * 8) / 8); // chunky quantized rotation!
    ctx.scale(scale, scale);

    function box(x, y, w, h, c) {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(x) * px, Math.round(y) * px, Math.round(w) * px, Math.round(h) * px);
    }

    // Tail fan (flares out in midair!)
    const spread = state.tailSpread || 1;
    for (let i = 0; i < 6; i++) {
      const a = Math.PI + (i - 2.5) * 0.22 * spread + Math.sin(time * 10 + i) * 0.08;
      for (let d = 2; d <= 16; d += 2.2) {
        const tx = -4 + Math.cos(a) * d;
        const ty = -2 + Math.sin(a) * d + (state.tailBounce || 0) * 8;
        box(tx, ty, 2, 2, d > 13 ? '#f8d840' : t.feathers[i % t.feathers.length]);
      }
    }
    // Two chunky wheels
    const spin = Math.floor(wheelAngle * 2) % 2;
    [-8, 8].forEach(wx => {
      box(wx - 4, 2, 8, 2, '#141226');
      box(wx - 4, 8, 8, 2, '#141226');
      box(wx - 5, 3, 2, 6, '#141226');
      box(wx + 3, 3, 2, 6, '#141226');
      box(wx - 2, 4, 4, 4, '#f8d840');
      box(wx - 1 + spin, 5, 2, 2, '#141226');
    });
    // Bike frame
    box(-7, 1, 14, 2, '#f83800');
    box(-3, -2, 2, 6, '#f83800');
    box(4, -5, 2, 9, '#f83800');
    box(3, -7, 4, 2, '#f8d840');
    // Body + neck + head + beak + crest
    box(-6, -6, 10, 5, '#00a8e8');
    box(-3, -5, 5, 3, '#00d860');
    box(2, -12, 3, 7, '#0078f8');
    box(2, -15, 5, 4, '#00a8e8');
    box(7, -14, 3, 2, '#f8b800'); // beak
    box(4, -14, 1, 1, '#141226'); // eye
    box(1, -18, 2, 3, '#f8d840'); // crest
    // Animated legs
    const legOff = Math.floor(wheelAngle * 1.4) % 2;
    box(-2 + legOff * 2, -1, 2, 5, '#f87818');
    box(1 - legOff * 2, -1, 2, 5, '#f8b800');

    ctx.restore();
  }

  return { draw, getTheme };
})();
