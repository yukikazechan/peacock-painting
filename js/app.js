/* Master Timeline, Dual-World Clip-Plane Renderer & UI Controller for《孔雀穿画》 */
(function () {
  const STATIONS = window.STATIONS;
  const Audio = window.AudioEngine;
  const { clamp, easeInOutCubic, rgba } = window.Util;

  const TOTAL_STATIONS = STATIONS.length;
  const BEAT_DUR = Audio.BEAT_DUR;                 // 0.5s
  const BEATS_PER_STATION = Audio.BEATS_PER_STATION; // 8 beats
  const STATION_DUR = Audio.STATION_DUR;           // 4.0s
  const TOTAL_DUR = TOTAL_STATIONS * STATION_DUR;  // 96.0s

  // Canvas & resize
  const canvas = document.getElementById('stage');
  const ctx = canvas.getContext('2d');
  let W = 1280, H = 720, dpr = 1;

  function resize() {
    const rect = canvas.parentElement.getBoundingClientRect();
    W = Math.max(320, Math.round(rect.width));
    H = Math.max(240, Math.round(rect.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resize);
  resize();

  // Playback state
  let playing = false;
  let started = false;
  let loop = true;
  let speed = 1.0;
  let songTime = 0;        // seconds in [0, TOTAL_DUR)
  let lastNow = performance.now();
  let lastStationUi = -1;

  // Particle system for takeoff dust, frame-cross sparkles, and landing bursts!
  const particles = [];
  let lastCrossTriggered = -1;
  let lastLandTriggered = -1;

  function spawnBurst(x, y, color, count, spreadX, spreadY) {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 45 + Math.random() * 190;
      particles.push({
        x, y,
        vx: Math.cos(ang) * spd * spreadX,
        vy: -Math.abs(Math.sin(ang) * spd * spreadY) - 25,
        r: 2.5 + Math.random() * 5,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.45,
        color
      });
    }
  }

  function updateParticles(dt) {
    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vy += 260 * dt;
    }
  }

  function drawParticles() {
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const a = 1 - p.life / p.maxLife;
      ctx.fillStyle = rgba(p.color, a * 0.9);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r * a, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Kinematics helper — computes Peacock & BMX physics from exact musical beat!
  function computeMotion(globalBeat) {
    const wheelAngle = globalBeat * 3.1; // lively high-cadence spinning!
    let jumpY = 0;
    let flipAngle = 0;
    let shock = 0;
    let crouch = 0;
    let tailSpread = 1.0 + Math.sin(globalBeat * Math.PI) * 0.06;
    let tailBounce = Math.sin(globalBeat * Math.PI * 2) * 0.04;
    let bodyPitch = 0.14 + Math.sin(globalBeat * Math.PI * 2) * 0.03;
    let activeCrossing = null;

    // Nearest boundary k (station k begins at globalBeat = k * 8)
    const k = Math.round(globalBeat / BEATS_PER_STATION);
    const db = globalBeat - k * BEATS_PER_STATION;

    const validBoundary = (k >= 1 && k < TOTAL_STATIONS) || (loop && k === TOTAL_STATIONS);
    if (validBoundary) {
      // Frame visibly travels across the screen during db in [-2.3, +2.0]
      if (db >= -2.3 && db <= 2.0) {
        activeCrossing = {
          k,
          prevIdx: (k - 1 + TOTAL_STATIONS) % TOTAL_STATIONS,
          nextIdx: k % TOTAL_STATIONS,
          db
        };
      }

      // 1. Anticipation crouch (db in [-1.8, -1.0])
      if (db >= -1.8 && db < -1.0) {
        const p = (db + 1.8) / 0.8;
        crouch = Math.sin(p * Math.PI) * 0.95;
        shock = crouch * 0.45;
        bodyPitch = 0.12 + crouch * 0.25;
        tailSpread = 1.0 - crouch * 0.18;
      }
      // 2. Soaring Launch + Full 360° Backflip through the frame! (db in [-1.0, +0.8])
      else if (db >= -1.0 && db <= 0.8) {
        const u = (db + 1.0) / 1.8;
        const maxH = Math.min(H * 0.26, 168);
        jumpY = Math.sin(u * Math.PI) * maxH;
        flipAngle = easeInOutCubic(u) * Math.PI * 2;
        tailSpread = 1.0 + Math.sin(u * Math.PI) * 0.72;
        bodyPitch = 0.06;
        tailBounce = -Math.sin(u * Math.PI) * 0.12;
      }
      // 3. Landing shock compression & secondary damped spring rebound of tail feathers!
      else if (db > 0.8 && db <= 3.0) {
        const lt = db - 0.8;
        shock = Math.exp(-lt * 4.4) * Math.cos(lt * 7.2) * 0.96;
        tailBounce = Math.exp(-lt * 2.8) * Math.sin(lt * 9.8) * 0.56;
        tailSpread = 1.0 + Math.exp(-lt * 2.4) * 0.34;
        bodyPitch = 0.14 + Math.exp(-lt * 4.0) * 0.18;
      }
    }

    // Small opening settle for station 0
    if (globalBeat >= 0 && globalBeat < 0.8) {
      tailBounce += Math.exp(-globalBeat * 4) * Math.sin(globalBeat * 8) * 0.15;
    }

    return {
      wheelAngle, jumpY, flipAngle, shock, crouch, tailSpread, tailBounce, bodyPitch,
      activeCrossing
    };
  }

  function renderFrame() {
    const globalBeat = songTime / BEAT_DUR;
    const beatFrac = globalBeat - Math.floor(globalBeat);
    const beatPulse = Math.pow(1 - beatFrac, 3.2); // crisp musical pulse on every quarter beat!

    const stationIdx = Math.floor(songTime / STATION_DUR) % TOTAL_STATIONS;
    const groundY = Math.round(H * 0.79);
    const isNarrow = W < 640;
    const peacockX = Math.round(W * (isNarrow ? 0.54 : 0.44));
    const scale = isNarrow
      ? clamp(W / 540, 0.62, 0.78)
      : clamp(Math.min(W / 1080, H / 640), 0.78, 1.32);
    const scrollX = songTime * 270; // crisp kinetic riding speed!

    const motion = computeMotion(globalBeat);
    motion.scale = scale;

    // Trigger particle bursts on exact cross/land beats while playing
    if (playing && motion.activeCrossing) {
      const { k, nextIdx, db } = motion.activeCrossing;
      const nextSt = STATIONS[nextIdx];
      if (db >= 0 && db < 0.18 && lastCrossTriggered !== k) {
        lastCrossTriggered = k;
        spawnBurst(peacockX, groundY - motion.jumpY - 62 * scale, nextSt.accent, 22, 1.2, 1.2);
      }
      if (db >= 0.8 && db < 0.98 && lastLandTriggered !== k) {
        lastLandTriggered = k;
        spawnBurst(peacockX, groundY - 4, nextSt.accent, 14, 1.5, 0.55);
      }
    }

    ctx.clearRect(0, 0, W, H);

    // Subtle celebratory micro-camera shake on landing impact
    const shakeAmp = Math.max(0, motion.shock) * 3.5;
    const sx = shakeAmp > 0.2 ? Math.sin(songTime * 55) * shakeAmp : 0;
    const sy = shakeAmp > 0.2 ? Math.cos(songTime * 48) * shakeAmp : 0;

    ctx.save();
    ctx.translate(sx, sy);

    if (motion.activeCrossing) {
      const { prevIdx, nextIdx, db } = motion.activeCrossing;
      const prevSt = STATIONS[prevIdx];
      const nextSt = STATIONS[nextIdx];
      const fx = peacockX - db * (W * 0.36);

      // 1. Left world clipped to [0, fx] -> PREVIOUS art style!
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, clamp(fx, 0, W), H);
      ctx.clip();
      window.Scenes.draw(ctx, W, H, groundY, prevSt, scrollX, songTime, beatPulse);
      ctx.restore();

      // 2. Right world clipped to [fx, W] -> NEXT art style!
      ctx.save();
      ctx.beginPath();
      ctx.rect(clamp(fx, 0, W), 0, Math.max(0, W - fx), H);
      ctx.clip();
      window.Scenes.draw(ctx, W, H, groundY, nextSt, scrollX, songTime, beatPulse);
      ctx.restore();

      // 3. Standing Frame BACK pillar & portal glow seam (behind peacock!)
      window.Frames.drawBack(ctx, fx, groundY, H, prevSt, nextSt, songTime, beatPulse);

      // 4. Peacock LEFT of seam -> rendered in PREVIOUS art style!
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, clamp(fx, 0, W), H);
      ctx.clip();
      window.Peacock.draw(ctx, peacockX, groundY, motion, prevSt, songTime);
      ctx.restore();

      // 5. Peacock RIGHT of seam -> rendered in NEXT art style!
      ctx.save();
      ctx.beginPath();
      ctx.rect(clamp(fx, 0, W), 0, Math.max(0, W - fx), H);
      ctx.clip();
      window.Peacock.draw(ctx, peacockX, groundY, motion, nextSt, songTime);
      ctx.restore();

      // 6. Standing Frame FRONT pillar & ornate lintel (IN FRONT of peacock -> true 3D pass-through!)
      window.Frames.drawFront(ctx, fx, groundY, H, prevSt, nextSt, songTime, beatPulse);
    } else {
      const curSt = STATIONS[stationIdx];
      window.Scenes.draw(ctx, W, H, groundY, curSt, scrollX, songTime, beatPulse);
      window.Peacock.draw(ctx, peacockX, groundY, motion, curSt, songTime);
    }

    drawParticles();
    ctx.restore();

    // Update UI indicators
    updateUI(stationIdx, globalBeat);
  }

  // ---- UI Elements ----
  const startOverlay = document.getElementById('start-overlay');
  const startBtn = document.getElementById('start-btn');
  const playBtn = document.getElementById('play-btn');
  const prevBtn = document.getElementById('prev-btn');
  const nextBtn = document.getElementById('next-btn');
  const scrub = document.getElementById('scrub');
  const timeLabel = document.getElementById('time-label');
  const badgeNum = document.getElementById('badge-num');
  const badgeName = document.getElementById('badge-name');
  const badgeEra = document.getElementById('badge-era');
  const badgeDesc = document.getElementById('badge-desc');
  const muteBtn = document.getElementById('mute-btn');
  const volSlider = document.getElementById('vol-slider');
  const speedBtn = document.getElementById('speed-btn');
  const loopBtn = document.getElementById('loop-btn');
  const dirToggle = document.getElementById('dir-toggle');
  const dirDrawer = document.getElementById('dir-drawer');
  const dirClose = document.getElementById('dir-close');
  const dirGrid = document.getElementById('dir-grid');
  const beatDot = document.getElementById('beat-dot');
  const barTicks = document.getElementById('station-ticks');

  // Build 24-station directory cards & scrub ticks
  const dirCards = [];
  STATIONS.forEach((st, idx) => {
    const btn = document.createElement('button');
    btn.className = 'dir-card';
    btn.dataset.index = idx;
    btn.innerHTML = `
      <span class="dir-swatch" style="background:linear-gradient(135deg, ${st.bg}, ${st.accent})"></span>
      <span class="dir-info">
        <span class="dir-title">${st.num} · ${st.name}</span>
        <span class="dir-sub">${st.era}</span>
      </span>
    `;
    btn.addEventListener('click', () => {
      jumpToStation(idx);
      dirDrawer.classList.remove('open');
    });
    dirGrid.appendChild(btn);
    dirCards.push(btn);

    const tick = document.createElement('span');
    tick.className = 'tick';
    tick.style.left = `${(idx / TOTAL_STATIONS) * 100}%`;
    barTicks.appendChild(tick);
  });

  function formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  }

  function updateUI(stationIdx, globalBeat) {
    const st = STATIONS[stationIdx];
    scrub.value = String((songTime / TOTAL_DUR) * 1000);
    timeLabel.textContent = `${formatTime(songTime)} / ${formatTime(TOTAL_DUR)}`;

    if (lastStationUi !== stationIdx) {
      lastStationUi = stationIdx;
      badgeNum.textContent = `${st.num} / 24`;
      badgeName.textContent = st.name;
      badgeEra.textContent = `${st.tag} · ${st.era}`;
      badgeDesc.textContent = st.desc;
      dirCards.forEach((c, i) => c.classList.toggle('active', i === stationIdx));
    }

    const pulse = Math.pow(1 - (globalBeat - Math.floor(globalBeat)), 3);
    beatDot.style.transform = `scale(${0.85 + pulse * 0.45})`;
    beatDot.style.opacity = `${0.45 + pulse * 0.55}`;
  }

  function setPlaying(val) {
    playing = val;
    playBtn.textContent = playing ? '⏸' : '▶';
    playBtn.title = playing ? '暂停 (Space)' : '播放 (Space)';
    if (playing) {
      Audio.unlock();
      Audio.resetSchedule(songTime);
    }
  }

  function jumpToTime(t, autoPlay = false) {
    songTime = clamp(t, 0, TOTAL_DUR - 0.001);
    lastCrossTriggered = -1;
    lastLandTriggered = -1;
    particles.length = 0;
    Audio.resetSchedule(songTime);
    if (autoPlay) setPlaying(true);
    renderFrame();
  }

  function jumpToStation(idx) {
    // Land cleanly slightly after frame entry (offset 1.0s) so viewer enjoys full station immediately!
    const safeIdx = clamp(idx, 0, TOTAL_STATIONS - 1);
    jumpToTime(safeIdx * STATION_DUR + (safeIdx === 0 ? 0.45 : 1.0));
  }

  // Event bindings
  startBtn.addEventListener('click', () => {
    started = true;
    startOverlay.classList.add('hidden');
    Audio.unlock();
    setPlaying(true);
  });

  playBtn.addEventListener('click', () => {
    if (!started) {
      started = true;
      startOverlay.classList.add('hidden');
    }
    setPlaying(!playing);
  });

  prevBtn.addEventListener('click', () => {
    const cur = Math.floor(songTime / STATION_DUR);
    jumpToStation((cur - 1 + TOTAL_STATIONS) % TOTAL_STATIONS);
  });

  nextBtn.addEventListener('click', () => {
    const cur = Math.floor(songTime / STATION_DUR);
    jumpToStation((cur + 1) % TOTAL_STATIONS);
  });

  scrub.addEventListener('input', () => {
    const t = (parseFloat(scrub.value) / 1000) * TOTAL_DUR;
    jumpToTime(t);
  });

  let muted = false;
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    Audio.setMuted(muted);
    muteBtn.textContent = muted ? '🔇' : '🔊';
  });

  volSlider.addEventListener('input', () => {
    const v = parseFloat(volSlider.value);
    Audio.setVolume(v);
    if (v > 0 && muted) {
      muted = false;
      Audio.setMuted(false);
      muteBtn.textContent = '🔊';
    }
  });

  const speeds = [0.75, 1.0, 1.25, 1.5];
  let speedIdx = 1;
  speedBtn.addEventListener('click', () => {
    speedIdx = (speedIdx + 1) % speeds.length;
    speed = speeds[speedIdx];
    speedBtn.textContent = `${speed}×`;
  });

  loopBtn.addEventListener('click', () => {
    loop = !loop;
    loopBtn.classList.toggle('active', loop);
  });

  dirToggle.addEventListener('click', () => dirDrawer.classList.toggle('open'));
  dirClose.addEventListener('click', () => dirDrawer.classList.remove('open'));

  window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      if (!started) startBtn.click(); else setPlaying(!playing);
    } else if (e.code === 'ArrowRight') {
      nextBtn.click();
    } else if (e.code === 'ArrowLeft') {
      prevBtn.click();
    } else if (e.key === 'm' || e.key === 'M') {
      muteBtn.click();
    } else if (e.key === 'Escape') {
      dirDrawer.classList.remove('open');
    }
  });

  // Main animation loop
  function frame(now) {
    const rawDt = Math.min(0.05, Math.max(0, (now - lastNow) / 1000));
    lastNow = now;

    if (playing) {
      songTime += rawDt * speed;
      if (songTime >= TOTAL_DUR) {
        if (loop) {
          songTime = songTime % TOTAL_DUR;
          lastCrossTriggered = -1;
          lastLandTriggered = -1;
          Audio.resetSchedule(songTime);
        } else {
          songTime = TOTAL_DUR - 0.001;
          setPlaying(false);
        }
      }
      Audio.tick(songTime, playing);
    }

    updateParticles(rawDt);
    renderFrame();
    requestAnimationFrame(frame);
  }

  // Expose handy debug & verification API
  window.__PEACOCK__ = {
    stations: STATIONS,
    totalDuration: TOTAL_DUR,
    getState: () => ({
      playing, started, songTime, speed, loop,
      stationIndex: Math.floor(songTime / STATION_DUR) % TOTAL_STATIONS,
      width: W, height: H,
      audio: Audio.getStats()
    }),
    dismissOverlay: () => {
      started = true;
      startOverlay.classList.add('hidden');
    },
    seek: (t) => jumpToTime(t, false),
    seekStation: (idx) => jumpToStation(idx),
    seekCrossing: (boundaryIdx, deltaBeats = 0) => {
      started = true;
      startOverlay.classList.add('hidden');
      const t = (boundaryIdx * BEATS_PER_STATION + deltaBeats) * BEAT_DUR;
      jumpToTime(t, false);
    },
    play: () => {
      started = true;
      startOverlay.classList.add('hidden');
      setPlaying(true);
    },
    pause: () => setPlaying(false)
  };

  // Show lush initial frame behind start overlay (Song/Sahara opening!)
  songTime = 1.25;
  renderFrame();
  requestAnimationFrame(frame);
})();
