"use strict";

/* ---------- Piece drawing (original FCMPA designs, 512 x 512) ----------
   Self-contained because it is copied into the board script. */
function drawPiece(canvas, type, side, skin) {
  const x = canvas.getContext("2d");
  const white = side === "white";
  const P = d => new Path2D(d);
  const dot = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, 0, 7); return p; };
  const poly = pts => {
    const p = new Path2D();
    pts.forEach(([a, b], i) => i ? p.lineTo(a, b) : p.moveTo(a, b));
    p.closePath();
    return p;
  };
  const fillWith = (color, path) => { x.fillStyle = color; x.fill(path); };

  /* --- Modern & Wood --- */
  function classic() {
    const colors = {
      modern: { white: ["#fbfaf7", "#d5d1c7", "#4a4844"], black: ["#5d5955", "#3d3a37", "#1f1d1b"] },
      wood:   { white: ["#efc98e", "#cc9a58", "#5c3a18"], black: ["#8a5332", "#5e321b", "#24120a"] }
    };
    const [fill, dark, line] = colors[skin][side];
    const P = d => new Path2D(d);
    const dot = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, 0, 7); return p; };
    const bar = (y, a, b) => P(`M${a} ${y} H${b} Q${b + 16} ${y} ${b + 16} ${y + 16} Q${b + 16} ${y + 32} ${b} ${y + 32} H${a} Q${a - 16} ${y + 32} ${a - 16} ${y + 16} Q${a - 16} ${y} ${a} ${y} Z`);
    const stem = P("M208 288 C204 330 188 356 170 382 H342 C324 356 308 330 304 288 Z");
    const shapes = {
      pawn: [P("M214 240 C210 300 186 348 166 382 H346 C326 348 302 300 298 240 Z"), dot(256, 170, 72), bar(226, 194, 318)],
      rook: [P("M192 208 L176 382 H336 L320 208 Z"), P("M148 112 Q148 100 160 100 H194 Q206 100 206 112 V136 H232 V112 Q232 100 244 100 H268 Q280 100 280 112 V136 H306 V112 Q306 100 318 100 H352 Q364 100 364 112 V188 Q364 220 332 220 H180 Q148 220 148 188 Z")],
      bishop: [stem, dot(256, 80, 28), P("M256 98 C300 124 350 182 340 236 C332 276 296 294 256 294 C216 294 180 276 172 236 C162 182 212 124 256 98 Z"), bar(276, 206, 306)],
      queen: [stem, P("M180 288 L124 162 L196 216 L190 114 L236 204 L256 90 L276 204 L322 114 L316 216 L388 162 L332 288 Z"), dot(120, 150, 24), dot(188, 106, 24), dot(256, 82, 26), dot(324, 106, 24), dot(392, 150, 24), bar(272, 188, 324)],
      king: [stem, P("M236 42 H276 V76 H310 V114 H276 V180 H236 V114 H202 V76 H236 Z"), P("M184 290 C120 254 112 180 164 158 C204 142 240 162 256 192 C272 162 308 142 348 158 C400 180 392 254 328 290 Z"), bar(272, 188, 324)],
      knight: [P("M170 382 C172 320 214 296 244 250 C214 268 192 258 172 282 C150 308 112 298 108 264 C106 242 130 216 148 188 C164 160 170 132 198 116 L204 66 Q208 54 220 62 L254 98 C334 100 396 168 396 258 C396 316 376 346 368 382 Z")]
    };
    const parts = [...shapes[type],
      P("M168 410 Q168 378 198 376 H314 Q344 378 344 410 Z"),
      P("M128 450 Q128 410 170 408 H342 Q384 410 384 450 Q384 472 362 472 H150 Q128 472 128 450 Z")];

    for (const part of parts) {
      x.fillStyle = fill;
      x.fill(part);
      x.save();
      x.clip(part);
      x.fillStyle = dark;                       // right side shading
      x.fill(P("M286 0 C330 150 250 330 300 512 H512 V0 Z"));
      if (skin === "wood") {                    // wood grain
        x.strokeStyle = line;
        x.globalAlpha = 0.22;
        x.lineWidth = 3;
        for (let i = 60; i < 460; i += 22) x.stroke(P(`M${i} 0 C${i + 20} 160 ${i - 20} 340 ${i + 8} 512`));
      }
      x.restore();
      x.strokeStyle = line;
      x.lineWidth = 12;
      x.stroke(part);
    }
    x.strokeStyle = x.fillStyle = side === "white" ? line : "#a9a49d";
    x.lineWidth = 10;
    if (type === "bishop") x.stroke(P("M286 146 L238 214"));
    if (type === "knight") {
      x.fill(dot(208, 172, 14));
      x.stroke(P("M284 136 C338 170 356 236 340 312"));
      x.stroke(P("M134 260 Q150 262 162 250"));
    }
  }

  /* --- Pixel 8-bit --- */
  function pixel() {
    const art = {
      pawn:   ["......####......", ".....######.....", ".....######.....", "......####......", "....########....", "......####......", "......####......", ".....######.....", "....########....", "...##########..."],
      rook:   ["...##..##..##...", "...##..##..##...", "...##########...", "....########....", ".....######.....", ".....######.....", ".....######.....", ".....######.....", "....########....", "...##########...", "..############.."],
      knight: [".......#.#......", "......#####.....", ".....#######....", "....##.######...", "...##########...", "..###########...", "..####..#####...", "...##..######...", "......######....", ".....######.....", "....########....", "...##########...", "..############.."],
      bishop: [".......##.......", "......####......", ".....###.##.....", "....###.####....", "....##.#####....", "....########....", ".....######.....", "......####......", "......####......", ".....######.....", "....########....", "...##########...", "..############.."],
      queen:  [".......##.......", "..##...##...##..", "..##..####..##..", "...#..####..#...", "...##.####.##...", "...##########...", "....########....", ".....######.....", "......####......", ".....######.....", "....########....", "...##########...", "..############.."],
      king:   [".......##.......", ".....######.....", ".......##.......", ".......##.......", "..####.##.####..", ".##############.", ".##############.", "..############..", "...##########...", ".....######.....", "....########....", "...##########...", "..############.."]
    }[type];
    const top = 15 - art.length, size = 32;
    const on = (r, c) => art[r] !== undefined && art[r][c] === "#";
    for (let r = -1; r <= art.length; r++) for (let c = 0; c < 16; c++) {
      const px = c * size, py = (r + top) * size;
      if (on(r, c)) {
        x.fillStyle = white ? "#f8f8f8" : "#3b3f5c";
        x.fillRect(px, py, size + 1, size + 1);
        if (!on(r, c + 1) || !on(r + 1, c)) {      // block shading
          x.fillStyle = white ? "#a9b4d0" : "#23263d";
          x.fillRect(px + 16, py, 17, size + 1);
        }
      } else if (on(r - 1, c) || on(r + 1, c) || on(r, c - 1) || on(r, c + 1)) {
        x.fillStyle = white ? "#14141c" : "#e8b84a";
        x.fillRect(px, py, size + 1, size + 1);
      }
    }
  }

  /* --- Geometric (basic shapes, no outline) --- */
  function geometric() {
    const main = white ? "#f6f1e7" : "#22252b";
    const accent = white ? "#e4572e" : "#17bebb";
    const rect = (a, b, w, h) => { const p = new Path2D(); p.rect(a, b, w, h); return p; };
    const half = (cx, cy, r) => { const p = new Path2D(); p.arc(cx, cy, r, Math.PI, 0); p.closePath(); return p; };
    const shapes = {
      pawn:   [[main, poly([[256, 214], [368, 424], [144, 424]])], [accent, dot(256, 186, 76)]],
      rook:   [[main, rect(160, 180, 192, 244)], [accent, rect(128, 92, 72, 88)], [accent, rect(220, 92, 72, 88)], [accent, rect(312, 92, 72, 88)]],
      knight: [[main, P("M160 424 V256 C160 156 240 92 352 92 V424 Z")], [accent, poly([[160, 176], [160, 312], [72, 312]])], [accent, dot(264, 188, 30)]],
      bishop: [[main, P("M256 60 C380 180 370 330 256 350 C142 330 132 180 256 60 Z")], [accent, poly([[318, 116], [342, 142], [232, 262], [208, 238]])], [accent, half(256, 424, 112)]],
      queen:  [[main, poly([[104, 160], [408, 160], [256, 424]])], [accent, dot(256, 118, 62)], [accent, dot(120, 118, 30)], [accent, dot(392, 118, 30)], [main, rect(144, 396, 224, 44)]],
      king:   [[accent, rect(226, 36, 60, 180)], [accent, rect(166, 92, 180, 60)], [main, rect(146, 216, 220, 150)], [accent, half(256, 366, 74)], [main, rect(128, 396, 256, 44)]]
    };
    for (const [color, path] of shapes[type]) {
      x.save();
      x.shadowColor = white ? "#00000066" : "#ffffff55";
      x.shadowBlur = 6;
      fillWith(color, path);
      x.restore();
    }
    if (type === "pawn" || type === "knight" || type === "bishop") fillWith(main, rect(128, 424, 256, 36));
  }

  /* --- Low-poly crystal --- */
  function crystal() {
    const hue = white ? 195 : 335;
    const shapes = {
      pawn:   [[256, 92], [318, 150], [296, 224], [330, 238], [296, 260], [360, 400], [390, 462], [122, 462], [152, 400], [216, 260], [182, 238], [216, 224], [194, 150]],
      rook:   [[136, 90], [202, 90], [212, 136], [236, 90], [276, 90], [300, 136], [310, 90], [376, 90], [358, 204], [322, 226], [346, 394], [392, 462], [120, 462], [166, 394], [190, 226], [154, 204]],
      knight: [[218, 48], [262, 104], [362, 160], [402, 268], [362, 396], [392, 462], [132, 462], [172, 380], [262, 262], [152, 306], [100, 262], [184, 142]],
      bishop: [[256, 36], [284, 76], [262, 96], [342, 196], [306, 286], [328, 308], [296, 322], [354, 408], [388, 462], [124, 462], [158, 408], [216, 322], [184, 308], [206, 286], [170, 196], [250, 96], [228, 76]],
      queen:  [[96, 120], [186, 212], [182, 82], [236, 190], [256, 46], [276, 190], [330, 82], [326, 212], [416, 120], [350, 296], [312, 316], [352, 408], [392, 462], [120, 462], [160, 408], [200, 316], [162, 296]],
      king:   [[234, 30], [278, 30], [278, 68], [316, 68], [316, 110], [278, 110], [278, 176], [350, 140], [420, 196], [342, 306], [316, 320], [354, 408], [394, 462], [118, 462], [158, 408], [196, 320], [170, 306], [92, 196], [162, 140], [234, 176], [234, 110], [196, 110], [196, 68], [234, 68]]
    };
    const pts = shapes[type], outline = poly(pts), core = [244, 300];
    x.save();
    x.clip(outline);
    pts.forEach((p, i) => {
      const q = pts[(i + 1) % pts.length];
      const base = white ? 74 : 34;
      const light = base + [18, -6, 8, -16, 0, 14, -10][i % 7];
      const face = poly([core, p, q]);
      fillWith(`hsl(${hue} 80% ${light}%)`, face);
      x.strokeStyle = "#ffffff66";
      x.lineWidth = 3;
      x.stroke(face);
    });
    fillWith("#ffffff55", poly([[150, 0], [215, 0], [120, 512], [70, 512]]));
    x.restore();
    x.strokeStyle = `hsl(${hue} 70% ${white ? 26 : 82}%)`;
    x.lineWidth = 8;
    x.stroke(outline);
  }

  /* --- Engraved coin --- */
  function coin() {
    const metal = x.createLinearGradient(80, 60, 430, 460);
    (white ? ["#fff6c9", "#e0b64b", "#8f6a16"] : ["#c9ced6", "#59606c", "#1d2027"])
      .forEach((c, i) => metal.addColorStop(i / 2, c));
    fillWith(white ? "#6d5010" : "#0d0f13", dot(256, 272, 220));   // coin thickness
    fillWith(metal, dot(256, 248, 220));
    x.strokeStyle = white ? "#7a5a12" : "#aab1bd";
    x.lineWidth = 8;
    x.stroke(dot(256, 248, 184));
    const icons = {
      pawn:   "M256 140 a44 44 0 1 0 .1 0 M222 228 H290 M240 228 L196 340 H316 L272 228",
      rook:   "M176 130 V194 H336 V130 M229 130 V166 M283 130 V166 M204 194 V340 M308 194 V340 M168 340 H344",
      knight: "M196 340 C196 280 250 260 272 222 L188 260 L160 220 L228 150 L232 108 L272 140 C340 150 372 240 336 340 Z M250 180 h2",
      bishop: "M256 108 C336 180 340 270 256 298 C172 270 176 180 256 108 Z M280 164 L236 224 M188 342 H324 M256 298 V342",
      queen:  "M164 164 L204 300 H308 L348 164 L292 232 L256 128 L220 232 Z M188 342 H324",
      king:   "M256 92 V196 M214 130 H298 M256 196 C190 150 130 220 204 304 H308 C382 220 322 150 256 196 M188 346 H324"
    };
    x.lineWidth = 22;
    x.strokeStyle = white ? "#ffffffaa" : "#000000aa";   // engraving effect
    x.translate(0, 6);
    x.stroke(P(icons[type]));
    x.translate(0, -6);
    x.strokeStyle = white ? "#4a3508" : "#f1f3f7";
    x.stroke(P(icons[type]));
  }

  x.clearRect(0, 0, canvas.width, canvas.height);
  x.save();
  x.scale(canvas.width / 512, canvas.height / 512);
  x.lineJoin = x.lineCap = "round";
  ({ modern: classic, wood: classic, pixel, geometric, crystal, coin })[skin]();
  x.restore();
}

