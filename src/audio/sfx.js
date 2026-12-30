(function (global) {
  'use strict';

  const MtgGame = (global.MtgGame = global.MtgGame || {});

  let ctx = null;
  let muted = false;
  try { muted = localStorage.getItem('mtg_multiverse_muted') === '1'; } catch (e) {}

  function ensureCtx() {
    if (muted) return null;
    if (!ctx) {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume().catch(function () {});
    return ctx;
  }

  function tone(freq, duration, type, gainVal, delay, freqEnd) {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type || 'triangle';
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) osc.frequency.exponentialRampToValueAtTime(Math.max(25, freqEnd), now + duration);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gainVal || 0.07, now + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  // Magic 2015 Xbox 360 metallic-arcane audio palette
  const SFX = {
    isMuted: function () { return muted; },
    toggleMute: function () {
      muted = !muted;
      try { localStorage.setItem('mtg_multiverse_muted', muted ? '1' : '0'); } catch (e) {}
      return muted;
    },
    hover: function () {
      // Xbox 360 Magic 2015 subtle stone/metal focus tick
      tone(340, 0.04, 'sine', 0.03, 0, 420);
    },
    click: function () {
      tone(440, 0.06, 'triangle', 0.055, 0, 620);
      tone(220, 0.05, 'sine', 0.04, 0.01, 180);
    },
    manaTap: function () {
      tone(520, 0.11, 'sine', 0.05, 0, 780);
      tone(780, 0.13, 'triangle', 0.04, 0.04, 1040);
    },
    cardPlay: function () {
      tone(196, 0.15, 'triangle', 0.07, 0, 392);
      tone(392, 0.18, 'sine', 0.055, 0.05, 587);
    },
    spell: function () {
      tone(320, 0.18, 'sawtooth', 0.055, 0, 760);
      tone(640, 0.22, 'sine', 0.05, 0.06, 980);
    },
    commander: function () {
      // Epic brass-like chord when casting Commander or Planeswalker!
      tone(146.83, 0.34, 'sawtooth', 0.065, 0, 146.83);
      tone(220.00, 0.34, 'triangle', 0.065, 0.05, 220.00);
      tone(293.66, 0.38, 'triangle', 0.065, 0.11, 440.00);
      tone(587.33, 0.42, 'sine', 0.055, 0.18, 587.33);
    },
    attack: function () {
      // Metallic sword draw / clash
      tone(540, 0.12, 'sawtooth', 0.07, 0, 130);
      tone(240, 0.14, 'square', 0.045, 0.03, 90);
    },
    block: function () {
      // Iron shield clang
      tone(290, 0.18, 'triangle', 0.08, 0, 160);
      tone(680, 0.12, 'sine', 0.045, 0.02, 420);
    },
    damage: function () {
      tone(180, 0.16, 'sawtooth', 0.08, 0, 62);
      tone(95, 0.20, 'square', 0.055, 0.04, 48);
    },
    heal: function () {
      tone(523.25, 0.14, 'sine', 0.05, 0, 659.25);
      tone(659.25, 0.18, 'sine', 0.05, 0.08, 783.99);
    },
    winMatch: function () {
      tone(293.66, 0.20, 'triangle', 0.075, 0);
      tone(369.99, 0.20, 'triangle', 0.075, 0.14);
      tone(440.00, 0.22, 'triangle', 0.075, 0.28);
      tone(587.33, 0.50, 'sawtooth', 0.065, 0.42);
    },
    loseMatch: function () {
      tone(246.94, 0.24, 'sawtooth', 0.06, 0, 220);
      tone(207.65, 0.28, 'sawtooth', 0.06, 0.24, 174);
      tone(146.83, 0.52, 'triangle', 0.07, 0.50, 110);
    }
  };

  MtgGame.SFX = SFX;
})(window);
