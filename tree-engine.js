/**
 * 3D ASCII Christmas Tree Engine for Instagram Stories (1080x1920) at 60 FPS.
 * Vectorized point cloud with Z-buffer occlusion, progressive grow animation,
 * ASCII 0/1 bitmap title, detailed 3D star with halo, bauble ornaments (bolitas)
 * with customizable colors, 3D gift boxes (regalitos), and 3D orbiting names.
 */
(function (global) {
  'use strict';

  const STORY_W = 1080;
  const STORY_H = 1920;
  const COLS = 88;
  const ROWS = 96;
  const CELL_W = 11.4;
  const CELL_H = 14.2;
  const GRID_OFFSET_X = Math.round((STORY_W - COLS * CELL_W) / 2);
  const GRID_OFFSET_Y = 385;

  const COL_X = new Float32Array(COLS);
  for (let c = 0; c < COLS; c++) {
    COL_X[c] = GRID_OFFSET_X + c * CELL_W + CELL_W / 2;
  }
  const ROW_Y = new Float32Array(ROWS);
  for (let r = 0; r < ROWS; r++) {
    ROW_Y[r] = GRID_OFFSET_Y + r * CELL_H;
  }

  const THEMES = {
    classic: {
      foliageShadow: '#0D3B16',
      foliageMid: '#1E6B2E',
      foliageLit: '#43A047',
      foliageBright: '#66BB6A',
      tip: '#E8F5E9',
      garlandWire: '#D98A2B',
      garlandBulb: '#FFF59D',
      starMain: '#FFD54F',
      starAccent: '#F2A33A',
      titleTop: '#F3EDE4',
      titleBottom: '#F2A33A',
      groundNear: '#90A4AE',
      groundFar: '#546E7A',
      ornaments: ['#FF5252', '#FFD740', '#5CC8D6', '#B39DDB', '#FF8A65']
    },
    gold: {
      foliageShadow: '#0D291C',
      foliageMid: '#1C4A35',
      foliageLit: '#2E7050',
      foliageBright: '#4F9470',
      tip: '#FFF8E1',
      garlandWire: '#F2A33A',
      garlandBulb: '#FFFFFF',
      starMain: '#FFF59D',
      starAccent: '#FFD54F',
      titleTop: '#FFF8E1',
      titleBottom: '#FFD54F',
      groundNear: '#B0A18E',
      groundFar: '#6B5E4F',
      ornaments: ['#FFD54F', '#FFF8E1', '#F2A33A', '#FFE082', '#FFB74D']
    },
    arctic: {
      foliageShadow: '#0A2833',
      foliageMid: '#144B5C',
      foliageLit: '#22758C',
      foliageBright: '#4BA3B7',
      tip: '#FFFFFF',
      garlandWire: '#80DEEA',
      garlandBulb: '#FFFFFF',
      starMain: '#E0F7FA',
      starAccent: '#5CC8D6',
      titleTop: '#FFFFFF',
      titleBottom: '#5CC8D6',
      groundNear: '#B2EBF2',
      groundFar: '#4A6572',
      ornaments: ['#5CC8D6', '#E0F7FA', '#80DEEA', '#B39DDB', '#FFFFFF']
    }
  };

  const GIFT_PALETTES = [
    { front: '#D32F2F', side: '#8E0000', top: '#EF5350', ribbon: '#FFD54F' },
    { front: '#00838F', side: '#004D57', top: '#26C6DA', ribbon: '#FFF8E1' },
    { front: '#EF6C00', side: '#9C4200', top: '#FFA726', ribbon: '#FFF8E1' },
    { front: '#7B1FA2', side: '#4A0072', top: '#AB47BC', ribbon: '#FFD54F' },
    { front: '#2E7D32', side: '#104D14', top: '#66BB6A', ribbon: '#FF8A80' }
  ];

  const BITMAP_FONT = {
    A: ['01110', '10001', '10001', '11111', '10001', '10001', '10001'],
    B: ['11110', '10001', '10001', '11110', '10001', '10001', '11110'],
    C: ['01111', '10000', '10000', '10000', '10000', '10000', '01111'],
    D: ['11110', '10001', '10001', '10001', '10001', '10001', '11110'],
    E: ['11111', '10000', '10000', '11110', '10000', '10000', '11111'],
    F: ['11111', '10000', '10000', '11110', '10000', '10000', '10000'],
    G: ['01111', '10000', '10000', '10111', '10001', '10001', '01111'],
    H: ['10001', '10001', '10001', '11111', '10001', '10001', '10001'],
    I: ['11111', '00100', '00100', '00100', '00100', '00100', '11111'],
    J: ['00111', '00010', '00010', '00010', '10010', '10010', '01100'],
    K: ['10001', '10010', '10100', '11000', '10100', '10010', '10001'],
    L: ['10000', '10000', '10000', '10000', '10000', '10000', '11111'],
    M: ['10001', '11011', '10101', '10101', '10001', '10001', '10001'],
    N: ['10001', '11001', '10101', '10011', '10001', '10001', '10001'],
    'Ñ': ['01110', '00000', '10001', '11001', '10101', '10011', '10001'],
    O: ['01110', '10001', '10001', '10001', '10001', '10001', '01110'],
    P: ['11110', '10001', '10001', '11110', '10000', '10000', '10000'],
    Q: ['01110', '10001', '10001', '10001', '10101', '10010', '01101'],
    R: ['11110', '10001', '10001', '11110', '10100', '10010', '10001'],
    S: ['01111', '10000', '10000', '01110', '00001', '00001', '11110'],
    T: ['11111', '00100', '00100', '00100', '00100', '00100', '00100'],
    U: ['10001', '10001', '10001', '10001', '10001', '10001', '01110'],
    V: ['10001', '10001', '10001', '10001', '10001', '01010', '00100'],
    W: ['10001', '10001', '10001', '10101', '10101', '11011', '10001'],
    X: ['10001', '10001', '01010', '00100', '01010', '10001', '10001'],
    Y: ['10001', '10001', '01010', '00100', '00100', '00100', '00100'],
    Z: ['11111', '00001', '00010', '00100', '01000', '10000', '11111'],
    '0': ['01110', '10011', '10101', '10101', '11001', '10001', '01110'],
    '1': ['00100', '01100', '00100', '00100', '00100', '00100', '01110'],
    '2': ['01110', '10001', '00001', '00110', '01000', '10000', '11111'],
    '3': ['11110', '00001', '00001', '01110', '00001', '00001', '11110'],
    '4': ['00010', '00110', '01010', '10010', '11111', '00010', '00010'],
    '5': ['11111', '10000', '11110', '00001', '00001', '10001', '01110'],
    '6': ['01110', '10000', '10000', '11110', '10001', '10001', '01110'],
    '7': ['11111', '00001', '00010', '00100', '01000', '01000', '01000'],
    '8': ['01110', '10001', '10001', '01110', '10001', '10001', '01110'],
    '9': ['01110', '10001', '10001', '01111', '00001', '00001', '01110'],
    '!': ['00100', '00100', '00100', '00100', '00100', '00000', '00100'],
    '-': ['00000', '00000', '00000', '11111', '00000', '00000', '00000'],
    '.': ['00000', '00000', '00000', '00000', '00000', '00000', '00100'],
    ' ': ['000', '000', '000', '000', '000', '000', '000']
  };

  function normalizeTitleChar(ch) {
    const upper = ch.toUpperCase();
    const map = { 'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U' };
    return map[upper] || upper;
  }

  function createRng(seed) {
    let s = seed >>> 0;
    return function next() {
      s = (s * 1664525 + 1013904223) >>> 0;
      return s / 4294967296;
    };
  }

  function treeEnvelope(t) {
    const tierWave = 1 + 0.14 * Math.sin(t * Math.PI * 11);
    return Math.pow(t, 0.85) * 0.62 * tierWave;
  }

  class AsciiTreeEngine {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d', { alpha: false });
      this.width = STORY_W;
      this.height = STORY_H;

      this.config = {
        title: 'Feliz Navidad',
        subtitle: '',
        names: ['@sofia', '@mateo', '@valentina', '@lucas'],
        theme: 'classic',
        customColors: ['#FF5252', '#FFD740', '#5CC8D6'],
        ornamentCount: 65,
        giftCount: 6,
        snowCount: 95,
        rotationSpeed: 1.0,
        reducedMotion: false
      };

      this.zBuffer = new Float32Array(COLS * ROWS);
      this.charBuffer = new Array(COLS * ROWS);
      this.colorBuffer = new Array(COLS * ROWS);
      this.glowBuffer = new Uint8Array(COLS * ROWS);

      this.points = [];
      this.baubles = [];
      this.snowParticles = [];
      this.skyStars = [];

      this.elapsed = 0;
      this.angle = 0;
      this.lastTs = 0;
      this.rafId = null;
      this.paused = false;

      this.rebuildScene();
    }

    getActivePalette() {
      if (this.config.theme === 'custom') {
        const base = THEMES.classic;
        return {
          ...base,
          ornaments: this.config.customColors && this.config.customColors.length > 0
            ? this.config.customColors
            : base.ornaments
        };
      }
      return THEMES[this.config.theme] || THEMES.classic;
    }

    updateConfig(partial) {
      const needsRebuild =
        (partial.ornamentCount !== undefined && partial.ornamentCount !== this.config.ornamentCount) ||
        (partial.giftCount !== undefined && partial.giftCount !== this.config.giftCount) ||
        (partial.snowCount !== undefined && partial.snowCount !== this.config.snowCount) ||
        (partial.theme !== undefined && partial.theme !== this.config.theme) ||
        (partial.customColors !== undefined);

      Object.assign(this.config, partial);
      if (needsRebuild) {
        this.rebuildScene();
      }
    }

    setPaused(paused) {
      this.paused = Boolean(paused);
    }

    replay() {
      this.elapsed = 0;
      this.angle = 0;
    }

    rebuildScene() {
      const rng = createRng(20261225);
      const pal = this.getActivePalette();
      const pts = [];

      // 1. Dark inner cone for 3D occlusion
      for (let i = 0; i < 2400; i++) {
        const t = rng();
        const y = 0.88 - t * 1.72;
        const r = treeEnvelope(t) * 0.72;
        const phi = rng() * Math.PI * 2;
        pts.push({
          x: Math.cos(phi) * r,
          y,
          z: Math.sin(phi) * r,
          ch: ' ',
          color: '#060606',
          growAt: (1 - t) * 2.4,
          kind: 'occluder',
          glow: 0
        });
      }

      // 2. Trunk
      for (let i = 0; i < 420; i++) {
        const h = rng();
        const y = -0.82 - h * 0.28;
        const phi = rng() * Math.PI * 2;
        const r = 0.085;
        pts.push({
          x: Math.cos(phi) * r,
          y,
          z: Math.sin(phi) * r,
          ch: rng() > 0.4 ? '|' : '#',
          color: rng() > 0.5 ? '#8D6E63' : '#6D4C41',
          growAt: 0.15 + h * 0.3,
          kind: 'trunk',
          glow: 0
        });
      }

      // 3. Volumetric foliage branches with depth & tier shading
      const foliageChars = ['#', '*', '+', ':', ';', '^'];
      for (let i = 0; i < 4600; i++) {
        const t = Math.pow(rng(), 0.78);
        const y = 0.90 - t * 1.74;
        const env = treeEnvelope(t);
        const depthFactor = 0.72 + 0.30 * rng();
        const r = env * depthFactor;
        const phi = rng() * Math.PI * 2;
        const isTip = depthFactor > 0.97 && rng() > 0.65;
        const tierPhase = Math.sin(t * Math.PI * 11);
        let col = pal.foliageMid;
        if (isTip) {
          col = pal.tip;
        } else if (depthFactor < 0.82) {
          col = pal.foliageShadow;
        } else if (tierPhase > 0.35 && depthFactor > 0.9) {
          col = pal.foliageBright;
        } else if (depthFactor > 0.88) {
          col = pal.foliageLit;
        }
        pts.push({
          x: Math.cos(phi) * r,
          y,
          z: Math.sin(phi) * r,
          ch: isTip ? '*' : foliageChars[Math.floor(rng() * foliageChars.length)],
          color: col,
          growAt: (1 - t) * 2.6 + rng() * 0.25,
          kind: 'foliage',
          glow: 0
        });
      }

      // 4. Detailed spiral fairy-light garland (warm wire + twinkling bulbs)
      const garlandCount = 720;
      const turns = 4.5;
      for (let i = 0; i < garlandCount; i++) {
        const u = i / garlandCount;
        const y = 0.85 - u * 1.64;
        const phi = u * Math.PI * 2 * turns;
        const droop = Math.sin(u * Math.PI * 2 * turns * 2) * 0.028;
        const r = treeEnvelope(u) * 1.045;
        const isBulb = i % 9 === 0;
        pts.push({
          x: Math.cos(phi) * r,
          y: y - droop,
          z: Math.sin(phi) * r,
          ch: isBulb ? '*' : (i % 2 === 0 ? '~' : '+'),
          color: isBulb ? pal.garlandBulb : pal.garlandWire,
          growAt: (1 - u) * 2.7 + 0.2,
          kind: isBulb ? 'garland-bulb' : 'garland',
          phase: i * 0.4,
          glow: 1
        });
      }

      // 5. Spherical 3D Christmas Baubles ("Bolitas")
      this.baubles = [];
      const ornCount = Math.max(0, this.config.ornamentCount);
      const ornPalette = pal.ornaments;
      for (let i = 0; i < ornCount; i++) {
        const t = 0.15 + 0.80 * ((i + 0.5) / Math.max(1, ornCount));
        const y = 0.90 - t * 1.70 + (rng() - 0.5) * 0.03;
        const r = treeEnvelope(t) * 1.06;
        const phi = i * 2.39996 + rng() * 0.35;
        this.baubles.push({
          x: Math.cos(phi) * r,
          y,
          z: Math.sin(phi) * r,
          color: ornPalette[i % ornPalette.length],
          capColor: pal.starMain,
          growAt: (1 - t) * 2.7 + 0.35,
          phase: rng() * Math.PI * 2,
          size: 7.5 + (i % 3) * 1.4
        });
      }

      // 6. Apex anchor (detailed 5-pointed ASCII star is rendered in renderFivePointStar)

      // 7. Detailed 3D Gift boxes ("Regalitos") with shaded faces & bows
      const gCount = Math.max(0, this.config.giftCount);
      for (let g = 0; g < gCount; g++) {
        const gPal = GIFT_PALETTES[g % GIFT_PALETTES.length];
        const ang = (g / Math.max(1, gCount)) * Math.PI * 2 + 0.35;
        const dist = 0.39 + (g % 2) * 0.14;
        const cx = Math.cos(ang) * dist;
        const cz = Math.sin(ang) * dist;
        const size = 0.10 + (g % 3) * 0.018;
        const height = size * 1.65;
        const baseBottom = -1.09;

        const step = 0.022;
        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        for (let lx = -size; lx <= size; lx += step) {
          for (let ly = 0; ly <= height; ly += step) {
            for (let lz = -size; lz <= size; lz += step) {
              const isTop = ly > height - step;
              const isXFace = Math.abs(Math.abs(lx) - size) < step;
              const isZFace = Math.abs(Math.abs(lz) - size) < step;
              if (!isTop && !isXFace && !isZFace) continue;

              const isRibbon = Math.abs(lx) < 0.022 || Math.abs(lz) < 0.022;
              const wx = cx + lx * cosA - lz * sinA;
              const wz = cz + lx * sinA + lz * cosA;
              const faceColor = isRibbon
                ? gPal.ribbon
                : (isTop ? gPal.top : (isXFace ? gPal.side : gPal.front));
              pts.push({
                x: wx,
                y: baseBottom + ly,
                z: wz,
                ch: isRibbon ? '+' : (isTop ? '=' : '#'),
                color: faceColor,
                growAt: 0.25 + (g / Math.max(1, gCount)) * 0.4,
                kind: 'gift',
                glow: isRibbon ? 1 : 0
              });
            }
          }
        }
        // Ribbon bow loops on top of gift
        const bowOffsets = [
          [0, 0.03, 0, '@'],
          [-0.035, 0.035, 0, '('],
          [0.035, 0.035, 0, ')'],
          [0, 0.035, -0.035, '*'],
          [0, 0.035, 0.035, '*']
        ];
        for (const [bx, by, bz, bch] of bowOffsets) {
          pts.push({
            x: cx + bx * cosA - bz * sinA,
            y: baseBottom + height + by,
            z: cz + bx * sinA + bz * cosA,
            ch: bch,
            color: gPal.ribbon,
            growAt: 0.55,
            kind: 'gift',
            glow: 1
          });
        }
      }

      // 8. Snowy perspective ground
      for (let r = 0.15; r <= 1.2; r += 0.065) {
        const count = Math.floor(r * 44);
        for (let k = 0; k < count; k++) {
          const a = (k / count) * Math.PI * 2;
          pts.push({
            x: Math.cos(a) * r,
            y: -1.11,
            z: Math.sin(a) * r,
            ch: r < 0.68 ? ':' : '.',
            color: r < 0.68 ? pal.groundNear : pal.groundFar,
            growAt: 0.05,
            kind: 'ground',
            glow: 0
          });
        }
      }

      this.points = pts;

      // 9. Sky stars
      this.skyStars = [];
      for (let i = 0; i < 80; i++) {
        this.skyStars.push({
          x: rng() * STORY_W,
          y: 160 + rng() * 1450,
          ch: rng() > 0.7 ? '+' : '.',
          phase: rng() * Math.PI * 2,
          alpha: 0.35 + rng() * 0.55
        });
      }

      // 10. Two-layer falling snow particles (foreground + background depth)
      this.snowParticles = [];
      for (let i = 0; i < this.config.snowCount; i++) {
        const isForeground = i % 3 === 0;
        this.snowParticles.push({
          x: rng() * STORY_W,
          y: rng() * STORY_H,
          vy: isForeground ? 75 + rng() * 75 : 35 + rng() * 45,
          vx: (rng() - 0.5) * 24,
          ch: isForeground ? '*' : '.',
          size: isForeground ? 18 : 12,
          alpha: isForeground ? 0.72 + rng() * 0.25 : 0.35 + rng() * 0.3
        });
      }
    }

    start() {
      if (this.rafId !== null) return;
      this.lastTs = performance.now();
      const loop = (ts) => {
        const rawDt = (ts - this.lastTs) / 1000;
        this.lastTs = ts;
        const dt = Math.min(rawDt, 0.05);

        if (!this.config.reducedMotion && !this.paused) {
          this.elapsed += dt;
          this.angle += dt * 0.58 * this.config.rotationSpeed;
          for (const p of this.snowParticles) {
            p.y += p.vy * dt;
            p.x += p.vx * dt + Math.sin(this.elapsed * 1.4 + p.y * 0.01) * 10 * dt;
            if (p.y > STORY_H - 120) {
              p.y = 140;
              p.x = Math.random() * STORY_W;
            }
            if (p.x < 0) p.x += STORY_W;
            if (p.x > STORY_W) p.x -= STORY_W;
          }
        } else if (this.config.reducedMotion) {
          this.elapsed = 4.0;
        }

        this.renderFrame();
        this.rafId = requestAnimationFrame(loop);
      };
      this.rafId = requestAnimationFrame(loop);
    }

    stop() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    computeOrbitNames(cosT, sinT, camZ, k1) {
      const names = this.config.names || [];
      if (names.length === 0) return { back: [], front: [] };

      const pal = this.getActivePalette();
      const back = [];
      const front = [];
      const count = names.length;

      for (let i = 0; i < count; i++) {
        const label = names[i].length > 26 ? names[i].slice(0, 25) + '...' : names[i];
        const phi = -this.angle * 0.9 + (i / count) * Math.PI * 2;
        const yWorld = -0.56 + (i % 3) * 0.34 + Math.sin(this.elapsed * 1.5 + i) * 0.035;
        const tApprox = Math.max(0.15, Math.min(0.98, (0.90 - yWorld) / 1.74));
        const orbitR = treeEnvelope(tApprox) + 0.36;

        const rx = Math.cos(phi) * orbitR;
        const rz = Math.sin(phi) * orbitR;
        const ry = yWorld * cosT - rz * sinT;
        const tz = yWorld * sinT + rz * cosT + camZ;
        if (tz <= 0.3) continue;

        const ooz = 1 / tz;
        const screenX = GRID_OFFSET_X + (COLS / 2 + k1 * ooz * rx * 1.15) * CELL_W;
        const screenY = GRID_OFFSET_Y + (ROWS / 2 - k1 * ooz * ry * 0.96) * CELL_H;
        const depthNorm = Math.max(0, Math.min(1, (camZ + orbitR - tz) / (orbitR * 2)));

        const item = {
          label,
          x: Math.max(140, Math.min(STORY_W - 140, screenX)),
          y: screenY,
          tz,
          depthNorm,
          color: pal.ornaments[i % pal.ornaments.length]
        };

        if (rz > 0.04) {
          back.push(item);
        } else {
          front.push(item);
        }
      }

      back.sort((a, b) => b.tz - a.tz);
      front.sort((a, b) => b.tz - a.tz);
      return { back, front };
    }

    drawOrbitName(ctx, item, isFront) {
      const scale = 0.72 + item.depthNorm * 0.42;
      const alpha = isFront ? 0.98 : 0.26 + item.depthNorm * 0.24;
      const fontSize = Math.round(25 * scale);

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.font = `700 ${fontSize}px "Cascadia Mono", Consolas, monospace`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';

      const textW = ctx.measureText(item.label).width;
      const orbR = Math.round(7.5 * scale);
      const padLeft = Math.round(16 * scale);
      const padRight = Math.round(20 * scale);
      const dotGap = Math.round(12 * scale);
      const pillW = padLeft + orbR * 2 + dotGap + textW + padRight;
      const pillH = Math.round(46 * scale);
      const left = item.x - pillW / 2;
      const top = item.y - pillH / 2;

      // Frosted dark tag with subtle glowing accent edge
      ctx.fillStyle = isFront ? 'rgba(12, 10, 9, 0.86)' : 'rgba(12, 10, 9, 0.40)';
      roundRect(ctx, left, top, pillW, pillH, pillH / 2);
      ctx.fill();

      if (isFront) {
        ctx.strokeStyle = item.color;
        ctx.lineWidth = 1.6;
        ctx.shadowColor = item.color;
        ctx.shadowBlur = 10;
        ctx.stroke();
        ctx.shadowBlur = 0;
      }

      // Mini 3D-shaded bauble orb on the left of the name
      const ox = left + padLeft + orbR;
      const oy = item.y;
      const orbGrad = ctx.createRadialGradient(
        ox - orbR * 0.3,
        oy - orbR * 0.3,
        orbR * 0.1,
        ox,
        oy,
        orbR
      );
      orbGrad.addColorStop(0, '#FFFFFF');
      orbGrad.addColorStop(0.32, item.color);
      orbGrad.addColorStop(1, '#140E0C');

      ctx.fillStyle = orbGrad;
      if (isFront) {
        ctx.shadowColor = item.color;
        ctx.shadowBlur = 8;
      }
      ctx.beginPath();
      ctx.arc(ox, oy, orbR, 0, Math.PI * 2);
      ctx.fill();

      // Trailing sparkle in orbit wake
      if (isFront && !this.config.reducedMotion) {
        ctx.shadowBlur = 6;
        ctx.fillStyle = item.color;
        ctx.font = `700 ${Math.round(16 * scale)}px "Cascadia Mono", Consolas, monospace`;
        ctx.fillText('*', left - Math.round(14 * scale), oy - Math.round(4 * scale));
      }

      // Crisp name / @handle text
      ctx.shadowBlur = 0;
      ctx.font = `700 ${fontSize}px "Cascadia Mono", Consolas, monospace`;
      ctx.fillStyle = '#F3EDE4';
      ctx.fillText(item.label, left + padLeft + orbR * 2 + dotGap, oy + 1);
      ctx.restore();
    }

    renderAsciiTitle(ctx) {
      const rawTitle = (this.config.title || '').trim();
      if (!rawTitle) return;

      const pal = this.getActivePalette();
      const lines = [];
      const words = rawTitle.split(/\s+/);
      if (words.length >= 2 && rawTitle.length > 9) {
        const mid = Math.ceil(words.length / 2);
        lines.push(words.slice(0, mid).join(' '));
        lines.push(words.slice(mid).join(' '));
      } else {
        lines.push(rawTitle);
      }

      const startY = 250;
      const lineGap = 80;

      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      lines.forEach((lineText, lineIdx) => {
        const chars = Array.from(lineText).map(normalizeTitleChar);
        const glyphs = chars.map((c) => BITMAP_FONT[c] || BITMAP_FONT[' ']);
        const colsTotal = glyphs.reduce((acc, g, idx) => acc + g[0].length + (idx > 0 ? 1 : 0), 0);
        const stepX = Math.min(11.0, Math.floor((STORY_W - 110) / Math.max(1, colsTotal)));
        const stepY = 10.0;
        const totalW = colsTotal * stepX;
        let cursorX = (STORY_W - totalW) / 2;
        const baseY = startY + lineIdx * lineGap;

        ctx.font = `700 ${Math.max(11, Math.round(stepX + 2))}px "Cascadia Mono", Consolas, monospace`;

        glyphs.forEach((glyph, gIdx) => {
          const gw = glyph[0].length;
          for (let r = 0; r < 7; r++) {
            for (let c = 0; c < gw; c++) {
              if (glyph[r][c] === '1') {
                const px = cursorX + c * stepX + stepX / 2;
                const py = baseY + r * stepY;
                const phase = (gIdx * 7 + r * 3 + c) * 0.45;
                const bit = this.config.reducedMotion
                  ? ((r + c) % 2 === 0 ? '1' : '0')
                  : (Math.sin(this.elapsed * 3.0 + phase) > 0 ? '1' : '0');
                const isSpark = !this.config.reducedMotion && Math.sin(this.elapsed * 4.5 + phase * 1.7) > 0.85;
                ctx.fillStyle = isSpark ? '#FFFFFF' : (r < 3 ? pal.titleTop : pal.titleBottom);
                ctx.shadowColor = pal.starAccent;
                ctx.shadowBlur = isSpark ? 10 : 4;
                ctx.fillText(bit, px, py);
              }
            }
          }
          cursorX += (gw + 1) * stepX;
        });
      });

      ctx.shadowBlur = 0;

      const subtitle = (this.config.subtitle || '').trim();
      if (subtitle) {
        const subY = startY + lines.length * lineGap + 12;
        ctx.font = '500 24px "Cascadia Mono", Consolas, monospace';
        ctx.fillStyle = '#B5AA9B';
        ctx.fillText(subtitle, STORY_W / 2, subY, STORY_W - 140);
      }
    }

    renderBaubles(ctx, cosA, sinA, cosT, sinT, camZ, k1) {
      const visible = [];
      for (let i = 0; i < this.baubles.length; i++) {
        const b = this.baubles[i];
        if (this.elapsed < b.growAt) continue;

        const rx = b.x * cosA - b.z * sinA;
        const rz = b.x * sinA + b.z * cosA;
        const ry = b.y * cosT - rz * sinT;
        const tz = b.y * sinT + rz * cosT + camZ;
        if (tz <= 0.2) continue;

        const ooz = 1 / tz;
        const xp = Math.floor(COLS / 2 + k1 * ooz * rx * 1.15);
        const yp = Math.floor(ROWS / 2 - k1 * ooz * ry * 0.96);
        if (xp < 0 || xp >= COLS || yp < 0 || yp >= ROWS) continue;

        // Occlude baubles behind the dark inner cone
        const idx = yp * COLS + xp;
        if (ooz < this.zBuffer[idx] - 0.018) continue;

        visible.push({
          sx: COL_X[xp],
          sy: ROW_Y[yp],
          tz,
          ooz,
          b
        });
      }

      visible.sort((a, b) => b.tz - a.tz);

      ctx.save();
      for (const item of visible) {
        const r = item.b.size * (item.ooz * 2.8);
        const sx = item.sx;
        const sy = item.sy;
        const twinkle = !this.config.reducedMotion && Math.sin(this.elapsed * 3.8 + item.b.phase) > 0.78;

        // Golden hanger cap
        ctx.fillStyle = item.b.capColor;
        ctx.fillRect(sx - r * 0.26, sy - r - r * 0.28, r * 0.52, r * 0.32);

        // 3D shaded sphere gradient (specular -> color -> deep rim)
        const grad = ctx.createRadialGradient(
          sx - r * 0.32,
          sy - r * 0.32,
          r * 0.08,
          sx,
          sy,
          r
        );
        grad.addColorStop(0, twinkle ? '#FFFFFF' : '#FFF8E1');
        grad.addColorStop(0.28, item.b.color);
        grad.addColorStop(1, '#140E0C');

        ctx.shadowColor = item.b.color;
        ctx.shadowBlur = twinkle ? 14 : 7;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sx, sy, r, 0, Math.PI * 2);
        ctx.fill();

        // Crisp specular glint dot
        ctx.shadowBlur = 0;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.beginPath();
        ctx.arc(sx - r * 0.32, sy - r * 0.32, Math.max(1.2, r * 0.18), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    renderFivePointStar(ctx, cosT, sinT, camZ, k1, pal) {
      if (this.elapsed < 2.85) return;

      const starWorldY = 0.99;
      const ry = starWorldY * cosT;
      const tz = starWorldY * sinT + camZ;
      const ooz = 1 / tz;
      const cx = STORY_W / 2;
      const cy = GRID_OFFSET_Y + (ROWS / 2 - k1 * ooz * ry * 0.96) * CELL_H;

      // Smooth ease-out pop-in
      const rawProg = this.config.reducedMotion
        ? 1
        : Math.max(0.01, Math.min(1, (this.elapsed - 2.85) / 0.5));
      const growProg = 1 - Math.pow(1 - rawProg, 3);
      const outerR = 46 * growProg;
      const innerR = 18.5 * growProg;

      // Circular soft radial glow (never fillRect, r1 always > r0)
      const haloR = Math.max(16, 105 * growProg);
      const halo = ctx.createRadialGradient(cx, cy, 2, cx, cy, haloR);
      halo.addColorStop(0, `rgba(255, 245, 157, ${(0.42 * growProg).toFixed(3)})`);
      halo.addColorStop(0.45, `rgba(242, 163, 58, ${(0.16 * growProg).toFixed(3)})`);
      halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, haloR, 0, Math.PI * 2);
      ctx.fill();

      // Build 5-pointed star polygon
      const verts = [];
      for (let i = 0; i < 10; i++) {
        const angle = -Math.PI / 2 + (i * Math.PI) / 5;
        const r = i % 2 === 0 ? outerR : innerR;
        verts.push([cx + Math.cos(angle) * r, cy + Math.sin(angle) * r]);
      }

      // Draw crisp ASCII characters along edges and interior
      ctx.save();
      ctx.font = 'bold 13px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const step = 7.5;
      for (let dy = -outerR; dy <= outerR; dy += step) {
        for (let dx = -outerR; dx <= outerR; dx += step) {
          const px = cx + dx;
          const py = cy + dy;
          if (!pointInPolygon(px, py, verts)) continue;

          const dist = Math.hypot(dx, dy);
          const isCore = dist < innerR * 0.65;
          const ch = isCore ? '@' : (dist > outerR * 0.68 ? '*' : '+');
          const shimmer = !this.config.reducedMotion && Math.sin(this.elapsed * 5 + dx * 0.2 + dy * 0.2) > 0.7;
          const color = shimmer || isCore ? '#FFFFFF' : (dist < innerR ? pal.starMain : pal.starAccent);

          ctx.shadowColor = pal.starMain;
          ctx.shadowBlur = isCore ? 12 : 7;
          ctx.fillStyle = color;
          ctx.fillText(ch, px, py);
        }
      }
      ctx.restore();
    }

    renderFrame() {
      const ctx = this.ctx;
      const pal = this.getActivePalette();

      // Deep nocturnal background with subtle radial vignette
      ctx.fillStyle = '#060606';
      ctx.fillRect(0, 0, STORY_W, STORY_H);

      const bgGrad = ctx.createRadialGradient(STORY_W / 2, 1020, 60, STORY_W / 2, 1020, 860);
      bgGrad.addColorStop(0, 'rgba(38, 30, 22, 0.42)');
      bgGrad.addColorStop(0.6, 'rgba(18, 16, 15, 0.18)');
      bgGrad.addColorStop(1, 'rgba(6, 6, 6, 0)');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, STORY_W, STORY_H);

      const tilt = 0.15;
      const cosT = Math.cos(tilt);
      const sinT = Math.sin(tilt);
      const camZ = 2.75;
      const k1 = 98;

      // Sky stars
      ctx.font = '14px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      for (const st of this.skyStars) {
        const twinkle = this.config.reducedMotion
          ? st.alpha
          : st.alpha * (0.55 + 0.45 * Math.sin(this.elapsed * 2.4 + st.phase));
        ctx.fillStyle = `rgba(243, 237, 228, ${twinkle.toFixed(2)})`;
        ctx.fillText(st.ch, st.x, st.y);
      }

      // Orbiting names behind the tree
      const orbitNames = this.computeOrbitNames(cosT, sinT, camZ, k1);
      for (const item of orbitNames.back) {
        this.drawOrbitName(ctx, item, false);
      }

      // Reset Z-buffer and character grid
      this.zBuffer.fill(-1e9);
      this.charBuffer.fill(null);
      this.glowBuffer.fill(0);

      const cosA = Math.cos(this.angle);
      const sinA = Math.sin(this.angle);

      for (let i = 0; i < this.points.length; i++) {
        const pt = this.points[i];
        if (this.elapsed < pt.growAt) continue;

        const rx = pt.x * cosA - pt.z * sinA;
        const rz = pt.x * sinA + pt.z * cosA;
        const ry = pt.y * cosT - rz * sinT;
        const tz = pt.y * sinT + rz * cosT + camZ;
        if (tz <= 0.2) continue;

        const ooz = 1 / tz;
        const xp = Math.floor(COLS / 2 + k1 * ooz * rx * 1.15);
        const yp = Math.floor(ROWS / 2 - k1 * ooz * ry * 0.96);

        if (xp < 0 || xp >= COLS || yp < 0 || yp >= ROWS) continue;
        const idx = yp * COLS + xp;
        if (ooz > this.zBuffer[idx]) {
          this.zBuffer[idx] = ooz;
          this.charBuffer[idx] = pt.ch;
          let color = pt.color;
          if (pt.kind === 'garland-bulb' && !this.config.reducedMotion) {
            const pulse = Math.sin(this.elapsed * 4.5 + pt.phase);
            if (pulse > 0.55) color = '#FFFFFF';
          }
          this.colorBuffer[idx] = color;
          this.glowBuffer[idx] = pt.glow;
        }
      }

      // Pass 1: Non-glowing ASCII points
      ctx.font = 'bold 14px "Cascadia Mono", Consolas, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.shadowBlur = 0;

      for (let r = 0; r < ROWS; r++) {
        const py = ROW_Y[r];
        const rowBase = r * COLS;
        for (let c = 0; c < COLS; c++) {
          const idx = rowBase + c;
          if (this.glowBuffer[idx]) continue;
          const ch = this.charBuffer[idx];
          if (!ch || ch === ' ') continue;
          ctx.fillStyle = this.colorBuffer[idx];
          ctx.fillText(ch, COL_X[c], py);
        }
      }

      // Pass 2: Glowing ASCII points (star, baubles, garland, gift ribbons)
      for (let r = 0; r < ROWS; r++) {
        const py = ROW_Y[r];
        const rowBase = r * COLS;
        for (let c = 0; c < COLS; c++) {
          const idx = rowBase + c;
          if (!this.glowBuffer[idx]) continue;
          const ch = this.charBuffer[idx];
          if (!ch || ch === ' ') continue;
          const col = this.colorBuffer[idx];
          ctx.shadowColor = col;
          ctx.shadowBlur = 9;
          ctx.fillStyle = col;
          ctx.fillText(ch, COL_X[c], py);
        }
      }
      ctx.shadowBlur = 0;

      // Render spherical 3D Christmas baubles ("bolitas") occluded by Z-buffer
      this.renderBaubles(ctx, cosA, sinA, cosT, sinT, camZ, k1);

      // 5-pointed ASCII Christmas star at the apex
      this.renderFivePointStar(ctx, cosT, sinT, camZ, k1, pal);

      // Orbiting names in front of the tree
      for (const item of orbitNames.front) {
        this.drawOrbitName(ctx, item, true);
      }

      // Falling snow
      for (const p of this.snowParticles) {
        ctx.font = `${p.size}px "Cascadia Mono", Consolas, monospace`;
        ctx.fillStyle = `rgba(236, 239, 241, ${p.alpha.toFixed(2)})`;
        ctx.fillText(p.ch, p.x, p.y);
      }

      // ASCII 0/1 "Feliz Navidad" banner above the tree
      this.renderAsciiTitle(ctx);
    }
  }

  function pointInPolygon(x, y, poly) {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i][0];
      const yi = poly[i][1];
      const xj = poly[j][0];
      const yj = poly[j][1];
      const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  global.AsciiTreeEngine = AsciiTreeEngine;
  global.ASCII_TREE_THEMES = THEMES;
})(window);
