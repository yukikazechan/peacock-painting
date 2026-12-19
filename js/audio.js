/* Web Audio API Original Composer & Multi-Era Synthesizer for《孔雀穿画》 */
window.AudioEngine = (function () {
  const BPM = 120;
  const BEAT_DUR = 60 / BPM;        // 0.5s per beat
  const BEATS_PER_STATION = 8;      // 2 bars per station = 4.0s
  const STATION_DUR = BEAT_DUR * BEATS_PER_STATION;

  let ctx = null;
  let master = null;
  let comp = null;
  let reverb = null;
  let reverbSend = null;
  let noiseBuf = null;

  let muted = false;
  let volume = 0.72;
  let lastStepScheduled = -1;
  let notesTriggered = 0;
  let sfxTriggered = 0;
  let lastPreset = '';

  // MIDI note number -> Hz
  function midi(n) {
    return 440 * Math.pow(2, (n - 69) / 12);
  }

  // Catchy original 32-beat (4 stations x 8 beats = 64 eighth-notes) melody in D major
  // Each station = 16 eighth-note slots; null = sustain/rest, positive int = MIDI note
  // Phrase A (Station mod 4 == 0): leaping joyful motif!
  // Phrase A' (Station mod 4 == 1): bright soaring answer
  // Phrase B (Station mod 4 == 2): adventurous climbing bridge
  // Phrase C (Station mod 4 == 3): playful turnaround resolving to D downbeat!
  const MELODY_64 = [
    // Station mod 4 == 0 (D -> Bm)
    74, null, 78, 76,  74, 71, 74, null,   69, null, 71, 74,  76, null, 74, null,
    // Station mod 4 == 1 (G -> A7)
    74, 78, 81, 78,    76, 74, 71, null,   67, 71, 69, 66,    69, null, 73, null,
    // Station mod 4 == 2 (Bm -> G -> D -> A)
    71, 74, 76, 78,    79, null, 78, 76,   69, 71, 74, 76,    78, null, 81, null,
    // Station mod 4 == 3 (Em -> A7 -> D -> A7 turnaround)
    79, 78, 76, 74,    71, 69, 67, null,   69, 74, 78, 76,    74, null, 73, 76
  ];

  // Pentatonic-safe mapped variant (no 4th/7th tension for Han / Song / Guqin / Dunhuang / Shadow / Folk / Bluewhite)
  function mapPentatonic(n) {
    const map = { 67: 66, 79: 81, 73: 74, 61: 62 };
    return map[n] || n;
  }

  // Minor/Expressionist variant for Munch's Scream
  function mapMinor(n) {
    const map = { 78: 77, 66: 65, 73: 72, 61: 60, 71: 70 };
    return map[n] || n;
  }

  // Harmony roots & chord tones per half-station (every 4 beats = 1 bar)
  const CHORDS = [
    { root: 50, tones: [62, 66, 69, 73] }, // Dmaj7
    { root: 47, tones: [59, 62, 66, 69] }, // Bm7
    { root: 43, tones: [55, 59, 62, 66] }, // Gmaj7
    { root: 45, tones: [57, 61, 64, 67] }, // A7
    { root: 47, tones: [59, 62, 66, 71] }, // Bm
    { root: 43, tones: [55, 59, 62, 67] }, // G
    { root: 50, tones: [62, 66, 69, 74] }, // D
    { root: 45, tones: [57, 61, 64, 67] }  // A7
  ];

  function createNoiseBuffer(c) {
    const len = c.sampleRate * 1.2;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buf;
  }

  function createImpulseResponse(c) {
    const dur = 1.6;
    const len = Math.floor(c.sampleRate * dur);
    const buf = c.createBuffer(2, len, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.8);
        d[i] = (Math.random() * 2 - 1) * env * 0.4;
      }
    }
    return buf;
  }

  function ensureContext() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
      comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 5;
      comp.attack.value = 0.008;
      comp.release.value = 0.16;

      master = ctx.createGain();
      master.gain.value = muted ? 0 : volume;

      reverb = ctx.createConvolver();
      reverb.buffer = createImpulseResponse(ctx);
      reverbSend = ctx.createGain();
      reverbSend.gain.value = 0.24;

      reverbSend.connect(reverb);
      reverb.connect(comp);
      comp.connect(master);
      master.connect(ctx.destination);

      noiseBuf = createNoiseBuffer(ctx);
    } catch (e) {
      ctx = null;
    }
    return ctx;
  }

  function unlock() {
    const c = ensureContext();
    if (!c) return false;
    if (c.state === 'suspended') {
      c.resume().catch(() => {});
    }
    return true;
  }

  function setMuted(m) {
    muted = !!m;
    if (master && ctx) {
      master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.03);
    }
  }

  function setVolume(v) {
    volume = Math.max(0, Math.min(1, v));
    if (master && ctx && !muted) {
      master.gain.setTargetAtTime(volume, ctx.currentTime, 0.03);
    }
  }

  function connectOut(node, wet) {
    node.connect(comp);
    if (wet && reverbSend) {
      const g = ctx.createGain();
      g.gain.value = wet;
      node.connect(g);
      g.connect(reverbSend);
    }
  }

  // Reusable voice builders
  function tone(time, freq, dur, opts) {
    if (!ctx) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = opts.type || 'triangle';
    o.frequency.setValueAtTime(freq, time);
    if (opts.detune) o.detune.setValueAtTime(opts.detune, time);
    if (opts.slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, opts.slideTo), time + dur);
    if (opts.vibrato) {
      const lfo = ctx.createOscillator();
      const lg = ctx.createGain();
      lfo.frequency.value = opts.vibRate || 5.5;
      lg.gain.value = opts.vibrato;
      lfo.connect(lg);
      lg.connect(o.frequency);
      lfo.start(time);
      lfo.stop(time + dur + 0.08);
    }

    let tail = o;
    if (opts.filterFreq) {
      const f = ctx.createBiquadFilter();
      f.type = opts.filterType || 'lowpass';
      f.frequency.setValueAtTime(opts.filterFreq, time);
      if (opts.filterEnd) f.frequency.exponentialRampToValueAtTime(Math.max(40, opts.filterEnd), time + dur);
      f.Q.value = opts.q || 1.2;
      o.connect(f);
      tail = f;
    }

    const atk = opts.atk || 0.008;
    const gain = opts.gain || 0.16;
    g.gain.setValueAtTime(0.0001, time);
    g.gain.linearRampToValueAtTime(gain, time + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, time + Math.max(atk + 0.02, dur));

    tail.connect(g);
    connectOut(g, opts.wet || 0.15);
    o.start(time);
    o.stop(time + dur + 0.05);
    notesTriggered++;
  }

  function noiseHit(time, dur, freq, type, gain, q) {
    if (!ctx || !noiseBuf) return;
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = type || 'bandpass';
    f.frequency.setValueAtTime(freq, time);
    f.Q.value = q || 1.5;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + dur);
    s.connect(f);
    f.connect(g);
    connectOut(g, 0.06);
    s.start(time);
    s.stop(time + dur + 0.03);
    notesTriggered++;
  }

  function kick(time, gain = 0.28, startFreq = 135, dur = 0.17) {
    tone(time, startFreq, dur, { type: 'sine', slideTo: 42, atk: 0.003, gain, wet: 0.02 });
  }

  function playLead(preset, time, freq, dur) {
    switch (preset) {
      case 'tribal': // Bone flute + breath
        tone(time, freq, dur * 1.15, { type: 'triangle', filterFreq: 1800, gain: 0.18, atk: 0.025, vibrato: 6, wet: 0.35 });
        noiseHit(time, 0.06, freq * 2.2, 'bandpass', 0.035, 3);
        break;
      case 'harp': // Egyptian harp
        tone(time, freq, dur * 1.8, { type: 'triangle', filterFreq: 3000, filterEnd: 900, gain: 0.2, atk: 0.005, wet: 0.42 });
        tone(time, freq * 2, dur * 0.9, { type: 'sine', gain: 0.05, atk: 0.004, wet: 0.4 });
        break;
      case 'lyre': // Greek lyre
        tone(time, freq, dur * 1.3, { type: 'sawtooth', filterFreq: 2100, filterEnd: 700, gain: 0.095, atk: 0.004, wet: 0.25 });
        tone(time, freq, dur * 1.5, { type: 'triangle', gain: 0.14, atk: 0.004, wet: 0.3 });
        break;
      case 'chime': // Han bianzhong bronze bells
        tone(time, freq, dur * 2.2, { type: 'sine', gain: 0.18, atk: 0.003, wet: 0.48 });
        tone(time, freq * 2.41, dur * 1.2, { type: 'sine', gain: 0.075, atk: 0.003, wet: 0.5 });
        tone(time, freq * 1.5, dur * 0.8, { type: 'triangle', gain: 0.04, atk: 0.003, wet: 0.35 });
        break;
      case 'dunhuang': // Bright bamboo dizi / silk
        tone(time, freq, dur * 1.25, { type: 'sine', gain: 0.19, atk: 0.022, vibrato: 10, vibRate: 6.2, wet: 0.45 });
        tone(time, freq * 2, dur * 0.7, { type: 'triangle', gain: 0.06, atk: 0.02, wet: 0.35 });
        break;
      case 'guqin': // Flowing guqin / ink resonance
        tone(time, freq, dur * 2.6, { type: 'triangle', filterFreq: 1600, filterEnd: 550, gain: 0.21, atk: 0.012, vibrato: 4, vibRate: 3.8, wet: 0.62 });
        break;
      case 'lute': // Medieval lute
        tone(time, freq, dur * 1.35, { type: 'sawtooth', filterFreq: 2400, filterEnd: 600, gain: 0.09, atk: 0.004, wet: 0.3 });
        break;
      case 'oud': // Persian oud pluck
        tone(time, freq, dur * 1.4, { type: 'sawtooth', filterFreq: 2800, filterEnd: 500, gain: 0.095, atk: 0.003, detune: -4, wet: 0.32 });
        tone(time, freq, dur * 1.2, { type: 'triangle', gain: 0.13, atk: 0.003, detune: 4, wet: 0.32 });
        break;
      case 'harpsichord': // Renaissance/Baroque harpsichord
        tone(time, freq, dur * 0.95, { type: 'sawtooth', filterFreq: 3800, filterEnd: 1200, gain: 0.085, atk: 0.002, wet: 0.25 });
        tone(time, freq * 2, dur * 0.7, { type: 'square', filterFreq: 3400, gain: 0.028, atk: 0.002, wet: 0.2 });
        break;
      case 'porcelain': // Sparkling porcelain chime
        tone(time, freq * 2, dur * 1.6, { type: 'sine', gain: 0.11, atk: 0.002, wet: 0.55 });
        tone(time, freq, dur * 1.8, { type: 'sine', gain: 0.15, atk: 0.002, wet: 0.55 });
        break;
      case 'shadow': // Crisp folk plucked suona/pipa-lite
        tone(time, freq, dur * 0.95, { type: 'square', filterFreq: 2200, filterEnd: 900, gain: 0.055, atk: 0.005, wet: 0.22 });
        tone(time, freq, dur * 1.1, { type: 'triangle', gain: 0.14, atk: 0.005, wet: 0.2 });
        break;
      case 'shamisen': // Snappy shamisen pluck
        tone(time, freq, dur * 0.72, { type: 'sawtooth', filterFreq: 3400, filterEnd: 700, gain: 0.11, atk: 0.002, wet: 0.18 });
        noiseHit(time, 0.035, 3200, 'highpass', 0.055, 1.2);
        break;
      case 'folk': // Bright joyful paper-cut bell + pluck
        tone(time, freq, dur * 1.1, { type: 'triangle', gain: 0.18, atk: 0.004, wet: 0.25 });
        tone(time, freq * 2, dur * 0.55, { type: 'sine', gain: 0.075, atk: 0.003, wet: 0.3 });
        break;
      case 'pizzicato': // Crisp string pizzicato
        tone(time, freq, dur * 0.65, { type: 'triangle', filterFreq: 2600, filterEnd: 500, gain: 0.21, atk: 0.003, wet: 0.28 });
        break;
      case 'piano': // Warm Starry Night piano
        tone(time, freq, dur * 1.9, { type: 'triangle', filterFreq: 2600, filterEnd: 850, gain: 0.19, atk: 0.006, wet: 0.45 });
        tone(time, freq * 2, dur * 0.9, { type: 'sine', gain: 0.055, atk: 0.005, wet: 0.38 });
        break;
      case 'expressionist': // Dramatic detuned bowed/reed
        tone(time, freq, dur * 1.35, { type: 'sawtooth', filterFreq: 1700, filterEnd: 650, gain: 0.095, atk: 0.035, vibrato: 16, vibRate: 7.0, wet: 0.42 });
        break;
      case 'march': // Constructivist punchy brass/octave
        tone(time, freq, dur * 0.78, { type: 'sawtooth', filterFreq: 2100, filterEnd: 950, gain: 0.09, atk: 0.008, wet: 0.14 });
        tone(time, freq * 0.5, dur * 0.78, { type: 'square', filterFreq: 1200, gain: 0.045, atk: 0.008, wet: 0.12 });
        break;
      case 'blueprint': // Precise marimba / drafting click
        tone(time, freq, dur * 0.65, { type: 'sine', gain: 0.19, atk: 0.003, wet: 0.22 });
        tone(time, freq * 3, dur * 0.16, { type: 'sine', gain: 0.045, atk: 0.002, wet: 0.1 });
        break;
      case 'osc': // Pure oscilloscope Lissajous sine beam!
        tone(time, freq, dur * 1.35, { type: 'sine', gain: 0.2, atk: 0.008, vibrato: 8, vibRate: 8, wet: 0.3 });
        break;
      case 'terminal': // Retro ASCII modem / terminal blip
        tone(time, freq, dur * 0.52, { type: 'square', filterFreq: 1900, gain: 0.055, atk: 0.002, wet: 0.1 });
        break;
      case 'chiptune': // Authentic 8-bit square lead
        tone(time, freq, dur * 0.85, { type: 'square', filterFreq: 4200, gain: 0.078, atk: 0.002, wet: 0.04 });
        break;
      case 'vaporwave': // Dreamy detuned chorus synth
        tone(time, freq, dur * 1.9, { type: 'sawtooth', filterFreq: 1650, filterEnd: 520, gain: 0.075, atk: 0.03, detune: -9, wet: 0.68 });
        tone(time, freq, dur * 1.9, { type: 'sawtooth', filterFreq: 1650, filterEnd: 520, gain: 0.075, atk: 0.03, detune: 9, wet: 0.68 });
        break;
      case 'fmglass': // Crystalline glassy synth pluck
        tone(time, freq, dur * 1.4, { type: 'sine', gain: 0.16, atk: 0.003, wet: 0.45 });
        tone(time, freq * 2.005, dur * 0.8, { type: 'triangle', gain: 0.065, atk: 0.002, wet: 0.45 });
        break;
      case 'modern': // Clean electric piano + crisp sparkle
      default:
        tone(time, freq, dur * 1.5, { type: 'triangle', filterFreq: 3200, filterEnd: 1100, gain: 0.18, atk: 0.004, wet: 0.36 });
        tone(time, freq * 2, dur * 0.7, { type: 'sine', gain: 0.055, atk: 0.004, wet: 0.38 });
        break;
    }
  }

  function playStep(globalStep, time, station) {
    const preset = station.audio;
    lastPreset = preset;
    const stepInCycle = globalStep % 64;
    const stepInStation = globalStep % 16; // 16 eighth-notes per 8-beat station
    const barIndex = Math.floor(stepInCycle / 8); // 0..7
    const chord = CHORDS[barIndex];

    // 1. Melody
    let note = MELODY_64[stepInCycle];
    if (note !== null) {
      if (station.mode === 'pentatonic') note = mapPentatonic(note);
      if (station.mode === 'minor') note = mapMinor(note);
      // Lift octave slightly on final climax stations (lowpoly / ide)
      if (station.id >= 22) note += 0;
      const dur = (MELODY_64[(stepInCycle + 1) % 64] === null ? BEAT_DUR * 0.92 : BEAT_DUR * 0.48);
      playLead(preset, time, midi(note), dur);
    }

    // 2. Bass groove (beats 0, 2, 4, 6 -> steps 0, 4, 8, 12; bouncing fifth on 2, 6, 10, 14)
    const bassNote = station.mode === 'minor' && chord.root === 43 ? 41 : chord.root;
    if (stepInStation % 4 === 0) {
      const bassType = preset === 'chiptune' || preset === 'osc' ? 'triangle'
        : preset === 'vaporwave' || preset === 'march' ? 'sawtooth' : 'sine';
      tone(time, midi(bassNote), BEAT_DUR * 0.8, {
        type: bassType,
        filterFreq: bassType === 'sawtooth' ? 580 : 1200,
        gain: bassType === 'sawtooth' ? 0.095 : 0.19,
        atk: 0.008,
        wet: preset === 'vaporwave' ? 0.35 : 0.08
      });
    } else if (stepInStation % 4 === 2 && preset !== 'guqin' && preset !== 'tribal') {
      tone(time, midi(bassNote + 7), BEAT_DUR * 0.35, {
        type: preset === 'chiptune' ? 'triangle' : 'sine',
        gain: 0.095, atk: 0.005, wet: 0.05
      });
    }

    // 3. Chord / pad / arpeggio texture
    if (stepInStation === 0 || stepInStation === 8) {
      const padWet = preset === 'vaporwave' ? 0.7 : 0.32;
      if (['vaporwave', 'piano', 'modern', 'dunhuang', 'guqin', 'osc', 'expressionist'].includes(preset)) {
        chord.tones.slice(0, 3).forEach(t => {
          const mt = station.mode === 'minor' ? mapMinor(t) : t;
          tone(time, midi(mt), BEAT_DUR * 2.2, {
            type: preset === 'vaporwave' ? 'sawtooth' : 'sine',
            filterFreq: preset === 'vaporwave' ? 980 : 1400,
            gain: preset === 'vaporwave' ? 0.032 : 0.036,
            atk: 0.05,
            wet: padWet
          });
        });
      }
    }
    // Crisp eighth-note arp for sparkling eras
    if (['chiptune', 'harpsichord', 'blueprint', 'fmglass', 'porcelain', 'oud', 'lute', 'pizzicato'].includes(preset)) {
      const t = chord.tones[stepInStation % chord.tones.length];
      tone(time, midi(t + 12), BEAT_DUR * 0.28, {
        type: preset === 'chiptune' ? 'square' : 'triangle',
        filterFreq: 2600,
        gain: preset === 'chiptune' ? 0.028 : 0.042,
        atk: 0.002,
        wet: 0.16
      });
    }

    // 4. Era-specific percussion (always bouncy, light, never muddy)
    if (preset === 'tribal') {
      if (stepInStation % 4 === 0) kick(time, 0.26, 110, 0.18);
      if (stepInStation % 2 === 1) noiseHit(time, 0.04, 1800, 'bandpass', 0.04, 2.2);
    } else if (preset === 'guqin' || preset === 'porcelain') {
      if (stepInStation === 0 || stepInStation === 8) tone(time, 185, 0.12, { type: 'sine', slideTo: 95, gain: 0.08, wet: 0.3 });
    } else if (preset === 'terminal') {
      // Teletype click rhythm!
      noiseHit(time, 0.018, 4200 + (stepInStation % 3) * 800, 'highpass', 0.045, 2);
    } else if (preset === 'modern') {
      // Mechanical keyboard keycap clicks + gentle lo-fi kick/hat
      if (stepInStation === 0 || stepInStation === 6 || stepInStation === 8) kick(time, 0.22, 130, 0.14);
      if (stepInStation === 4 || stepInStation === 12) noiseHit(time, 0.08, 1700, 'bandpass', 0.06, 1.3);
      if (stepInStation % 2 === 1) noiseHit(time, 0.02, 5200, 'highpass', 0.042, 2.8); // Keycap!
    } else if (preset === 'chiptune') {
      if (stepInStation === 0 || stepInStation === 8) kick(time, 0.22, 160, 0.1);
      if (stepInStation === 4 || stepInStation === 12) noiseHit(time, 0.075, 2200, 'bandpass', 0.075, 0.8);
      if (stepInStation % 2 === 1) noiseHit(time, 0.025, 6500, 'highpass', 0.032, 1);
    } else if (preset === 'shadow' || preset === 'shamisen' || preset === 'folk') {
      // Woodblock / clapper
      if (stepInStation % 4 === 0) kick(time, 0.18, 120, 0.12);
      if (stepInStation === 4 || stepInStation === 12) tone(time, 880, 0.05, { type: 'triangle', slideTo: 620, gain: 0.11, wet: 0.12 });
      if (stepInStation === 14) tone(time, 1180, 0.04, { type: 'triangle', gain: 0.09, wet: 0.12 });
    } else {
      if (stepInStation === 0 || stepInStation === 8) kick(time, preset === 'march' ? 0.28 : 0.18, 125, 0.14);
      if (stepInStation === 4 || stepInStation === 12) noiseHit(time, 0.07, 1900, 'bandpass', preset === 'vaporwave' ? 0.09 : 0.055, 1.1);
      if (stepInStation % 2 === 0 && preset !== 'expressionist') noiseHit(time, 0.022, 5800, 'highpass', 0.025, 1.2);
    }

    // 5. Beat-locked Transition SFX cues inside each station!
    // Beat 6.5 (step 13): spring takeoff whoosh
    if (stepInStation === 13) {
      sfxTakeoff(time, preset);
    }
    // Beat 0.0 (step 0, when station > 0): shimmering frame-crossing warp chime!
    if (stepInStation === 0 && globalStep > 0) {
      sfxCrossFrame(time, station);
    }
    // Beat 1.0 (step 2): landing bounce accent
    if (stepInStation === 2 && globalStep > 0) {
      sfxLand(time, preset);
    }
  }

  function sfxTakeoff(time, preset) {
    tone(time, 290, 0.24, { type: preset === 'chiptune' ? 'square' : 'sine', slideTo: 760, atk: 0.015, gain: preset === 'chiptune' ? 0.045 : 0.085, wet: 0.2 });
    noiseHit(time, 0.22, 1400, 'bandpass', 0.04, 1.2);
    sfxTriggered++;
  }

  function sfxCrossFrame(time, station) {
    // Sparkling arpeggiated chord chime right on the exact frame crossing downbeat!
    const root = station.mode === 'minor' ? 62 : 74;
    const sparkle = station.mode === 'minor' ? [0, 3, 7, 12] : [0, 4, 7, 11];
    sparkle.forEach((semi, idx) => {
      tone(time + idx * 0.032, midi(root + semi), 0.42, {
        type: station.audio === 'chiptune' ? 'square' : 'sine',
        gain: station.audio === 'chiptune' ? 0.042 : 0.075,
        atk: 0.004,
        wet: 0.55
      });
    });
    noiseHit(time, 0.16, 3600, 'highpass', 0.055, 1.1);
    sfxTriggered++;
  }

  function sfxLand(time, preset) {
    kick(time, 0.2, 110, 0.11);
    tone(time, 220, 0.09, { type: 'triangle', slideTo: 150, gain: 0.08, wet: 0.1 });
    sfxTriggered++;
  }

  function resetSchedule(songTime) {
    const step = Math.floor(songTime / (BEAT_DUR / 2));
    lastStepScheduled = step - 1;
  }

  function tick(songTime, isPlaying) {
    if (!isPlaying || !ctx || ctx.state !== 'running') return;
    const stepDur = BEAT_DUR / 2; // eighth note = 0.25s
    const currentStep = Math.floor(songTime / stepDur);

    // If timeline jumped far (seek), realign
    if (currentStep < lastStepScheduled || currentStep - lastStepScheduled > 4) {
      lastStepScheduled = currentStep - 1;
    }

    const maxStation = window.STATIONS.length;
    while (lastStepScheduled < currentStep) {
      const nextStep = lastStepScheduled + 1;
      const stationIdx = Math.floor(nextStep / 16) % maxStation;
      const station = window.STATIONS[stationIdx];
      playStep(nextStep, ctx.currentTime + 0.008, station);
      lastStepScheduled = nextStep;
    }
  }

  function getStats() {
    return {
      ready: !!ctx,
      state: ctx ? ctx.state : 'uninitialized',
      muted,
      volume,
      notesTriggered,
      sfxTriggered,
      lastPreset
    };
  }

  return {
    BPM, BEAT_DUR, BEATS_PER_STATION, STATION_DUR,
    unlock, setMuted, setVolume, resetSchedule, tick, getStats
  };
})();