/* ---------- Board textures (copied into the board script) ---------- */
function drawBoard(canvas, board) {
  const x = canvas.getContext("2d"), s = canvas.width / 8;
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
    const dark = (r + c) % 2, left = c * s, top = r * s;
    x.save();
    x.beginPath();
    x.rect(left, top, s, s);
    x.clip();
    x.fillStyle = dark ? board.dark : board.light;
    x.fill();
    const tone = () => rnd() > 0.5 ? "#ffffff" : "#000000";
    if (board.texture === "felt") {              // fabric fibres
      for (let i = 0; i < 700; i++) {
        x.globalAlpha = 0.13;
        x.fillStyle = tone();
        x.fillRect(left + rnd() * s, top + rnd() * s, 1 + rnd() * 2, 1 + rnd() * 2);
      }
    } else if (board.texture === "wood") {       // wood grain, alternating direction
      x.translate(left + s / 2, top + s / 2);
      if (dark) x.rotate(Math.PI / 2);
      for (let y = -s / 2; y < s / 2; y += 3 + rnd() * 5) {
        x.globalAlpha = 0.1 + rnd() * 0.22;
        x.strokeStyle = "#4a2508";
        x.lineWidth = 0.6 + rnd() * 2;
        x.beginPath();
        x.moveTo(-s / 2, y);
        x.bezierCurveTo(-s / 6, y + rnd() * 10 - 5, s / 6, y + rnd() * 10 - 5, s / 2, y);
        x.stroke();
      }
    } else if (board.texture === "marble") {     // marble veins
      for (let i = 0; i < 6; i++) {
        let px = left + rnd() * s, py = top;
        x.globalAlpha = 0.2 + rnd() * 0.3;
        x.strokeStyle = dark ? "#e8f1f8" : "#66788a";
        x.lineWidth = 0.5 + rnd() * 1.8;
        x.beginPath();
        x.moveTo(px, py);
        while (py < top + s) {
          px += rnd() * 22 - 9;
          py += 4 + rnd() * 10;
          x.lineTo(px, py);
        }
        x.stroke();
      }
    } else {                                     // speckled stone
      for (let i = 0; i < 220; i++) {
        x.globalAlpha = 0.08 + rnd() * 0.2;
        x.fillStyle = tone();
        x.beginPath();
        x.arc(left + rnd() * s, top + rnd() * s, 0.5 + rnd() * rnd() * 5, 0, 7);
        x.fill();
      }
    }
    x.restore();
    x.strokeStyle = "#00000033";
    x.strokeRect(left + 0.5, top + 0.5, s - 1, s - 1);
  }
}

