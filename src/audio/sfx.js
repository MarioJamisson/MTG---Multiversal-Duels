(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  let ctx = null;
  let masterGain = null;
  let dryBus = null;
  let reverbBus = null;
  let noiseBuffer = null;
  let pinkBuffer = null;
  let muted = false;
  try { muted = localStorage.getItem('mtg_multiverse_muted') === '1'; } catch (e) {}

  function createImpulseResponse(ac, duration, decay) {
    const rate = ac.sampleRate;
    const length = Math.floor(rate * duration);
    const impulse = ac.createBuffer(2, length, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let prev = 0;
      for (let i = 0; i < length; i++) {
        const t = i / length;
        const env = Math.pow(1 - t, decay);
        // Slightly darkened noise tail for warm hall acoustics
        const white = Math.random() * 2 - 1;
        prev = prev * 0.42 + white * 0.58;
        data[i] = prev * env;
      }
    }
    return impulse;
  }

  function createNoiseBuffers(ac) {
    const length = ac.sampleRate * 1.5;
    const white = ac.createBuffer(1, length, ac.sampleRate);
    const pink = ac.createBuffer(1, length, ac.sampleRate);
    const wd = white.getChannelData(0);
    const pd = pink.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < length; i++) {
      const w = Math.random() * 2 - 1;
      wd[i] = w;
      b0 = 0.99886 * b0 + w * 0.0555179;
      b1 = 0.99332 * b1 + w * 0.0750759;
      b2 = 0.96900 * b2 + w * 0.1538520;
      b3 = 0.86650 * b3 + w * 0.3104856;
      b4 = 0.55000 * b4 + w * 0.5329522;
      b5 = -0.7616 * b5 - w * 0.0168980;
      pd[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + w * 0.5362) * 0.11;
      b6 = w * 0.115926;
    }
    noiseBuffer = white;
    pinkBuffer = pink;
  }

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();

      // Master bus with gentle compressor so layered SFX feel punchy without clipping
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.knee.value = 18;
      comp.ratio.value = 4;
      comp.attack.value = 0.004;
      comp.release.value = 0.18;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.82;

      dryBus = ctx.createGain();
      dryBus.gain.value = 1.0;

      const convolver = ctx.createConvolver();
      convolver.buffer = createImpulseResponse(ctx, 1.15, 2.8);

      const reverbFilter = ctx.createBiquadFilter();
      reverbFilter.type = 'lowpass';
      reverbFilter.frequency.value = 4200;

      reverbBus = ctx.createGain();
      reverbBus.gain.value = 0.34;

      dryBus.connect(comp);
      reverbBus.connect(convolver);
      convolver.connect(reverbFilter);
      reverbFilter.connect(comp);

      comp.connect(masterGain);
      masterGain.connect(ctx.destination);

      createNoiseBuffers(ctx);
    }
    if (ctx.state === 'suspended') ctx.resume().catch(function () {});
    return ctx;
  }

  function connectOut(node, wet) {
    node.connect(dryBus);
    if (wet && wet > 0) {
      const wg = ctx.createGain();
      wg.gain.value = wet;
      node.connect(wg);
      wg.connect(reverbBus);
    }
  }

  function playNoiseBurst(opts) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + (opts.delay || 0);
    const dur = opts.duration || 0.12;
    const src = ac.createBufferSource();
    src.buffer = opts.pink ? pinkBuffer : noiseBuffer;
    const offset = opts.offset != null ? opts.offset : Math.random() * 0.5;

    const filter = ac.createBiquadFilter();
    filter.type = opts.filterType || 'bandpass';
    filter.frequency.setValueAtTime(opts.freq || 1200, now);
    if (opts.freqEnd) {
      filter.frequency.exponentialRampToValueAtTime(Math.max(40, opts.freqEnd), now + dur);
    }
    filter.Q.value = opts.q != null ? opts.q : 1.4;

    const g = ac.createGain();
    const atk = opts.attack != null ? opts.attack : 0.008;
    const peak = opts.gain != null ? opts.gain : 0.15;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + Math.min(atk, dur * 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(filter);
    filter.connect(g);
    connectOut(g, opts.wet || 0);

    src.start(now, offset, dur + 0.05);
    src.stop(now + dur + 0.06);
  }

  function playTone(opts) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + (opts.delay || 0);
    const dur = opts.duration || 0.18;
    const osc = ac.createOscillator();
    osc.type = opts.type || 'sine';
    osc.frequency.setValueAtTime(opts.freq, now);
    if (opts.freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, opts.freqEnd), now + (opts.pitchDur || dur));
    }
    if (opts.detune) osc.detune.value = opts.detune;

    let last = osc;
    if (opts.filterFreq) {
      const f = ac.createBiquadFilter();
      f.type = opts.filterType || 'lowpass';
      f.frequency.setValueAtTime(opts.filterFreq, now);
      if (opts.filterFreqEnd) {
        f.frequency.exponentialRampToValueAtTime(Math.max(40, opts.filterFreqEnd), now + dur);
      }
      if (opts.q) f.Q.value = opts.q;
      osc.connect(f);
      last = f;
    }

    const g = ac.createGain();
    const atk = opts.attack != null ? opts.attack : 0.008;
    const peak = opts.gain != null ? opts.gain : 0.12;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(peak, now + Math.min(atk, dur * 0.5));
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    last.connect(g);
    connectOut(g, opts.wet || 0);

    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  // Slight organic pitch randomization so repeated card/hit sounds never feel robotic
  function jitter(base, pct) {
    return base * (1 + (Math.random() * 2 - 1) * (pct || 0.04));
  }

  // Subtle metallic/stone-and-parchment foley palette inspired by MTG Arena & Magic 2015
  const SFX = {
    isMuted: function () { return muted; },
    toggleMute: function () {
      muted = !muted;
      try { localStorage.setItem('mtg_multiverse_muted', muted ? '1' : '0'); } catch (e) {}
      return muted;
    },

    hover: function () {
      // Soft dry parchment/stone focus tick
      playNoiseBurst({
        pink: true, duration: 0.032, filterType: 'bandpass',
        freq: jitter(1900, 0.06), freqEnd: 2600, q: 2.2,
        gain: 0.045, attack: 0.003, wet: 0.05
      });
    },

    click: function () {
      // Crisp carved-stone UI click
      playNoiseBurst({
        pink: false, duration: 0.025, filterType: 'bandpass',
        freq: jitter(2200, 0.05), freqEnd: 950, q: 1.8,
        gain: 0.09, attack: 0.002, wet: 0.12
      });
      playTone({
        type: 'triangle', freq: jitter(260, 0.03), freqEnd: 110,
        duration: 0.055, gain: 0.11, attack: 0.003, wet: 0.08
      });
    },

    cardDraw: function () {
      // Realistic card sliding off the top of a deck (filtered pink noise sweep + crisp edge snap)
      playNoiseBurst({
        pink: true, duration: 0.13, filterType: 'bandpass',
        freq: jitter(1100, 0.07), freqEnd: jitter(3900, 0.07), q: 1.5,
        gain: 0.22, attack: 0.018, wet: 0.16
      });
      playNoiseBurst({
        pink: false, duration: 0.035, delay: 0.09, filterType: 'highpass',
        freq: 3200, q: 0.8, gain: 0.07, attack: 0.004, wet: 0.08
      });
    },

    cardPlay: function () {
      // Card snapping onto a wooden/felt table: soft paper flick + warm low thump
      playNoiseBurst({
        pink: true, duration: 0.075, filterType: 'bandpass',
        freq: jitter(2600, 0.06), freqEnd: 900, q: 1.1,
        gain: 0.20, attack: 0.006, wet: 0.18
      });
      playTone({
        type: 'sine', freq: jitter(155, 0.04), freqEnd: 58,
        duration: 0.11, gain: 0.22, attack: 0.004, pitchDur: 0.07, wet: 0.14
      });
      playTone({
        type: 'triangle', freq: jitter(240, 0.04), freqEnd: 120,
        duration: 0.065, gain: 0.09, attack: 0.003, wet: 0.10
      });
    },

    creaturePlay: function () {
      // Heavier summoning thud on the battlefield + faint arcane drop
      playTone({
        type: 'sine', freq: jitter(135, 0.04), freqEnd: 42,
        duration: 0.22, gain: 0.28, attack: 0.005, pitchDur: 0.14, wet: 0.30
      });
      playNoiseBurst({
        pink: true, duration: 0.16, filterType: 'lowpass',
        freq: jitter(1400, 0.06), freqEnd: 320, q: 0.9,
        gain: 0.24, attack: 0.006, wet: 0.28
      });
      playNoiseBurst({
        pink: true, duration: 0.06, delay: 0.01, filterType: 'bandpass',
        freq: 2900, freqEnd: 1200, q: 1.6,
        gain: 0.13, attack: 0.004, wet: 0.12
      });
    },

    landPlay: function () {
      // Grounded stone-place thump with subtle crystalline mana hum
      playTone({
        type: 'sine', freq: jitter(140, 0.03), freqEnd: 62,
        duration: 0.14, gain: 0.18, attack: 0.005, wet: 0.22
      });
      playNoiseBurst({
        pink: true, duration: 0.09, filterType: 'bandpass',
        freq: jitter(1500, 0.05), freqEnd: 520, q: 1.4,
        gain: 0.14, attack: 0.008, wet: 0.20
      });
      playTone({
        type: 'sine', freq: jitter(587.33, 0.02), freqEnd: 587.33,
        duration: 0.32, delay: 0.03, gain: 0.045, attack: 0.02, wet: 0.55
      });
    },

    manaTap: function () {
      // Glassy mana crystal chime (softer & warmer than old oscillator beep)
      const root = jitter(523.25, 0.025);
      playTone({
        type: 'sine', freq: root, duration: 0.22,
        gain: 0.065, attack: 0.01, wet: 0.45
      });
      playTone({
        type: 'triangle', freq: root * 1.5, duration: 0.18, delay: 0.025,
        filterFreq: 2400, gain: 0.038, attack: 0.008, wet: 0.50
      });
      playNoiseBurst({
        pink: false, duration: 0.04, filterType: 'bandpass',
        freq: 3600, q: 3.5, gain: 0.035, attack: 0.003, wet: 0.35
      });
    },

    equip: function () {
      // Crisp buckle/blade lock: metallic clink + harmonic ring
      const base = jitter(980, 0.04);
      playNoiseBurst({
        pink: false, duration: 0.045, filterType: 'bandpass',
        freq: 3200, freqEnd: 5200, q: 3.0, gain: 0.14, attack: 0.002, wet: 0.25
      });
      playTone({
        type: 'triangle', freq: base, freqEnd: base * 1.02,
        duration: 0.22, gain: 0.075, attack: 0.003, wet: 0.40
      });
      playTone({
        type: 'sine', freq: base * 1.47, duration: 0.18, delay: 0.012,
        gain: 0.055, attack: 0.003, wet: 0.42
      });
      playTone({
        type: 'sine', freq: 185, freqEnd: 95,
        duration: 0.10, gain: 0.14, attack: 0.004, wet: 0.15
      });
    },

    spell: function () {
      // Arcane cast: sweeping elemental whoosh + shimmering harmonic burst + energy release thump
      playNoiseBurst({
        pink: true, duration: 0.36, filterType: 'bandpass',
        freq: jitter(320, 0.06), freqEnd: jitter(2800, 0.06), q: 1.8,
        gain: 0.24, attack: 0.06, wet: 0.55
      });
      playTone({
        type: 'sawtooth', freq: jitter(196, 0.03), freqEnd: jitter(520, 0.03),
        duration: 0.28, filterFreq: 650, filterFreqEnd: 2600, q: 2.2,
        gain: 0.075, attack: 0.05, wet: 0.50
      });
      playTone({
        type: 'sine', freq: jitter(784, 0.02), freqEnd: jitter(1174, 0.02),
        duration: 0.42, delay: 0.10, gain: 0.06, attack: 0.025, wet: 0.72
      });
      playTone({
        type: 'sine', freq: jitter(1046.5, 0.02), freqEnd: jitter(1568, 0.02),
        duration: 0.38, delay: 0.14, gain: 0.04, attack: 0.02, wet: 0.78
      });
      // Release pulse
      playTone({
        type: 'sine', freq: 120, freqEnd: 46,
        duration: 0.24, delay: 0.18, gain: 0.20, attack: 0.006, wet: 0.35
      });
    },

    commander: function () {
      // Cinematic brass & cathedral bell entrance for Commander / Planeswalker
      const notes = [146.83, 220.0, 293.66, 440.0];
      notes.forEach(function (f, i) {
        playTone({
          type: 'sawtooth', freq: f, duration: 0.75, delay: i * 0.045,
          filterFreq: 420, filterFreqEnd: 1650, q: 1.1,
          gain: 0.058, attack: 0.06, detune: (i % 2 === 0 ? -4 : 4), wet: 0.65
        });
      });
      // Sub impact
      playTone({
        type: 'sine', freq: 110, freqEnd: 44,
        duration: 0.42, gain: 0.26, attack: 0.01, wet: 0.35
      });
      // Golden shimmer overtone
      playTone({
        type: 'sine', freq: 880, duration: 0.85, delay: 0.14,
        gain: 0.05, attack: 0.03, wet: 0.80
      });
      playNoiseBurst({
        pink: true, duration: 0.40, filterType: 'bandpass',
        freq: 450, freqEnd: 2400, q: 1.5,
        gain: 0.16, attack: 0.06, wet: 0.55
      });
    },

    attack: function () {
      // Metallic blade unsheathe + fast air slash + battle charge thump
      playNoiseBurst({
        pink: false, duration: 0.22, filterType: 'bandpass',
        freq: jitter(3400, 0.06), freqEnd: jitter(900, 0.06), q: 2.8,
        gain: 0.22, attack: 0.012, wet: 0.30
      });
      playNoiseBurst({
        pink: true, duration: 0.18, delay: 0.03, filterType: 'bandpass',
        freq: 1600, freqEnd: 380, q: 1.2,
        gain: 0.24, attack: 0.01, wet: 0.24
      });
      // Steel ring
      playTone({
        type: 'triangle', freq: jitter(1380, 0.04), freqEnd: 740,
        duration: 0.17, gain: 0.06, attack: 0.004, wet: 0.35
      });
      // Charge thump
      playTone({
        type: 'sine', freq: 150, freqEnd: 48,
        duration: 0.16, delay: 0.02, gain: 0.22, attack: 0.005, wet: 0.22
      });
    },

    block: function () {
      // Heavy iron shield clang + absorbing wooden thud
      playTone({
        type: 'sine', freq: jitter(175, 0.04), freqEnd: 58,
        duration: 0.19, gain: 0.26, attack: 0.003, pitchDur: 0.10, wet: 0.24
      });
      // Inharmonic metallic shield partials
      [415, 622, 1085, 1690].forEach(function (f, i) {
        playTone({
          type: i < 2 ? 'triangle' : 'sine',
          freq: jitter(f, 0.03), freqEnd: f * 0.96,
          duration: 0.26 - i * 0.04, gain: 0.075 - i * 0.012,
          attack: 0.002, wet: 0.42
        });
      });
      playNoiseBurst({
        pink: false, duration: 0.065, filterType: 'bandpass',
        freq: 2600, freqEnd: 1100, q: 2.0,
        gain: 0.18, attack: 0.002, wet: 0.28
      });
    },

    creatureHit: function () {
      // Tight mid-weight clash when creatures trade damage
      playTone({
        type: 'sine', freq: jitter(145, 0.05), freqEnd: 52,
        duration: 0.12, gain: 0.20, attack: 0.003, wet: 0.18
      });
      playNoiseBurst({
        pink: true, duration: 0.085, filterType: 'lowpass',
        freq: jitter(1700, 0.08), freqEnd: 380,
        gain: 0.20, attack: 0.003, wet: 0.20
      });
    },

    damage: function () {
      // Heavy visceral hit on a player (deep sub punch + crisp crunch)
      playTone({
        type: 'sine', freq: jitter(165, 0.04), freqEnd: 36,
        duration: 0.26, gain: 0.34, attack: 0.004, pitchDur: 0.13, wet: 0.28
      });
      playTone({
        type: 'sawtooth', freq: jitter(92, 0.04), freqEnd: 34,
        duration: 0.18, filterFreq: 420, filterFreqEnd: 110,
        gain: 0.14, attack: 0.004, wet: 0.22
      });
      playNoiseBurst({
        pink: true, duration: 0.16, filterType: 'lowpass',
        freq: jitter(1500, 0.06), freqEnd: 240,
        gain: 0.28, attack: 0.004, wet: 0.26
      });
    },

    destroy: function () {
      // Shatter / crumble for destroyed or exiled permanents
      playNoiseBurst({
        pink: false, duration: 0.18, filterType: 'bandpass',
        freq: jitter(2200, 0.07), freqEnd: 460, q: 1.4,
        gain: 0.20, attack: 0.005, wet: 0.42
      });
      playTone({
        type: 'triangle', freq: 180, freqEnd: 48,
        duration: 0.22, gain: 0.16, attack: 0.006, wet: 0.35
      });
      playNoiseBurst({
        pink: false, duration: 0.12, delay: 0.07, filterType: 'highpass',
        freq: 2800, gain: 0.08, attack: 0.004, wet: 0.45
      });
    },

    heal: function () {
      // Warm ascending angelic chime chord
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        playTone({
          type: 'sine', freq: f, duration: 0.46, delay: i * 0.06,
          gain: 0.065, attack: 0.02, wet: 0.72
        });
      });
      playNoiseBurst({
        pink: true, duration: 0.30, filterType: 'bandpass',
        freq: 1800, freqEnd: 4200, q: 2.2,
        gain: 0.06, attack: 0.04, wet: 0.65
      });
    },

    counter: function (positive) {
      if (positive === false) {
        playTone({
          type: 'triangle', freq: 290, freqEnd: 175,
          duration: 0.14, gain: 0.07, attack: 0.006, wet: 0.25
        });
        return;
      }
      playTone({
        type: 'sine', freq: jitter(659.25, 0.02), freqEnd: jitter(880, 0.02),
        duration: 0.18, gain: 0.065, attack: 0.008, wet: 0.48
      });
      playTone({
        type: 'triangle', freq: jitter(1318.5, 0.02),
        duration: 0.14, delay: 0.03, gain: 0.035, attack: 0.008, wet: 0.50
      });
    },

    token: function () {
      // Light conjuration whoosh + crisp card tap
      playNoiseBurst({
        pink: true, duration: 0.14, filterType: 'bandpass',
        freq: 900, freqEnd: 2900, q: 2.0,
        gain: 0.13, attack: 0.015, wet: 0.38
      });
      playTone({
        type: 'sine', freq: 440, freqEnd: 660,
        duration: 0.18, delay: 0.02, gain: 0.055, attack: 0.01, wet: 0.45
      });
    },

    turnStart: function () {
      // Soft deep chime signaling a new turn
      playTone({
        type: 'sine', freq: 220, duration: 0.34,
        gain: 0.075, attack: 0.015, wet: 0.52
      });
      playTone({
        type: 'sine', freq: 440, duration: 0.30, delay: 0.04,
        gain: 0.045, attack: 0.015, wet: 0.58
      });
    },

    winMatch: function () {
      // Triumphant warm brass fanfare in D major
      const seq = [
        { f: 293.66, t: 0.00, d: 0.28 },
        { f: 369.99, t: 0.14, d: 0.28 },
        { f: 440.00, t: 0.28, d: 0.30 },
        { f: 587.33, t: 0.44, d: 0.95 },
        { f: 440.00, t: 0.44, d: 0.95 },
        { f: 293.66, t: 0.44, d: 0.95 }
      ];
      seq.forEach(function (n) {
        playTone({
          type: 'sawtooth', freq: n.f, duration: n.d, delay: n.t,
          filterFreq: 700, filterFreqEnd: 2200, q: 1.0,
          gain: 0.06, attack: 0.03, wet: 0.65
        });
      });
      playTone({
        type: 'sine', freq: 1174.66, duration: 1.1, delay: 0.48,
        gain: 0.05, attack: 0.04, wet: 0.80
      });
    },

    loseMatch: function () {
      // Somber descending horn chord
      [
        { f: 246.94, end: 220.00, t: 0.00, d: 0.34 },
        { f: 207.65, end: 174.61, t: 0.26, d: 0.38 },
        { f: 146.83, end: 110.00, t: 0.54, d: 0.90 },
        { f: 73.42,  end: 65.41,  t: 0.54, d: 0.95 }
      ].forEach(function (n) {
        playTone({
          type: 'sawtooth', freq: n.f, freqEnd: n.end,
          duration: n.d, delay: n.t,
          filterFreq: 680, filterFreqEnd: 260, q: 1.0,
          gain: 0.065, attack: 0.05, wet: 0.72
        });
      });
    }
  };

  MtgGame.SFX = SFX;
})(window);