/* ---------- Wooden sound effects (generated by code, no audio files) ----------
   Self-contained because it is copied into the board script. */
function makeSound(name, rate = 44100, seed = 11) {
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647 * 2 - 1;
  const out = new Float32Array(Math.round(rate * 1.4));
  let end = 0;

  // crisp clack: many very short resonances, so it sounds like hard wood, not a note
  function hit(at, pitch, volume, ring) {
    const start = Math.round(at * rate), length = Math.round(0.12 * rate);
    const tune = pitch / 520, sustain = 0.009 * ring / 0.014, soft = 0.0003;
    const low = 380 * tune, high = Math.min(5200 * tune, rate * 0.45);
    const smooth = 1 - Math.exp(-1 / (rate * 0.00007));
    const impact = new Float32Array(length);
    let noise = 0, body = 0;
    for (let i = 0; i < length; i++) {
      const t = i / rate;
      noise += smooth * (rnd() - noise);
      impact[i] = noise * Math.exp(-t / soft) * Math.min(1, t / (soft * 0.3));
    }
    const mix = new Float32Array(length);
    for (let m = 0; m < 28; m++) {
      const freq = low * Math.pow(high / low, (rnd() + 1) / 2);
      const w = 2 * Math.PI * freq / rate;
      const tau = sustain * Math.sqrt(low / freq) * (1 + rnd() * 0.5);
      const r = Math.exp(-1 / (tau * rate));
      const gain = (0.8 + rnd() * 0.5) * Math.sin(w) * 0.35;
      let y1 = 0, y2 = 0;
      for (let i = 0; i < length; i++) {
        const y = impact[i] * gain + 2 * r * Math.cos(w) * y1 - r * r * y2;
        y2 = y1;
        y1 = y;
        mix[i] += y;
      }
    }
    const dull = 1 - Math.exp(-2 * Math.PI * 190 / rate);
    for (let i = 0; i < length && start + i < out.length; i++) {
      const t = i / rate;
      body += dull * (rnd() - body);                 // the board's low thud
      out[start + i] += volume * (mix[i] + impact[i] * 0.6 +
        body * 0.875 * Math.exp(-t / 0.018) * Math.min(1, t / 0.002));
      end = Math.max(end, start + i + 1);
    }
  }
  // a piece landing: the main contact, then a very quick second touch
  const place = (at, pitch = 520, volume = 1, ring = 0.014) => {
    hit(at, pitch, volume, ring);
    hit(at + 0.012, pitch, volume * 0.18, ring);
  };

  const recipes = {
    select:    () => hit(0, 1150, 0.5, 0.006),
    move:      () => place(0),
    capture:   () => { hit(0, 520, 0.9, 0.014); hit(0.035, 520, 0.5, 0.014); hit(0.095, 520, 1, 0.014); },
    castle:    () => { place(0, 500, 0.85); place(0.17, 560); },
    check:     () => { place(0, 640); place(0.095, 760, 0.8); },
    checkmate: () => { place(0, 520, 0.7); place(0.14, 430, 0.85); place(0.36, 250, 1.3, 0.035); },
    promote:   () => { hit(0, 700, 0.5, 0.01); hit(0.09, 860, 0.6, 0.01); hit(0.17, 1040, 0.7, 0.01); place(0.28, 480, 1, 0.022); },
    start:     () => [520, 610, 470, 680, 430].forEach((f, i) => place(i * 0.095 + rnd() * 0.012, f, 0.6 + i * 0.09)),
    draw:      () => { place(0, 380, 0.8, 0.02); place(0.3, 380, 0.65, 0.02); },
    illegal:   () => { hit(0, 210, 0.9, 0.008); hit(0.1, 200, 0.9, 0.008); }
  };
  recipes[name]();

  const sound = out.slice(0, end);
  const peak = sound.reduce((max, v) => Math.max(max, Math.abs(v)), 0);
  return sound.map((v, i) => v / peak * 0.85 * Math.min(1, (end - i) / (rate * 0.01)));
}

let audio;
function playSound(name) {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  audio = audio || new Context();
  audio.resume();
  // a new seed each time, so no two plays sound exactly alike
  const data = makeSound(name, audio.sampleRate, 1 + Math.floor(Math.random() * 100000));
  const buffer = audio.createBuffer(1, data.length, audio.sampleRate);
  buffer.getChannelData(0).set(data);
  const source = audio.createBufferSource();
  source.buffer = buffer;
  source.connect(audio.destination);
  source.start();
}

/* ---------- Boards ---------- */
const BOARDS = [
  { id: "green", name: "Green Felt", light: "#ebecd0", dark: "#779556", texture: "felt" },
  { id: "wood", name: "Real Wood", light: "#e8c995", dark: "#9c6b41", texture: "wood" },
  { id: "marble", name: "Blue Marble", light: "#e4e8ea", dark: "#5f7f9b", texture: "marble" },
  { id: "stone", name: "Purple Stone", light: "#d8d2df", dark: "#776590", texture: "stone" }
];
/* ---------- Chess rules (copied into the board script) ---------- */
function chessRules() {
  const BACK = ["rook", "knight", "bishop", "queen", "king", "bishop", "knight", "rook"];
  const LINES = [[1, 0], [-1, 0], [0, 1], [0, -1]], DIAGONALS = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const JUMPS = [[2, 1], [2, -1], [-2, 1], [-2, -1], [1, 2], [1, -2], [-1, 2], [-1, -2]];
  const inside = (r, c) => r >= 0 && r < 8 && c >= 0 && c < 8;
  const other = side => side === "white" ? "black" : "white";

  const newGame = () => ({
    board: Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => {
      const type = r === 0 || r === 7 ? BACK[c] : r === 1 || r === 6 ? "pawn" : null;
      return type ? { type, side: r < 2 ? "black" : "white" } : null;
    })),
    turn: "white",
    castle: { white: { k: true, q: true }, black: { k: true, q: true } },
    ep: null,       // square that can be captured en passant
    quiet: 0        // half moves without a capture or pawn move
  });

  function attacked(board, r, c, by) {
    const is = (y, x, ...types) =>
      inside(y, x) && board[y][x] && board[y][x].side === by && types.includes(board[y][x].type);
    const back = by === "white" ? 1 : -1;
    if (is(r + back, c - 1, "pawn") || is(r + back, c + 1, "pawn")) return true;
    if (JUMPS.some(([y, x]) => is(r + y, c + x, "knight"))) return true;
    if ([...LINES, ...DIAGONALS].some(([y, x]) => is(r + y, c + x, "king"))) return true;
    for (const [directions, type] of [[LINES, "rook"], [DIAGONALS, "bishop"]])
      for (const [y, x] of directions) {
        let i = r + y, j = c + x;
        while (inside(i, j) && !board[i][j]) { i += y; j += x; }
        if (is(i, j, type, "queen")) return true;
      }
    return false;
  }

  function inCheck(state, side) {
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      const p = state.board[r][c];
      if (p && p.type === "king" && p.side === side) return attacked(state.board, r, c, other(side));
    }
    return false;
  }

  function candidates(state, r, c) {
    const { board } = state, piece = board[r][c], moves = [];
    const add = (to, flag) => moves.push({ from: [r, c], to, flag });
    const enemy = (y, x) => board[y][x] && board[y][x].side !== piece.side;
    if (piece.type === "pawn") {
      const step = piece.side === "white" ? -1 : 1, y = r + step;
      const last = piece.side === "white" ? 0 : 7, home = piece.side === "white" ? 6 : 1;
      if (inside(y, c) && !board[y][c]) {
        add([y, c], y === last ? "promote" : null);
        if (r === home && !board[y + step][c]) add([y + step, c], "double");
      }
      for (const x of [c - 1, c + 1]) {
        if (!inside(y, x)) continue;
        if (enemy(y, x)) add([y, x], y === last ? "promote" : null);
        else if (state.ep && state.ep[0] === y && state.ep[1] === x) add([y, x], "ep");
      }
      return moves;
    }
    const directions = { knight: JUMPS, bishop: DIAGONALS, rook: LINES }[piece.type] || [...LINES, ...DIAGONALS];
    const slides = ["bishop", "rook", "queen"].includes(piece.type);
    for (const [y, x] of directions) {
      let i = r + y, j = c + x;
      while (inside(i, j)) {
        if (!board[i][j]) add([i, j], null);
        else { if (enemy(i, j)) add([i, j], null); break; }
        if (!slides) break;
        i += y; j += x;
      }
    }
    const row = piece.side === "white" ? 7 : 0, them = other(piece.side);
    if (piece.type === "king" && r === row && c === 4 && !attacked(board, row, 4, them)) {
      const rights = state.castle[piece.side];
      const rook = x => board[row][x] && board[row][x].type === "rook" && board[row][x].side === piece.side;
      const safe = (...cols) => cols.every(x => !board[row][x] && !attacked(board, row, x, them));
      if (rights.k && rook(7) && safe(5, 6)) add([row, 6], "castle");
      if (rights.q && rook(0) && !board[row][1] && safe(3, 2)) add([row, 2], "castle");
    }
    return moves;
  }

  // returns a new state, the old one is not changed
  function play(state, move, promotion = "queen") {
    const board = state.board.map(row => row.slice());
    const [r, c] = move.from, [y, x] = move.to, piece = board[r][c];
    const captured = board[y][x] || (move.flag === "ep" ? board[r][x] : null);
    board[y][x] = move.flag === "promote" ? { type: promotion, side: piece.side } : piece;
    board[r][c] = null;
    if (move.flag === "ep") board[r][x] = null;
    if (move.flag === "castle") {
      const from = x === 6 ? 7 : 0, to = x === 6 ? 5 : 3;
      board[r][to] = board[r][from];
      board[r][from] = null;
    }
    const castle = { white: { ...state.castle.white }, black: { ...state.castle.black } };
    for (const [i, j] of [move.from, move.to]) {
      const side = i === 7 ? "white" : i === 0 ? "black" : null;
      if (!side) continue;
      if (j === 4 || j === 7) castle[side].k = false;
      if (j === 4 || j === 0) castle[side].q = false;
    }
    return {
      board, castle, captured,
      turn: other(state.turn),
      ep: move.flag === "double" ? [(r + y) / 2, c] : null,
      quiet: captured || piece.type === "pawn" ? 0 : state.quiet + 1
    };
  }

  const legalMoves = (state, r, c) =>
    candidates(state, r, c).filter(move => !inCheck(play(state, move), state.board[r][c].side));

  const hasMove = state => state.board.some((row, r) =>
    row.some((p, c) => p && p.side === state.turn && legalMoves(state, r, c).length > 0));

  // K vs K, K+minor vs K, or only bishops on one square colour
  function deadPosition(board) {
    const rest = [];
    board.forEach((row, r) => row.forEach((p, c) => {
      if (p && p.type !== "king") rest.push({ type: p.type, shade: (r + c) % 2 });
    }));
    if (rest.length === 0) return true;
    if (rest.length === 1) return rest[0].type === "bishop" || rest[0].type === "knight";
    return rest.every(p => p.type === "bishop" && p.shade === rest[0].shade);
  }

  return { newGame, inCheck, candidates, legalMoves, play, hasMove, deadPosition };
}

/* ---------- Board page logic (copied into the board script) ---------- */
function runBoard() {
  const boardEl = document.getElementById("board");
  const statusEl = document.getElementById("status");
  const picker = document.getElementById("promotion");
  const loaded = window.FCMPA_PIECES;      // used by the FCMPA Playtest page
  const connected = PIECES_PATH !== "" || Boolean(loaded);
  const botSide = window.FCMPA_BOT_SIDE || BOT_SIDE;
  const botTurn = () => LEGAL_MOVES && connected && window.FCMPA_BOT && !over && state.turn === botSide;
  let timer;
  const imageFor = piece => loaded ? loaded[piece.side + "_" + piece.type]
    : PIECES_PATH + "fcmpa_" + PIECE_STYLE + "_" + piece.side + "_" + piece.type + ".png";
  const name = side => side === "white" ? "White" : "Black";
  let state, selected, targets, last, over, seen;

  const key = s => JSON.stringify([s.board, s.turn, s.castle, s.ep]);

  function reset() {
    state = Rules.newGame();
    selected = last = null;
    targets = [];
    over = false;
    seen = { [key(state)]: 1 };
    picker.hidden = true;
    if (!connected) state.board = state.board.map(row => row.map(() => null));
    statusEl.textContent = connected ? "White to move"
      : "Empty board. Set PIECES_PATH in script.js to connect your piece images.";
    render();
    askBot();
  }

  // waits a moment so the screen updates, then lets the bot move
  function askBot() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (!botTurn()) return;
      const move = window.FCMPA_BOT.choose(state, Rules);
      if (move) commit(move, move.flag === "promote" ? "queen" : undefined);
    }, 450);
  }

  function image(piece) {
    const img = document.createElement("img");
    img.src = imageFor(piece);
    img.alt = "";
    img.onerror = () => statusEl.textContent = "Image not found: " + imageFor(piece);
    return img;
  }

  function render() {
    boardEl.replaceChildren();
    const check = LEGAL_MOVES && connected && Rules.inCheck(state, state.turn);
    state.board.forEach((row, r) => row.forEach((piece, c) => {
      const square = document.createElement("button");
      const at = p => p && p[0] === r && p[1] === c;
      const classes = ["square"];
      if (at(selected)) classes.push("selected");
      if (last && (at(last.from) || at(last.to))) classes.push("last");
      if (check && piece && piece.type === "king" && piece.side === state.turn) classes.push("check");
      if (targets.some(move => at(move.to))) classes.push(piece ? "take" : "hint");
      square.className = classes.join(" ");
      square.setAttribute("aria-label", "abcdefgh"[c] + (8 - r) + (piece ? " " + piece.side + " " + piece.type : ""));
      if (piece) square.appendChild(image(piece));
      square.onclick = () => click(r, c);
      boardEl.appendChild(square);
    }));
  }

  function click(r, c) {
    if (!connected || over || !picker.hidden || botTurn()) return;
    const piece = state.board[r][c];
    const own = piece && (LEGAL_MOVES ? piece.side === state.turn
      : selected && piece.side === state.board[selected[0]][selected[1]].side);
    if (selected && selected[0] === r && selected[1] === c) {
      selected = null;
      targets = [];
    } else if (selected && !own) {
      const move = LEGAL_MOVES ? targets.find(m => m.to[0] === r && m.to[1] === c)
        : { from: selected, to: [r, c], flag: null };
      if (!move) return playSound("illegal");
      if (move.flag === "promote") return askPromotion(move);
      return commit(move);
    } else if (piece && (!LEGAL_MOVES || own)) {
      selected = [r, c];
      targets = LEGAL_MOVES ? Rules.legalMoves(state, r, c) : [];
      playSound("select");
    } else if (piece) {
      return playSound("illegal");
    }
    render();
  }

  function askPromotion(move) {
    picker.replaceChildren(...["queen", "rook", "bishop", "knight"].map(type => {
      const button = document.createElement("button");
      button.setAttribute("aria-label", "Promote to " + type);
      button.appendChild(image({ type, side: state.turn }));
      button.onclick = () => { picker.hidden = true; commit(move, type); };
      return button;
    }));
    picker.hidden = false;
  }

  function commit(move, promotion) {
    state = Rules.play(state, move, promotion);
    last = move;
    selected = null;
    targets = [];
    let sound = move.flag === "castle" ? "castle" : promotion ? "promote" : state.captured ? "capture" : "move";
    if (LEGAL_MOVES) {
      const position = key(state);
      seen[position] = (seen[position] || 0) + 1;
      const check = Rules.inCheck(state, state.turn);
      let text = name(state.turn) + " to move" + (check ? " - check!" : "");
      if (!Rules.hasMove(state)) {
        over = true;
        sound = check ? "checkmate" : "draw";
        text = check ? "Checkmate! " + name(state.turn === "white" ? "black" : "white") + " wins"
          : "Draw by stalemate";
      } else if (state.quiet >= 100 || seen[position] >= 3 || Rules.deadPosition(state.board)) {
        over = true;
        sound = "draw";
        text = "Draw";
      } else if (check) sound = "check";
      statusEl.textContent = text;
    } else statusEl.textContent = "Free move mode";
    playSound(sound);
    render();
    askBot();
  }

  document.getElementById("restart").onclick = () => { reset(); playSound("start"); };
  const texture = document.createElement("canvas");
  texture.width = texture.height = 960;
  drawBoard(texture, BOARD);
  boardEl.style.backgroundImage = "url(" + texture.toDataURL() + ")";
  reset();
}

/* ---------- Chess bots (each download is one self-contained file) ---------- */
function makeBot(info) {
  const VALUE = { pawn: 100, knight: 320, bishop: 330, rook: 500, queen: 900, king: 0 };
  let Rules, deadline;

  function moves(state, capturesOnly) {
    const list = [];
    state.board.forEach((row, r) => row.forEach((piece, c) => {
      if (!piece || piece.side !== state.turn) return;
      for (const move of Rules.candidates(state, r, c)) {
        const target = state.board[move.to[0]][move.to[1]];
        const gain = target ? VALUE[target.type] : move.flag === "ep" ? 100 : 0;
        if (capturesOnly && !gain && move.flag !== "promote") continue;
        const order = (gain ? gain * 10 - VALUE[piece.type] / 10 : 0) + (move.flag === "promote" ? 8000 : 0);
        list.push({ move, gain, order });
      }
    }));
    return list.sort((a, b) => b.order - a.order);
  }

  // plays a move, or returns null if it leaves the king in check
  function tryMove(state, move) {
    const next = Rules.play(state, move);
    return Rules.inCheck(next, state.turn) ? null : next;
  }

  // score from the point of view of the side to move
  function evaluate(state) {
    let score = 0, material = 0;
    state.board.forEach(row => row.forEach(p => { if (p) material += VALUE[p.type]; }));
    state.board.forEach((row, r) => row.forEach((p, c) => {
      if (!p) return;
      let v = VALUE[p.type];
      if (info.level >= 4) {
        const centre = 7 - Math.abs(3.5 - r) - Math.abs(3.5 - c);
        const forward = p.side === "white" ? 6 - r : r - 1;
        if (p.type === "knight" || p.type === "bishop") v += centre * 7;
        else if (p.type === "pawn") v += forward * 6 + centre * 3;
        else if (p.type === "queen") v += centre * 2;
        else if (p.type === "king") v += material > 3000 ? forward < 0 ? 20 - Math.abs(3.5 - c) * -8 : -forward * 15 : centre * 10;
      }
      score += p.side === state.turn ? v : -v;
    }));
    return score;
  }

  function quiet(state, alpha, beta, depth) {
    const stand = evaluate(state);
    if (stand >= beta || depth === 0) return stand;
    alpha = Math.max(alpha, stand);
    for (const { move } of moves(state, true)) {
      const next = tryMove(state, move);
      if (!next) continue;
      const score = -quiet(next, -beta, -alpha, depth - 1);
      if (score >= beta) return score;
      alpha = Math.max(alpha, score);
    }
    return alpha;
  }

  function search(state, depth, alpha, beta, ply) {
    if (deadline && Date.now() > deadline) throw "time";
    if (state.quiet >= 100) return 0;
    if (depth === 0) return info.level >= 4 ? quiet(state, alpha, beta, 4) : evaluate(state);
    let legal = 0;
    for (const { move } of moves(state)) {
      const next = tryMove(state, move);
      if (!next) continue;
      legal++;
      const score = -search(next, depth - 1, -beta, -alpha, ply + 1);
      if (score >= beta) return score;
      alpha = Math.max(alpha, score);
    }
    if (!legal) return Rules.inCheck(state, state.turn) ? -100000 + ply : 0;
    return alpha;
  }

  function choose(state, rules) {
    Rules = rules;
    deadline = 0;
    const root = moves(state).filter(m => tryMove(state, m.move));
    if (!root.length) return null;
    root.sort(() => Math.random() - 0.5);
    const mates = m => {
      const next = tryMove(state, m.move);
      return Rules.inCheck(next, next.turn) && !Rules.hasMove(next);
    };
    if (info.level === 1) return root[0].move;
    if (info.level === 2)
      return (root.find(mates) || root.slice().sort((a, b) => b.gain - a.gain)[0]).move;

    let best = root[0].move;
    const maxDepth = info.level === 3 ? 2 : info.level === 4 ? 3 : 6;
    const started = Date.now();
    for (let depth = info.level === 5 ? 1 : maxDepth; depth <= maxDepth; depth++) {
      // Titan searches deeper until its time is up
      deadline = info.level === 5 && depth > 2 ? started + 2000 : 0;
      try {
        let alpha = -1000000, found = best;
        const ordered = [...root].sort((a, b) => (b.move === best) - (a.move === best) || b.order - a.order);
        for (const { move } of ordered) {
          const score = -search(tryMove(state, move), depth - 1, -1000000, -alpha, 1);
          if (score > alpha) { alpha = score; found = move; }
        }
        best = found;
        if (alpha > 90000) break;
      } catch (error) {
        if (error !== "time") throw error;
        break;
      }
    }
    return best;
  }

  return { ...info, choose };
}

const BOTS = [
  { id: "pebble", name: "Pebble", version: "1.0", level: 1, style: "Beginner", about: "Plays any legal move at random." },
  { id: "hunter", name: "Hunter", version: "2.0", level: 2, style: "Aggressive", about: "Grabs the biggest piece it can, even if it gets taken back." },
  { id: "guard", name: "Guard", version: "3.0", level: 3, style: "Careful", about: "Looks 2 moves ahead and counts material." },
  { id: "scholar", name: "Scholar", version: "4.0", level: 4, style: "Positional", about: "Looks 3 moves ahead, likes the centre and finishes captures." },
  { id: "titan", name: "Titan", version: "5.0", level: 5, style: "Strongest", about: "Searches as deep as it can in about 2 seconds." }
];
const botFile = bot => `// FCMPA Bot: ${bot.name} v${bot.version}
// Use it: save as "bot.js" next to the board's index.html,
// or paste this whole file at the bottom of the board's script.js
window.FCMPA_BOT = (${makeBot.toString()})(${JSON.stringify(bot)});
`;

/* Builds the 3 files for one board */
function boardFiles(board) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FCMPA - ${board.name} Board</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <p id="status"></p>
  <div id="wrap">
    <div id="board"></div>
    <div id="promotion" hidden></div>
  </div>
  <button type="button" id="restart">New game</button>
  <script src="bot.js"><\/script>
  <script src="script.js"><\/script>
</body>
</html>
`;
  const css = `* { box-sizing: border-box; margin: 0; padding: 0; }
[hidden] { display: none !important; }
body { min-height: 100vh; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 14px; padding: 12px; background: #161617; color: #f2f1ed; font-family: system-ui, sans-serif; text-align: center; }
#wrap { position: relative; width: min(100%, 80vh, 640px); }
#board { width: 100%; aspect-ratio: 1; display: grid; grid-template: repeat(8, minmax(0, 1fr)) / repeat(8, minmax(0, 1fr)); background-size: 100% 100%; }
.square { position: relative; background: transparent; border: 0; min-width: 0; min-height: 0; cursor: pointer; }
.square img { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.last { background: #f6d74355; }
.selected { background: #f6d74399; }
.check { background: #e5484dbb; }
.hint::after { content: ""; position: absolute; inset: 36%; border-radius: 50%; background: #00000055; }
.take::after { content: ""; position: absolute; inset: 4%; border-radius: 50%; border: 4px solid #00000055; }
#promotion { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; gap: 8px; background: #000000aa; }
#promotion button { width: 20%; aspect-ratio: 1; background: #d8d6cf; border: 0; border-radius: 12px; }
#promotion img { width: 100%; height: 100%; }
#restart { font: inherit; padding: 12px 24px; border-radius: 99px; border: 0; background: #f2f1ed; color: #161617; }
`;
  const js = `"use strict";
// FCMPA - ${board.name} Board

/* ===== SETTINGS ===== */

// CONNECT PIECE IMAGES
// 1. On the FCMPA website, download the pieces (.zip) and unzip them
//    into a folder named "pieces" next to index.html
// 2. Change the line below to: const PIECES_PATH = "pieces/";
const PIECES_PATH = "";          // "" = empty board
const PIECE_STYLE = "modern";    // modern, wood, pixel, geometric, crystal, coin

// LEGAL MOVES: true = real chess rules, false = move pieces freely
const LEGAL_MOVES = true;

// BOT: save a bot file as "bot.js" next to index.html (needs LEGAL_MOVES = true)
const BOT_SIDE = "black";        // the colour the bot plays

/* ===== CODE ===== */

const BOARD = ${JSON.stringify(board)};

${drawBoard.toString()}

${makeSound.toString()}

let audio;
${playSound.toString()}

const Rules = (${chessRules.toString()})();

(${runBoard.toString()})();
`;
  return [["index.html", html], ["style.css", css], ["script.js", js]];
}

/* ---------- Download & ZIP ---------- */
function save(blob, name) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
const toBytes = canvas => new Promise((ok, fail) => canvas.toBlob(
  b => b ? b.arrayBuffer().then(a => ok(new Uint8Array(a)), fail) : fail(new Error("PNG export failed")), "image/png"));

function crc32(bytes) {
  let c = 0xffffffff;
  for (const byte of bytes) {
    c ^= byte;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  }
  return (c ^ 0xffffffff) >>> 0;
}
const record = fields => new Uint8Array(fields.flatMap(([v, n]) =>
  Array.from({ length: n }, (_, i) => (v >>> (8 * i)) & 255)));

function makeZip(files) {
  const body = [], dir = [];
  let offset = 0, dirSize = 0;
  for (const [name, content] of files) {
    const id = new TextEncoder().encode(name);
    const data = typeof content === "string" ? new TextEncoder().encode(content) : content;
    const common = [[20, 2], [0, 2], [0, 2], [0, 2], [0x21, 2],
      [crc32(data), 4], [data.length, 4], [data.length, 4], [id.length, 2], [0, 2]];
    const local = record([[0x04034b50, 4], ...common]);
    const central = record([[0x02014b50, 4], [20, 2], ...common,
      [0, 2], [0, 2], [0, 2], [0, 4], [offset, 4]]);
    body.push(local, id, data);
    dir.push(central, id);
    offset += local.length + id.length + data.length;
    dirSize += central.length + id.length;
  }
  const end = record([[0x06054b50, 4], [0, 4], [files.length, 2], [files.length, 2],
    [dirSize, 4], [offset, 4], [0, 2]]);
  return new Blob([...body, ...dir, end], { type: "application/zip" });
}

/* ---------- Interface ---------- */
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
const button = (text, onclick) => el("button", { type: "button", textContent: text, onclick });

function show(view) {
  document.querySelectorAll(".view").forEach(v => v.hidden = v.id !== view);
  window.scrollTo(0, 0);
}
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => show(b.dataset.go));

/* Pieces */
const TYPES = [["king", "King"], ["queen", "Queen"], ["rook", "Rook"],
  ["bishop", "Bishop"], ["knight", "Knight"], ["pawn", "Pawn"]];
let skin = "modern";
const pieces = [];

for (const [type, label] of TYPES) {
  const pair = el("div", { className: "pair" });
  for (const [side, sideName] of [["white", "White"], ["black", "Black"]]) {
    const canvas = el("canvas", { width: 512, height: 512 });
    canvas.setAttribute("aria-label", `${label} ${sideName}`);
    const item = { canvas, type, side };
    pieces.push(item);
    pair.append(el("div", {}, canvas, el("span", { textContent: sideName }), button("⬇ Download PNG", async () =>
      save(new Blob([await toBytes(canvas)], { type: "image/png" }), `fcmpa_${skin}_${side}_${type}.png`))));
  }
  $("pieceList").append(el("article", { className: "card" }, el("h2", { textContent: label }), pair));
}
const renderPieces = () => pieces.forEach(p => drawPiece(p.canvas, p.type, p.side, skin));

document.querySelectorAll("[data-skin]").forEach(b => b.onclick = () => {
  skin = b.dataset.skin;
  document.querySelectorAll("[data-skin]").forEach(o => o.classList.toggle("on", o === b));
  renderPieces();
  pieces.forEach(p => replay(p.canvas, "pop"));
});

$("allPieces").onclick = async () => {
  const current = skin, files = [];
  for (const p of pieces) files.push([`fcmpa_${current}_${p.side}_${p.type}.png`, await toBytes(p.canvas)]);
  save(makeZip(files), `fcmpa_pieces_${current}.zip`);
};

/* Boards */
for (const board of BOARDS) {
  const canvas = el("canvas", { width: 640, height: 640 });
  canvas.setAttribute("aria-label", `${board.name} board`);
  drawBoard(canvas, board);
  const files = boardFiles(board);
  const image = button("⬇ Download Image (PNG)", async () =>
    save(new Blob([await toBytes(canvas)], { type: "image/png" }), `fcmpa_board_${board.id}.png`));
  image.className = "btn ghost";
  const row = el("div", { className: "row" });
  for (const [name, text] of files)
    row.append(button(`⬇ ${name}`, () => save(new Blob([text], { type: "text/plain" }), name)));
  $("boardList").append(el("article", { className: "card" },
    el("h2", { textContent: board.name }), canvas,
    el("small", { textContent: "Empty board. Connect your piece images in script.js. Legal moves included." }),
    el("button", { type: "button", className: "btn", textContent: "⬇ Download ZIP",
      onclick: () => save(makeZip(files), `fcmpa_board_${board.id}.zip`) }),
    image, el("small", { textContent: "Or download one file at a time:" }), row));
}

/* Sounds */
const SOUNDS = [["move", "Move"], ["capture", "Capture"], ["castle", "Castle"], ["check", "Check"],
  ["checkmate", "Checkmate"], ["promote", "Promotion"], ["start", "Game Start"], ["draw", "Draw"],
  ["illegal", "Illegal Move"], ["select", "Piece Select"]];

function toWav(name) {
  const rate = 44100, data = makeSound(name, rate);
  const view = new DataView(new ArrayBuffer(44 + data.length * 2));
  const text = (at, value) => [...value].forEach((ch, i) => view.setUint8(at + i, ch.charCodeAt(0)));
  text(0, "RIFF"); view.setUint32(4, 36 + data.length * 2, true); text(8, "WAVEfmt ");
  view.setUint32(16, 16, true); view.setUint16(20, 1, true); view.setUint16(22, 1, true);
  view.setUint32(24, rate, true); view.setUint32(28, rate * 2, true);
  view.setUint16(32, 2, true); view.setUint16(34, 16, true);
  text(36, "data"); view.setUint32(40, data.length * 2, true);
  data.forEach((v, i) => view.setInt16(44 + i * 2, Math.round(v * 32767), true));
  return new Uint8Array(view.buffer);
}

SOUNDS.forEach(([id, label], index) => {
  const row = el("div", { className: "sound" });
  const play = button("▶", () => { playSound(id); replay(row, "playing"); });
  play.className = "play";
  play.setAttribute("aria-label", `Play ${label}`);
  const get = button("⬇ Download WAV", () => save(new Blob([toWav(id)], { type: "audio/wav" }), `fcmpa_${id}.wav`));
  get.className = "get";
  row.style.animationDelay = `${index * 0.05}s`;
  row.append(play, el("b", { textContent: label }),
    el("span", { className: "wave" }, ...Array.from({ length: 5 }, () => el("i"))), get);
  $("soundList").append(row);
});
$("allSounds").onclick = () => save(makeZip(SOUNDS.map(([id]) => [`fcmpa_${id}.wav`, toWav(id)])), "fcmpa_sounds.zip");

/* Bots */
for (const bot of BOTS) {
  const download = button("⬇ Download Bot (.js)", () =>
    save(new Blob([botFile(bot)], { type: "text/javascript" }), `fcmpa_bot_${bot.id}_v${bot.version}.js`));
  download.className = "btn";
  const play = button("▶ Playtest", () => { $("botSelect").value = bot.id; show("playtest"); startTest(); });
  play.className = "btn ghost";
  $("botList").append(el("article", { className: "card" },
    el("h2", { textContent: `${bot.name} · v${bot.version}` }),
    el("div", { className: "stars", textContent: "●".repeat(bot.level) + "○".repeat(5 - bot.level) + "  " + bot.style }),
    el("p", { textContent: bot.about }), play, download));
}
$("allBots").onclick = () => save(makeZip(BOTS.map(bot =>
  [`fcmpa_bot_${bot.id}_v${bot.version}.js`, botFile(bot)])), "fcmpa_bots.zip");

/* Playtest: runs a board script inside a sandboxed frame */
for (const board of BOARDS) $("boardSelect").append(new Option(board.name, board.id));
for (const tab of document.querySelectorAll("[data-skin]")) $("styleSelect").append(new Option(tab.textContent, tab.dataset.skin));
for (const bot of BOTS) $("botSelect").append(new Option(`${bot.name} v${bot.version}`, bot.id));
$("botSelect").append(new Option("My bot file", "custom"));
$("botSelect").value = "guard";

const readFile = async input => input.files[0] ? input.files[0].text() : null;
const inline = code => "<script>\n" + code.replace(/<\/script/gi, "<\\/script") + "\n<\/script>";

async function startTest() {
  const note = $("testNote");
  const board = BOARDS.find(b => b.id === $("boardSelect").value);
  const [, css, builtIn] = boardFiles(board).map(file => file[1]);
  const uploaded = await readFile($("scriptFile"));
  if (uploaded && !uploaded.includes("FCMPA_PIECES")) {
    note.textContent = "That script cannot be tested. Load a board script.js downloaded from this version of FCMPA.";
    return;
  }
  const choice = $("botSelect").value;
  const bot = choice === "custom" ? await readFile($("botFileInput"))
    : choice ? botFile(BOTS.find(b => b.id === choice)) : "";
  if (bot === null) {
    note.textContent = "Choose your bot file first.";
    return;
  }
  const canvas = el("canvas", { width: 256, height: 256 });
  const images = {};
  for (const side of ["white", "black"]) for (const [type] of TYPES) {
    drawPiece(canvas, type, side, $("styleSelect").value);
    images[`${side}_${type}`] = canvas.toDataURL();
  }
  const setup = `window.FCMPA_PIECES = ${JSON.stringify(images)};
window.FCMPA_BOT_SIDE = "${$("sideSelect").value === "white" ? "black" : "white"}";
window.onerror = message => { const s = document.getElementById("status"); if (s) s.textContent = "Script error: " + message; };`;
  note.textContent = uploaded ? "Testing your script." : "Testing the built-in " + board.name + " board.";
  $("frame").srcdoc = '<!DOCTYPE html><meta charset="UTF-8"><style>' + css + "body{min-height:0;justify-content:flex-start}#wrap{width:100%}</style>" +
    '<p id="status"></p><div id="wrap"><div id="board"></div><div id="promotion" hidden></div></div>' +
    '<button type="button" id="restart">New game</button>' +
    inline(setup) + (bot ? inline(bot) : "") + inline(uploaded || builtIn);
  $("frame").hidden = false;
}
$("startTest").onclick = startTest;
new ResizeObserver(() => $("frame").style.height = $("frame").clientWidth + 130 + "px").observe($("frame"));

/* ---------- Animation ---------- */
const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) {
    entry.target.classList.add("in");
    reveal.unobserve(entry.target);
  }
}), { threshold: 0.1 });
document.querySelectorAll(".card").forEach(card => reveal.observe(card));

const replay = (node, name) => {
  node.classList.remove(name);
  void node.offsetWidth;            // force the animation to restart
  node.classList.add(name);
};
document.addEventListener("click", e => {
  const target = e.target.closest(".btn, .row button, .pair button, .get");
  if (target) replay(target, "ok");
});

function startLoader(duration = 1800) {
  const start = performance.now();
  const tick = now => {
    const progress = Math.min(1, Math.max(0, (now - start) / duration));
    $("barFill").style.transform = `scaleX(${progress})`;
    $("percent").textContent = Math.round(progress * 100) + "%";
    if (progress < 1) return requestAnimationFrame(tick);
    $("loader").classList.add("done");
    show("menu");                   // menu animation starts after loading
  };
  requestAnimationFrame(tick);
}

renderPieces();
startLoader();
