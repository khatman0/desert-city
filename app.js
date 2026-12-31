(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // lib:three
  var require_three = __commonJS({
    "lib:three"(exports, module) {
      module.exports = window.LIB.THREE;
    }
  });

  // lib:@supabase/supabase-js
  var require_supabase_js = __commonJS({
    "lib:@supabase/supabase-js"(exports, module) {
      module.exports = window.LIB.supabase;
    }
  });

  // lib:three/examples/jsm/utils/BufferGeometryUtils.js
  var require_BufferGeometryUtils = __commonJS({
    "lib:three/examples/jsm/utils/BufferGeometryUtils.js"(exports, module) {
      module.exports = window.LIB.utils;
    }
  });

  // game.js
  var THREE5 = __toESM(require_three());

  // select.js
  var THREE4 = __toESM(require_three());

  // char.js
  var THREE2 = __toESM(require_three());

  // head.js
  var THREE = __toESM(require_three());
  var H = 0.305;
  var curve = (pts) => (y) => {
    if (y <= pts[0][0]) return pts[0][1];
    for (let i = 1; i < pts.length; i++) if (y <= pts[i][0]) {
      const [y0, a] = pts[i - 1], [y1, b] = pts[i], p = pts[i - 2]?.[1] ?? a, n = pts[i + 1]?.[1] ?? b;
      const t = (y - y0) / (y1 - y0);
      return 0.5 * (2 * a + (b - p) * t + (2 * p - 5 * a + 4 * b - n) * t * t + (3 * a - p - 3 * b + n) * t * t * t);
    }
    return pts[pts.length - 1][1];
  };
  var width = curve([[0, 0.024], [0.015, 0.048], [0.045, 0.066], [0.08, 0.078], [0.13, 0.087], [0.18, 0.092], [0.23, 0.093], [0.27, 0.08], [0.295, 0.052], [H, 4e-3]]);
  var front = curve([[0, 0.062], [0.018, 0.09], [0.045, 0.087], [0.075, 0.093], [0.1, 0.092], [0.15, 0.09], [0.19, 0.098], [0.23, 0.095], [0.27, 0.074], [0.295, 0.044], [H, 4e-3]]);
  var back = curve([[0, 0.01], [0.04, 0.04], [0.09, 0.075], [0.14, 0.103], [0.2, 0.115], [0.25, 0.106], [0.285, 0.075], [H, 4e-3]]);
  var g2 = (dx, dy, sx, sy) => Math.exp(-((dx / sx) ** 2) - (dy / sy) ** 2);
  var sm = (a, b, v) => {
    const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  function point(a, y, out = 0) {
    const s = Math.sin(a), c = Math.cos(a);
    let x = Math.sign(s) * Math.abs(s) ** 0.9 * (width(y) + out);
    let z = Math.sign(c) * Math.abs(c) ** 0.85 * ((c > 0 ? front(y) : back(y)) + out);
    if (c > 0) {
      const bridge = y > 0.112 ? 1 - sm(0.112, 0.178, y) : sm(0.096, 0.112, y);
      z += 0.027 * bridge * Math.exp(-((x / (95e-4 + 6e-3 * (1 - sm(0.11, 0.17, y)))) ** 2));
      for (const sx of [-1, 1]) {
        z += 6e-3 * g2(x - sx * 0.013, y - 0.113, 8e-3, 8e-3);
        z -= 0.011 * g2(x - sx * 0.036, y - 0.163, 0.019, 0.013);
        z += 4e-3 * g2(x - sx * 0.055, y - 0.128, 0.022, 0.02);
      }
      z += 5e-3 * g2(x, y - 0.072, 0.022, 8e-3);
      z -= 4e-3 * g2(x, y - 0.052, 0.02, 8e-3);
    }
    return [x, y, z];
  }
  var hairline = curve([[0, 0.252], [0.55, 0.249], [0.85, 0.232], [1.15, 0.2], [1.35, 0.185], [1.75, 0.178], [2.1, 0.1], [2.5, 0.065], [Math.PI, 0.058]]);
  var SKIN = [218, 165, 125];
  var HAIR = [34, 28, 27];
  var BEARD = [62, 44, 36];
  var LIP = [172, 104, 88];
  function paint() {
    const W = 1024, Hh = 512, cv2 = document.createElement("canvas");
    cv2.width = W;
    cv2.height = Hh;
    const ctx = cv2.getContext("2d"), img = ctx.createImageData(W, Hh);
    let seed2 = 3;
    const rnd2 = () => (seed2 = seed2 * 16807 % 2147483647) / 2147483647;
    for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) {
      const a = (i / (W - 1) - 0.5) * Math.PI * 2, y = (1 - j / (Hh - 1)) * H, A = Math.abs(a);
      const x = point(a, y)[0], X2 = Math.abs(x), face = 1 - sm(1.35, 1.6, A);
      let c = SKIN.slice();
      const mix2 = (col, t2) => {
        if (t2 > 0) c = c.map((v, k) => v + (col[k] - v) * Math.min(1, t2));
      };
      mix2([196, 128, 100], 0.35 * g2(X2 - 0.05, y - 0.115, 0.022, 0.022) * face);
      mix2([170, 115, 90], 0.45 * g2(X2 - 0.036, y - 0.167, 0.022, 0.012) * face);
      const top = 0.068 + 0.075 * sm(0.55, 1.35, A) + 0.045 * sm(1.3, 1.55, A);
      const beard = (1 - sm(top - 0.012, top + 6e-3, y)) * (1 - sm(1.55, 1.7, A));
      const tash = g2(X2 - 0.014, y - 0.089, 0.02, 65e-4) * face;
      const grain = 0.82 + rnd2() * 0.3;
      mix2(BEARD, beard * 0.82 * grain);
      mix2(BEARD, tash * 0.9 * grain);
      const lip = 1 - sm(0.7, 1.15, Math.hypot(x / 0.027, (y - 0.072) / 95e-4));
      mix2(LIP, lip * face);
      mix2([95, 52, 45], (1 - sm(0.6, 1.4, Math.abs(y - 0.0725 + 2 * x * x) / 16e-4)) * (1 - sm(0.022, 0.029, X2)) * face);
      if (face > 0.5) {
        mix2([120, 75, 58], 0.7 * g2(X2 - 9e-3, y - 0.104, 4e-3, 3e-3));
        const ex = X2 - 0.036, ey = y - 0.162;
        const eye = Math.hypot(ex / 0.017, ey / (72e-4 - 1e-3 * Math.sign(ey)));
        mix2([232, 226, 220], 1 - sm(0.85, 1.05, eye));
        if (eye < 1) {
          const r = Math.hypot(ex + 1e-3, ey);
          mix2([70, 42, 28], 1 - sm(58e-4, 72e-4, r));
          mix2([15, 10, 8], 1 - sm(26e-4, 35e-4, r));
        }
        if (Math.hypot(ex + 3e-3, ey - 25e-4) < 17e-4) c = [250, 250, 250];
        mix2([55, 32, 24], (1 - sm(0.6, 1.6, Math.abs(eye - 1.05) / 0.12)) * (ey > 0 ? 1 : 0.3));
        const brow = 0.188 + 7e-3 * Math.sin(sm(0.012, 0.064, X2) * 2.6) - 4e-3 * sm(0.045, 0.064, X2);
        mix2(HAIR, (1 - sm(0.6, 1.3, Math.abs(y - brow) / 52e-4)) * sm(0.01, 0.018, X2) * (1 - sm(0.056, 0.066, X2)));
      }
      mix2(HAIR, sm(-4e-3, 4e-3, y - hairline(A)));
      const o = (j * W + i) * 4;
      img.data.set([c[0], c[1], c[2], 255], o);
    }
    ctx.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(cv2);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }
  function shell(na, ny, lo, thick) {
    const pos = [], uv = [], idx = [];
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= na; i++) {
      const a = (i / na - 0.5) * Math.PI * 2, A = Math.abs(a), y0 = lo(A), y = y0 + (H - y0) * j / ny;
      const out = thick ? thick(A, y, j / ny) : 0, p = point(a, y, out);
      if (thick) p[1] += out * sm(0.22, 0.3, y) * 1.1;
      pos.push(...p);
      uv.push(i / na, y / H);
    }
    for (let j = 0; j < ny; j++) for (let i = 0; i < na; i++) {
      const k = j * (na + 1) + i;
      idx.push(k, k + 1, k + na + 2, k, k + na + 2, k + na + 1);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  var cache;
  function makeHead() {
    if (!cache) {
      const map2 = paint();
      cache = {
        skinGeo: shell(96, 88, () => 0),
        map: map2,
        face: new THREE.MeshLambertMaterial({ map: map2, emissiveMap: map2, emissive: 16777215, emissiveIntensity: 0.16 }),
        hairGeo: shell(48, 14, (A) => hairline(A) + 2e-3, (A, y, t) => sm(0, 0.22, t) * (6e-3 + 0.012 * sm(0.23, 0.29, y) * (1 - 0.35 * sm(1.6, 3, A)))),
        hair: new THREE.MeshLambertMaterial({ color: 2235419, flatShading: true, side: THREE.DoubleSide }),
        skin: new THREE.MeshLambertMaterial({ color: 14329213 })
      };
    }
    const g = new THREE.Group();
    g.add(new THREE.Mesh(cache.skinGeo, cache.face), new THREE.Mesh(cache.hairGeo, cache.hair));
    for (const s of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), cache.skin);
      ear.scale.set(9e-3, 0.029, 0.018);
      ear.position.set(s * (width(0.148) + 2e-3), 0.148, -0.012);
      ear.rotation.set(-0.15, s * 0.25, 0);
      g.add(ear);
    }
    return g;
  }

  // char.js
  var flat = (c) => new THREE2.MeshLambertMaterial({ color: c, flatShading: true });
  var M = {
    jacket: flat(10104627),
    trim: flat(8201514),
    shirt: flat(2302757),
    zip: flat(9276818),
    pants: flat(2634576),
    pocket: flat(2239557),
    boot: flat(5716010),
    sole: flat(3022874),
    skin: flat(14395007),
    hair: flat(1973019)
  };
  function loft(rings, n = 12) {
    const pts = rings.map(([y, rx, rz, z = 0]) => Array.from({ length: n }, (_, i) => {
      const a = (i + 0.5) / n * Math.PI * 2;
      return [Math.sin(a) * rx, y, Math.cos(a) * rz + z];
    }));
    const v = [];
    for (let r = 0; r < pts.length - 1; r++) for (let i = 0; i < n; i++) {
      const a = pts[r][i], b = pts[r][(i + 1) % n], c = pts[r + 1][(i + 1) % n], d = pts[r + 1][i];
      v.push(...a, ...b, ...c, ...a, ...c, ...d);
    }
    for (let i = 1; i < n - 1; i++) {
      const t = pts[pts.length - 1], u = pts[0];
      v.push(...t[0], ...t[i], ...t[i + 1], ...u[0], ...u[i + 1], ...u[i]);
    }
    const g = new THREE2.BufferGeometry();
    g.setAttribute("position", new THREE2.Float32BufferAttribute(v, 3));
    g.computeVertexNormals();
    return g;
  }
  function mesh(geo, mat2, parent, x = 0, y = 0, z = 0) {
    const m = new THREE2.Mesh(geo, mat2);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  var box = (w, h, d, mat2, parent, x, y, z) => mesh(new THREE2.BoxGeometry(w, h, d), mat2, parent, x, y, z);
  function joint(parent, x, y, z = 0) {
    const g = new THREE2.Group();
    g.position.set(x, y, z);
    parent.add(g);
    return g;
  }
  function makeCharacter() {
    const g = new THREE2.Group();
    const limbs = [], knees = [], elbows = [];
    for (const s of [-1, 1]) {
      const hip = joint(g, s * 0.095, 0.9);
      mesh(loft([[-0.43, 0.068, 0.078, 4e-3], [-0.3, 0.077, 0.092, 6e-3], [-0.14, 0.09, 0.112, 4e-3], [0.03, 0.096, 0.125, -0.012]]), M.pants, hip);
      box(0.035, 0.15, 0.1, M.pocket, hip, s * 0.082, -0.25, 0);
      const knee = joint(hip, 0, -0.42);
      mesh(loft([[-0.28, 0.072, 0.086, -8e-3], [-0.22, 0.066, 0.082, -0.016], [-0.12, 0.074, 0.1, -0.026], [-0.04, 0.066, 0.08, -6e-3], [0.025, 0.068, 0.08, 6e-3]]), M.pants, knee);
      mesh(loft([[-0.45, 0.075, 0.1, 0.016], [-0.3, 0.07, 0.09, -6e-3], [-0.255, 0.082, 0.102, -0.01]]), M.boot, knee);
      mesh(loft([[-0.48, 0.08, 0.14, 0.05], [-0.455, 0.082, 0.14, 0.05], [-0.4, 0.068, 0.095, 0.03]], 8), M.boot, knee);
      box(0.15, 0.025, 0.27, M.sole, knee, 0, -0.47, 0.05);
      limbs.push(hip);
      knees.push(knee);
    }
    mesh(loft([[0.82, 0.12, 0.105, -0.015], [0.88, 0.158, 0.142, -0.025], [0.95, 0.158, 0.132, -0.012], [1, 0.15, 0.118, 0]]), M.pants, g);
    mesh(loft([[0.955, 0.176, 0.142, 0], [1, 0.176, 0.142, 0]]), M.trim, g);
    const torso = [[0.99, 0.164, 0.128, 0], [1.08, 0.156, 0.12, 0], [1.2, 0.168, 0.138, 6e-3], [1.34, 0.196, 0.172, 0.01], [1.43, 0.212, 0.165, -4e-3], [1.5, 0.17, 0.125, -0.018], [1.555, 0.075, 0.082, -0.012]];
    mesh(loft(torso, 14), M.jacket, g);
    const panel = (pts, mat2) => {
      const v = [];
      for (let i = 0; i < pts.length - 1; i++) {
        const [y0, w0, z0] = pts[i], [y1, w1, z1] = pts[i + 1];
        v.push(-w0, y0, z0, w0, y0, z0, w1, y1, z1, -w0, y0, z0, w1, y1, z1, -w1, y1, z1);
      }
      const geo = new THREE2.BufferGeometry();
      geo.setAttribute("position", new THREE2.Float32BufferAttribute(v, 3));
      geo.computeVertexNormals();
      mesh(geo, mat2, g);
    };
    const widths = [0.05, 0.05, 0.056, 0.068, 0.074, 0.056, 0.036];
    const front2 = torso.map(([y, rx, rz, z], i) => [y, widths[i], z + rz + 3e-3]);
    panel(front2.map(([y, w, z]) => [y, w + 0.012, z]), M.zip);
    panel(front2.map(([y, w, z]) => [y, w, z + 4e-3]), M.shirt);
    for (const s of [-1, 1]) {
      const lapel = box(0.05, 0.15, 0.016, M.trim, g, s * 0.1, 1.448, 0.14);
      lapel.rotation.z = -s * 0.45;
      lapel.rotation.x = -0.5;
      box(0.07, 0.012, 0.012, M.trim, g, s * 0.118, 1.34, 0.173);
    }
    mesh(loft([[1.5, 0.062, 0.07, -0.014], [1.6, 0.056, 0.062, 0]]), M.skin, g);
    joint(g, 0, 1.55, 0).add(makeHead());
    for (const s of [-1, 1]) {
      const shoulder = joint(g, s * 0.21, 1.42);
      const a = joint(shoulder, 0, 0);
      a.rotation.z = s * 0.17;
      mesh(loft([[-0.3, 0.052, 0.06], [-0.14, 0.066, 0.08], [-0.02, 0.072, 0.09], [0.03, 0.058, 0.074], [0.055, 0.025, 0.035]]), M.jacket, a);
      const elbow = joint(a, 0, -0.29);
      elbow.rotation.x = -0.2;
      mesh(loft([[-0.24, 0.046, 0.052], [-0.1, 0.06, 0.07], [0.015, 0.054, 0.064]]), M.jacket, elbow);
      mesh(loft([[-0.27, 0.043, 0.046], [-0.23, 0.045, 0.05]], 8), M.trim, elbow);
      mesh(loft([[-0.4, 0.016, 0.028], [-0.34, 0.026, 0.045], [-0.27, 0.028, 0.034]], 6), M.skin, elbow);
      box(0.022, 0.06, 0.022, M.skin, elbow, -s * 0.012, -0.3, 0.042);
      limbs.push(shoulder);
      elbows.push(elbow);
    }
    g.limbs = limbs;
    g.knees = knees;
    g.elbows = elbows;
    return g;
  }

  // npc.js
  var THREE3 = __toESM(require_three());
  var MODELS = window.NPC_PACK || [];
  var cache2 = /* @__PURE__ */ new Map();
  function build(d) {
    const bytes = (t) => Uint8Array.from(atob(t), (ch) => ch.charCodeAt(0)).buffer;
    const geo = new THREE3.BufferGeometry();
    geo.setAttribute("position", new THREE3.BufferAttribute(Float32Array.from(new Int16Array(bytes(d.p)), (v) => v / 1e4), 3));
    geo.setAttribute("uv", new THREE3.BufferAttribute(new Uint16Array(bytes(d.u)), 2, true));
    if (d.si) {
      geo.setAttribute("skinIndex", new THREE3.BufferAttribute(new Uint8Array(bytes(d.si)), 4));
      geo.setAttribute("skinWeight", new THREE3.BufferAttribute(new Uint8Array(bytes(d.sw)), 4, true));
    }
    geo.setIndex(new THREE3.BufferAttribute(new Uint16Array(bytes(d.i)), 1));
    geo.computeVertexNormals();
    let done;
    const ready = new Promise((r) => done = r);
    const map2 = new THREE3.TextureLoader().load(d.tex, done, void 0, done);
    map2.colorSpace = THREE3.SRGBColorSpace;
    return { geo, ready, mat: new THREE3.MeshLambertMaterial({ map: map2, alphaTest: 0.4, side: THREE3.DoubleSide }) };
  }
  var npcCount = MODELS.length;
  var makeNPC = (n) => makeModel(MODELS[n]);
  function makeModel(d) {
    if (!cache2.has(d)) cache2.set(d, build(d));
    const { geo, mat: mat2, ready } = cache2.get(d);
    const bones = d.bones.map((b) => {
      const o = new THREE3.Bone();
      o.name = b.n;
      return o;
    }), rig = {}, g = new THREE3.Group();
    d.bones.forEach((b, i) => {
      const from = b.p < 0 ? [0, 0, 0] : d.bones[b.p].at;
      bones[i].position.set(b.at[0] - from[0], b.at[1] - from[1], b.at[2] - from[2]);
      (b.p < 0 ? g : bones[b.p]).add(bones[i]);
      rig[b.n] = bones[i];
    });
    const mesh2 = new THREE3.SkinnedMesh(geo, mat2);
    g.add(mesh2);
    g.updateMatrixWorld(true);
    mesh2.bind(new THREE3.Skeleton(bones));
    mesh2.boundingSphere = new THREE3.Sphere(new THREE3.Vector3(0, 1, 0), 1.5);
    const at2 = (n) => new THREE3.Vector3(...d.bones.find((b) => b.n === n).at);
    g.arms = ["l", "r"].map((side) => {
      const shoulder = at2("upperarm_" + side), elbow = at2("lowerarm_" + side), hand = at2("hand_" + side);
      const out = Math.sign(hand.x - shoulder.x);
      const turn2 = (from, to) => new THREE3.Quaternion().setFromUnitVectors(from.normalize(), to.normalize());
      const upper = turn2(elbow.clone().sub(shoulder), new THREE3.Vector3(out * 0.14, -1, 0));
      const lower = turn2(hand.clone().sub(elbow), new THREE3.Vector3(out * 0.04, -1, 0.1));
      return { upper, lower, inv: upper.clone().invert() };
    });
    g.legs = ["l", "r"].map((side) => {
      if (!d.stance) return 0;
      const hip = at2("thigh_" + side), foot = at2("foot_" + side), x = foot.x - hip.x;
      return -Math.atan2(x, hip.y - foot.y) + Math.sign(x) * 0.03;
    });
    g.rig = rig;
    g.userData.ready = ready;
    animateNPC(g, 0, 0);
    return g;
  }
  var X = new THREE3.Vector3(1, 0, 0);
  var q = new THREE3.Quaternion();
  function animateNPC(g, t, amp) {
    const r = g.rig, s = Math.sin(t), c = Math.cos(t);
    ["l", "r"].forEach((side, i) => {
      const k = i ? -1 : 1;
      r["thigh_" + side].rotation.set(-s * k * amp * 0.75, 0, g.legs[i]);
      r["foot_" + side].rotation.z = -g.legs[i];
      r["calf_" + side].rotation.x = Math.max(0, c * k) * amp * 1.5;
      r["foot_" + side].rotation.x = -Math.max(0, c * k) * amp * 0.4;
      const arm = g.arms[i];
      r["upperarm_" + side].quaternion.setFromAxisAngle(X, s * k * amp * 0.55).multiply(arm.upper);
      q.setFromAxisAngle(X, -amp * 0.35);
      r["lowerarm_" + side].quaternion.copy(arm.inv).multiply(q).multiply(arm.lower);
    });
    r.spine_02.rotation.y = s * amp * 0.08;
  }

  // roster.js
  var PACK = window.CHARACTER_PACK?.length ? window.CHARACTER_PACK : [{ id: "red-jacket", name: "کاپشن‌قرمز" }];
  var CHARACTERS = PACK.map((c) => ({ id: c.id, name: c.name, make: c.model ? () => makeModel(c.model) : makeCharacter }));
  var LOCKED_SLOTS = Math.max(0, 3 - CHARACTERS.length);
  var taken = /* @__PURE__ */ new Set();

  // select.js
  function nameTag(text) {
    const cv2 = document.createElement("canvas"), c = cv2.getContext("2d");
    cv2.width = 512;
    cv2.height = 96;
    c.font = "bold 48px Vazirmatn, Tahoma, sans-serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.direction = "rtl";
    const w = Math.min(500, c.measureText(text).width + 40);
    c.fillStyle = "#000a";
    c.fillRect(256 - w / 2, 10, w, 76);
    c.fillStyle = "#fff";
    c.fillText(text, 256, 50, 470);
    const map2 = new THREE4.CanvasTexture(cv2);
    map2.colorSpace = THREE4.SRGBColorSpace;
    const s = new THREE4.Sprite(new THREE4.SpriteMaterial({ map: map2, depthTest: false, fog: false }));
    s.scale.set(1.6, 0.3, 1);
    s.renderOrder = 10;
    return s;
  }
  async function portraits() {
    const models = CHARACTERS.map((ch) => ch.make());
    await Promise.all(models.map((m) => m.userData.ready));
    const r = new THREE4.WebGLRenderer({ antialias: true, alpha: true });
    r.setSize(220, 320);
    const scene2 = new THREE4.Scene(), cam = new THREE4.PerspectiveCamera(30, 220 / 320, 0.1, 20);
    cam.position.set(0, 1, 4);
    cam.lookAt(0, 0.95, 0);
    const sun2 = new THREE4.DirectionalLight(16773328, 1.8);
    sun2.position.set(2, 3, 4);
    scene2.add(new THREE4.HemisphereLight(14478591, 9071173, 1.8), sun2);
    const out = models.map((m) => {
      m.rotation.y = 0.25;
      scene2.add(m);
      r.render(scene2, cam);
      scene2.remove(m);
      return r.domElement.toDataURL();
    });
    r.dispose();
    r.forceContextLoss();
    return out;
  }
  function setupSelect(done) {
    const $2 = (id2) => document.getElementById(id2), list = $2("chars"), go = $2("go");
    let chosen = null;
    let pics = [];
    const card = (label, img, off) => {
      const b = document.createElement("button");
      b.className = "card";
      b.disabled = off;
      b.innerHTML = (img ? `<img src="${img}" alt="">` : '<div class="q">؟</div>') + `<span>${label}</span>`;
      list.appendChild(b);
      return b;
    };
    const render = () => {
      list.innerHTML = "";
      chosen = null;
      go.disabled = true;
      CHARACTERS.forEach((ch, i) => {
        const off = taken.has(ch.id), b = card(off ? ch.name + " (گرفته شده)" : ch.name, pics[i], off);
        const pick2 = () => {
          chosen = ch;
          list.querySelectorAll(".card").forEach((x) => x.classList.toggle("on", x === b));
          go.disabled = false;
        };
        b.onclick = pick2;
        if (!chosen && !off) pick2();
      });
      for (let i = 0; i < LOCKED_SLOTS; i++) card("به زودی", null, true);
    };
    render();
    portraits().then((p) => {
      pics = p;
      const id2 = chosen?.id;
      render();
      list.querySelectorAll(".card")[CHARACTERS.findIndex((c) => c.id === id2)]?.click();
    });
    go.onclick = () => {
      if (chosen) done(chosen);
    };
    return render;
  }

  // supa.js
  var import_supabase_js = __toESM(require_supabase_js());
  var cfg = globalThis.SUPABASE;
  var enabled = !!(cfg?.url && cfg?.key);
  var db = enabled ? (0, import_supabase_js.createClient)(cfg.url, cfg.key) : null;
  var clean = (n) => n.trim().replace(/\s+/g, " ");
  async function email(name) {
    const h = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(clean(name).toLowerCase()));
    return [...new Uint8Array(h)].slice(0, 20).map((b) => b.toString(16).padStart(2, "0")).join("") + "@khatman0.github.io";
  }
  var offline = { error: "به Supabase وصل نشد؛ اینترنت یا فیلترشکن را بررسی کن" };
  async function profile(id2) {
    let { data, error } = await db.from("profiles").select("name, character, house").eq("id", id2).single();
    if (error) ({ data, error } = await db.from("profiles").select("name, character").eq("id", id2).single());
    return error ? { error: "پروفایل پیدا نشد؛ فایل supabase.sql را اجرا کرده‌ای؟" } : { user: data };
  }
  async function register(name, pass) {
    name = clean(name);
    if (name.length < 3 || name.length > 16) return { error: "اسم کاربری ۳ تا ۱۶ حرف باشد" };
    if (pass.length < 6) return { error: "رمز حداقل ۶ حرف باشد" };
    const { data, error } = await db.auth.signUp({ email: await email(name), password: pass, options: { data: { name } } });
    if (error) {
      if (error.name === "AuthRetryableFetchError") return offline;
      return { error: /already|Database error/i.test(error.message) ? "این اسم قبلاً ثبت شده" : "ثبت‌نام نشد: " + error.message };
    }
    if (!data.session) return { error: "در Supabase گزینه‌ی Confirm email را خاموش کن" };
    return profile(data.user.id);
  }
  async function login(name, pass) {
    const { data, error } = await db.auth.signInWithPassword({ email: await email(name), password: pass });
    if (error) return error.name === "AuthRetryableFetchError" ? offline : { error: "اسم کاربری یا رمز اشتباه است" };
    return profile(data.user.id);
  }
  async function currentUser() {
    const { data } = await db.auth.getSession();
    return data.session ? (await profile(data.session.user.id)).user || null : null;
  }
  var logout = () => db.auth.signOut();
  var uid = async () => (await db.auth.getSession()).data.session?.user.id;
  async function loadState() {
    const id2 = await uid();
    if (!id2) return { error: true };
    const { data, error } = await db.from("player_state").select("data").eq("user_id", id2).maybeSingle();
    return error ? { error: true } : { data: data?.data || null };
  }
  async function saveState(state) {
    const id2 = await uid();
    if (!id2) return false;
    const { error } = await db.from("player_state").upsert({ user_id: id2, data: state, updated_at: (/* @__PURE__ */ new Date()).toISOString() });
    return !error;
  }
  async function homeList() {
    return (await db.rpc("house_list")).data || [];
  }
  async function setCharacter(character) {
    const { data } = await db.auth.getSession();
    if (!data.session) return { error: "دوباره وارد شو" };
    const { error } = await db.from("profiles").update({ character }).eq("id", data.session.user.id);
    if (error) return { error: error.code === "23505" ? "این کاراکتر گرفته شده" : "ذخیره نشد" };
    return profile(data.session.user.id);
  }
  function connect(world2, me) {
    const others = /* @__PURE__ */ new Map();
    const id2 = crypto.randomUUID?.() || Math.random().toString(36).slice(2);
    let last2 = "", sentAt = 0, ready = false, fresh = false;
    const channel = db.channel("city", { config: { private: true } });
    const drop = (k) => {
      world2.remove(others.get(k));
      others.delete(k);
    };
    channel.on("broadcast", { event: "pos" }, ({ payload: p }) => {
      if (!p || !Array.isArray(p.s) || p.s.length < 18 || p.s.length > 64 || !p.s.every(Number.isFinite) || typeof p.n !== "string") return;
      let o = others.get(p.id);
      if (!o) {
        o = world2.add(p.n.slice(0, 16), p.c, p.s);
        if (!o) return;
        others.set(p.id, o);
        fresh = true;
      }
      o.target = p.s;
      o.seen = Date.now();
    }).on("broadcast", { event: "door" }, ({ payload }) => world2.door(payload)).on("broadcast", { event: "world" }, ({ payload }) => world2.world(payload?.w)).on("broadcast", { event: "bye" }, ({ payload }) => {
      if (others.has(payload?.id)) drop(payload.id);
    }).subscribe(async (status) => {
      ready = status === "SUBSCRIBED";
      if (status === "CHANNEL_ERROR") world2.message("بازی آنلاین وصل نشد");
    });
    db.auth.getSession().then(({ data }) => db.realtime.setAuth(data.session?.access_token));
    const timer = setInterval(() => {
      const now = Date.now();
      for (const [k, o] of others) if (now - o.seen > 12e3) drop(k);
      const n = others.size + 1;
      if (!ready || now - sentAt < Math.max(200, 15 * n * n)) return;
      const s = world2.state().map((v) => Math.round(v * 100) / 100), text = JSON.stringify(s);
      if (text === last2 && !fresh && now - sentAt < 4e3) return;
      last2 = text;
      sentAt = now;
      fresh = false;
      channel.send({ type: "broadcast", event: "pos", payload: { id: id2, n: me.name, c: me.character, s } });
    }, 100);
    const worldTimer = setInterval(() => {
      const w = ready && world2.snapshot();
      if (w) channel.send({ type: "broadcast", event: "world", payload: { w } });
    }, 250);
    return { others, door: (m) => channel.send({ type: "broadcast", event: "door", payload: m }), close: () => {
      clearInterval(worldTimer);
      clearInterval(timer);
      channel.send({ type: "broadcast", event: "bye", payload: { id: id2 } });
      db.removeChannel(channel);
    } };
  }
  async function sendMoney(to, amount) {
    const { data, error } = await db.rpc("send_money", { to_name: to, amount });
    if (error) return "انتقال انجام نشد (bank.sql را اجرا کرده‌ای؟)";
    return data === "ok" ? null : data === "self" ? "به خودت نمی‌توانی انتقال بدهی" : "بازیکنی با این اسم نیست";
  }
  async function claimMoney() {
    return (await db.rpc("claim_money")).data || [];
  }

  // auth.js
  var online = enabled || location.protocol.startsWith("http");
  var TOKEN = "desertcity.token";
  var token = null;
  try {
    token = localStorage.getItem(TOKEN);
  } catch {
  }
  var getToken = () => token;
  function keep(t) {
    token = t;
    try {
      t ? localStorage.setItem(TOKEN, t) : localStorage.removeItem(TOKEN);
    } catch {
    }
  }
  async function call(path2, body) {
    try {
      const r = await fetch("/api/" + path2, { method: "POST", headers: token ? { authorization: "Bearer " + token } : {}, body: JSON.stringify(body || {}) });
      const data = await r.json();
      if (data.taken) {
        taken.clear();
        data.taken.forEach((c) => taken.add(c));
      }
      if (data.token) keep(data.token);
      return { ...data, status: r.status };
    } catch {
      return { error: "سرور در دسترس نیست" };
    }
  }
  var KEY = "desertcity.accounts";
  var SESSION = "desertcity.user";
  var read = () => {
    let all;
    try {
      all = JSON.parse(localStorage.getItem(KEY)) || {};
    } catch {
      return {};
    }
    const used = new Set(Object.values(all).map((u) => u.house));
    for (const u of Object.values(all)) if (u.house === void 0) {
      let n = 0;
      while (used.has(n)) n++;
      u.house = n;
      used.add(n);
      write(all);
    }
    return all;
  };
  var write = (a) => {
    try {
      localStorage.setItem(KEY, JSON.stringify(a));
      return true;
    } catch {
      return false;
    }
  };
  var session = (name) => {
    try {
      name ? localStorage.setItem(SESSION, name) : localStorage.removeItem(SESSION);
    } catch {
    }
  };
  async function hash(text) {
    if (globalThis.crypto?.subtle) return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text)))].map((b) => b.toString(16).padStart(2, "0")).join("");
    let h = 2166136261;
    for (const c of text) h = Math.imul(h ^ c.codePointAt(0), 16777619);
    return "f" + (h >>> 0).toString(16);
  }
  var clean2 = (n) => n.trim().replace(/\s+/g, " ");
  var id = (n) => "u:" + clean2(n).toLowerCase();
  async function register2(name, pass) {
    if (enabled) return register(name, pass);
    if (online) return call("register", { name, pass });
    name = clean2(name);
    if (name.length < 3) return { error: "اسم کاربری حداقل ۳ حرف باشد" };
    if (pass.length < 4) return { error: "رمز حداقل ۴ حرف باشد" };
    const all = read(), salt = Math.random().toString(36).slice(2);
    if (all[id(name)]) return { error: "این اسم قبلاً ثبت شده؛ «ورود» را بزن" };
    all[id(name)] = { name, salt, hash: await hash(salt + pass), character: null };
    if (!write(all)) return { error: "مرورگر اجازه‌ی ذخیره نمی‌دهد" };
    session(name);
    return { user: read()[id(name)] };
  }
  async function login2(name, pass) {
    if (enabled) return login(name, pass);
    if (online) return call("login", { name, pass });
    const u = read()[id(name)];
    if (!u || u.hash !== await hash(u.salt + pass)) return { error: "اسم کاربری یا رمز اشتباه است" };
    session(u.name);
    return { user: u };
  }
  async function currentUser2() {
    if (enabled) return currentUser();
    if (online) {
      if (!token) return null;
      const r = await call("me");
      if (r.status === 401) keep(null);
      return r.user || null;
    }
    try {
      const n = localStorage.getItem(SESSION);
      return n ? read()[id(n)] || null : null;
    } catch {
      return null;
    }
  }
  async function logout2() {
    if (enabled) return logout();
    if (online) {
      await call("logout");
      keep(null);
    } else session(null);
  }
  async function setCharacter2(name, character) {
    if (enabled) return setCharacter(character);
    if (online) return call("character", { character });
    const all = read(), u = all[id(name)];
    if (!u) return { error: "حساب پیدا نشد" };
    u.character ??= character;
    write(all);
    return { user: u };
  }
  async function homeList2() {
    if (enabled) return homeList();
    if (online) return (await call("homes")).homes || [];
    return Object.values(read()).map((u) => ({ name: u.name, house: u.house }));
  }
  var stateKey = (name) => "desertcity.state." + name;
  async function loadState2(name) {
    if (enabled) return loadState();
    try {
      return { data: JSON.parse(localStorage.getItem(stateKey(name))) };
    } catch {
      return { data: null };
    }
  }
  async function saveState2(name, state) {
    if (enabled) return saveState(state);
    try {
      localStorage.setItem(stateKey(name), JSON.stringify(state));
      return true;
    } catch {
      return false;
    }
  }

  // net.js
  function connect2(token2, world2) {
    const others = /* @__PURE__ */ new Map();
    let ws, timer, closed = false;
    const drop = (id2) => {
      world2.remove(others.get(id2));
      others.delete(id2);
    };
    function open() {
      ws = new WebSocket((location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/ws");
      ws.onopen = () => {
        ws.send(JSON.stringify({ token: token2 }));
        let n = 0;
        timer = setInterval(() => {
          ws.send(JSON.stringify({ s: world2.state() }));
          const w = ++n % 2 === 0 && world2.snapshot();
          if (w) ws.send(JSON.stringify({ w }));
        }, 100);
      };
      ws.onmessage = (e) => {
        const list = JSON.parse(e.data), seen = /* @__PURE__ */ new Set();
        if (list.w) return world2.world(list.w);
        for (const p of list) {
          seen.add(p.id);
          let o = others.get(p.id);
          if (!o) {
            o = world2.add(p.n, p.c, p.s);
            if (!o) continue;
            others.set(p.id, o);
          }
          o.target = p.s;
        }
        for (const id2 of [...others.keys()]) if (!seen.has(id2)) drop(id2);
      };
      ws.onclose = (e) => {
        clearInterval(timer);
        for (const id2 of [...others.keys()]) drop(id2);
        if (e.code === 4002) return world2.message("با همین حساب جای دیگری وارد شدی");
        if (e.code === 4001 || closed) return;
        world2.message("اتصال قطع شد؛ تلاش دوباره...");
        setTimeout(open, 3e3);
      };
    }
    open();
    return { others, close: () => {
      closed = true;
      ws.close();
    } };
  }

  // traffic.js
  var LANE = 3;
  var CURB = 7.6;
  var STOP = 13;
  var litAt = (c, i, j) => !!c.lights && (i - c.i0) % 2 === 0 && j % 2 === 0;
  function createRoads(cities, BLOCK2) {
    const nodes = /* @__PURE__ */ new Map();
    const key = (x, z) => x + "," + z;
    const node = (x, z) => nodes.get(key(x, z)) || nodes.set(key(x, z), { x, z, next: [], owner: null, since: 0 }).get(key(x, z));
    const link = (a, b) => {
      a.next.push(b);
      b.next.push(a);
    };
    for (const c of cities) for (let i = c.i0; i <= c.i1; i++) for (let j = c.j0; j <= c.j1; j++) {
      const n = node(c.ox + i * BLOCK2, j * BLOCK2);
      n.lit = litAt(c, i, j);
      if (i > c.i0) link(n, node(n.x - BLOCK2, n.z));
      if (j > c.j0) link(n, node(n.x, n.z - BLOCK2));
    }
    link(node(cities[0].x1, 0), node(cities[1].x0, 0));
    for (const n of nodes.values()) n.lit = n.lit && n.next.length > 2;
    return { nodes: [...nodes.values()], node };
  }
  function lights() {
    const t = Date.now() / 1e3 % 24;
    const phase = (from) => {
      const u = (t - from + 24) % 24;
      return u < 9 ? "g" : u < 11 ? "y" : "r";
    };
    return { ns: phase(0), ew: phase(12), left: (ns) => {
      const u = (t - (ns ? 0 : 12) + 24) % 24;
      return u < 9 ? 9 - u : 0;
    } };
  }
  var dir = (a, b) => {
    const l = Math.hypot(b.x - a.x, b.z - a.z);
    return { x: (b.x - a.x) / l, z: (b.z - a.z) / l };
  };
  var at = (n, d, f, r) => ({ x: n.x + d.x * f - d.z * r, z: n.z + d.z * f + d.x * r });
  function curbSpot(a, b, f) {
    const d = dir(a, b);
    return { ...at(a, d, f, CURB), yaw: Math.atan2(d.x, d.z), a, b, f };
  }
  function path(points) {
    const len = [0];
    for (let i = 1; i < points.length; i++) len.push(len[i - 1] + Math.hypot(points[i].x - points[i - 1].x, points[i].z - points[i - 1].z));
    return { points, len, total: len[len.length - 1] };
  }
  function sample(p, s) {
    let i = 1;
    while (i < p.points.length - 1 && p.len[i] < s) i++;
    const a = p.points[i - 1], b = p.points[i], l = p.len[i] - p.len[i - 1] || 1, t = (s - p.len[i - 1]) / l;
    return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, dx: (b.x - a.x) / l, dz: (b.z - a.z) / l };
  }
  var pickNext = (from, here) => {
    const c = here.next.filter((n) => n !== from);
    return c.length ? c[Math.floor(Math.random() * c.length)] : from;
  };
  function route(from, to, avoid) {
    const prev = /* @__PURE__ */ new Map([[from, null]]), queue = [from];
    for (const n of queue) {
      if (n === to) break;
      for (const m of n.next) if (!prev.has(m) && !(n === from && m === avoid)) {
        prev.set(m, n);
        queue.push(m);
      }
    }
    const out = [];
    for (let n = to; n && n !== from; n = prev.get(n)) out.unshift(n);
    return out;
  }
  function leg(car, from, to) {
    const d = dir(from, to), start = car.lead || at(from, d, STOP, LANE);
    const drive = car.drive;
    drive.from = from;
    drive.to = to;
    drive.turned = false;
    const goal = drive.goal;
    if (goal && goal.a === from && goal.b === to && !drive.plan.length) {
      const pts2 = [start];
      if (goal.f > STOP + 6) pts2.push(at(from, d, goal.f - 6, LANE));
      pts2.push({ x: goal.x, z: goal.z });
      drive.path = path(pts2);
      drive.stopAt = null;
      drive.after = null;
      car.lead = null;
      return;
    }
    const end = at(to, d, -STOP, LANE);
    let next = drive.plan.shift();
    if (!next && goal) {
      if (to === goal.a && from !== goal.b) next = goal.b;
      else {
        drive.plan = route(to, goal.a, from);
        next = drive.plan.shift();
      }
    }
    next ||= pickNext(from, to);
    const d2 = dir(to, next), entry = at(to, d2, STOP, LANE);
    let c;
    if (Math.abs(d.x * d2.x + d.z * d2.z) > 0.9) c = { x: (end.x + entry.x) / 2, z: (end.z + entry.z) / 2 };
    else c = d.x ? { x: entry.x, z: end.z } : { x: end.x, z: entry.z };
    const pts = [start, end];
    for (let i = 1; i <= 8; i++) {
      const t = i / 8, u = 1 - t;
      pts.push({ x: u * u * end.x + 2 * u * t * c.x + t * t * entry.x, z: u * u * end.z + 2 * u * t * c.z + t * t * entry.z });
    }
    drive.path = path(pts);
    drive.stopAt = Math.hypot(end.x - start.x, end.z - start.z);
    drive.axis = d.x ? "ew" : "ns";
    drive.after = next;
    car.lead = entry;
  }
  function startCruise(car, from, to, speed) {
    car.lead = null;
    car.drive = { s: 0, v: 0, o: 0, wait: 0, ghost: 0, cruise: speed, plan: [], goal: null };
    leg(car, from, to);
    const p = sample(car.drive.path, 0);
    car.g.position.set(p.x, 0, p.z);
    car.yaw = Math.atan2(p.dx, p.dz);
  }
  function driveTo(car, goal, done) {
    const spot = car.spot, d = dir(spot.a, spot.b), span = Math.hypot(spot.b.x - spot.a.x, spot.b.z - spot.a.z);
    const first = route(spot.b, goal.a, spot.a);
    car.drive = { s: 0, v: 0, o: 0, wait: 0, ghost: 0, cruise: car.spec?.cruise || 8, plan: first.slice(), goal, done };
    car.lead = { x: car.g.position.x, z: car.g.position.z };
    const out = at(spot.a, d, Math.min(spot.f + 7, span - STOP - 1), LANE);
    leg(car, spot.a, spot.b);
    if (car.drive.stopAt != null) {
      const pts = car.drive.path.points;
      pts.splice(1, 0, out);
      car.drive.path = path(pts);
      car.drive.stopAt = car.drive.path.len[2];
    }
    car.spot = null;
  }
  function driveCar(car, others, dt, now) {
    const d = car.drive, L = lights();
    d.ghost -= dt;
    const nearest = (offset, from, to, stillOnly) => {
      let best = null;
      for (let k = from; k <= to; k += 1) {
        const p2 = sample(d.path, Math.max(0, Math.min(d.path.total, d.s + k)));
        const x = p2.x + p2.dz * offset, z = p2.z - p2.dx * offset;
        for (const o of others) {
          if (o.car === car || stillOnly && !o.still || d.ghost > 0 && o.car) continue;
          if (from > 0 && (o.x - car.g.position.x) * p2.dx + (o.z - car.g.position.z) * p2.dz <= 0.5) continue;
          if ((o.x - x) ** 2 + (o.z - z) ** 2 < (o.car ? 3 : 2)) return { k, o };
        }
        if (best) break;
      }
      return best;
    };
    let target = d.cruise;
    const hit = nearest(d.o, 3, 10);
    if (hit) target = Math.max(0, (hit.k - 4.2) * 1.6);
    if (hit && hit.o.still && d.v < 1) d.wait += dt;
    else if (d.v > 2) d.wait = 0;
    if (!d.passing && d.wait > 1.2 && !nearest(3.6, 1, 16)) d.passing = true;
    if (d.passing && !nearest(0, -5, 11, true)) d.passing = false;
    const want = d.passing ? 3.6 : 0;
    d.o += Math.max(-3 * dt, Math.min(3 * dt, want - d.o));
    if (d.passing) target = Math.min(target || 3, 5);
    if (d.stopAt != null) {
      const gap = d.stopAt - d.s - 2.3, node = d.to;
      const red = node.lit && L[d.axis] !== "g";
      if (red && gap > -0.6 && (L[d.axis] === "r" || gap > 3)) target = Math.min(target, Math.max(0, gap * 1.5));
      else if (gap < 4) {
        if (!node.owner || node.owner === car || now - node.since > 7) {
          if (node.owner !== car) node.since = now;
          node.owner = car;
        } else target = Math.min(target, Math.max(0, gap * 1.5));
      }
    } else target = Math.min(target, Math.max(1.5, (d.path.total - d.s) * 0.9));
    d.v += Math.max(-14 * dt, Math.min(5 * dt, target - d.v));
    if (d.v < 0.05) d.v = 0;
    if (d.v < 0.2 && !(d.to.lit && L[d.axis] !== "g")) {
      d.stuck = (d.stuck || 0) + dt;
      if (d.stuck > 4) {
        d.ghost = 3;
        d.stuck = 0;
      }
    } else d.stuck = 0;
    d.s += d.v * dt;
    if (d.s >= d.path.total) {
      if (d.stopAt == null) {
        const goal = d.goal, done = d.done;
        release(car);
        car.g.position.x = goal.x;
        car.g.position.z = goal.z;
        car.yaw = goal.yaw;
        car.spot = goal;
        car.drive = null;
        done?.();
        return;
      }
      d.s -= d.path.total;
      release(car);
      leg(car, d.to, d.after);
    }
    const p = sample(d.path, d.s);
    car.g.position.x = p.x + p.dz * d.o;
    car.g.position.z = p.z - p.dx * d.o;
    const yaw = Math.atan2(p.dx, p.dz);
    car.yaw += Math.atan2(Math.sin(yaw - car.yaw), Math.cos(yaw - car.yaw)) * Math.min(1, dt * 10);
    for (const w of car.wheels) w.spin.rotation.x += d.v * dt / (car.radius || 0.36);
  }
  function release(car) {
    if (car.drive?.to.owner === car) car.drive.to.owner = null;
  }

  // life.js
  var rand = (a, b) => a + Math.random() * (b - a);
  var any = (list) => list[Math.floor(Math.random() * list.length)];
  function createLife({ THREE: THREE6, scene: scene2, BLOCK: BLOCK2, cities, roads: roads2, doors: doors2, cars, spawnNPC: spawnNPC2, pose: pose2, gesture: gesture2, nameTag: nameTag2, mat: mat2 }) {
    const IN2 = 10.6;
    const corner = (c, i, j, u, v) => ({ c, i, j, u, v, x: c.ox + i * BLOCK2 + (u ? BLOCK2 - IN2 : IN2), z: j * BLOCK2 + (v ? BLOCK2 - IN2 : IN2) });
    const id2 = (n) => `${cities.indexOf(n.c)},${n.i},${n.j},${n.u},${n.v}`;
    function near(n) {
      const out = [corner(n.c, n.i, n.j, 1 - n.u, n.v), corner(n.c, n.i, n.j, n.u, 1 - n.v)];
      const i = n.i + (n.u ? 1 : -1), j = n.j + (n.v ? 1 : -1);
      if (i >= n.c.i0 && i < n.c.i1) out.push(Object.assign(corner(n.c, i, n.j, 1 - n.u, n.v), { cross: "ns" }));
      if (j >= n.c.j0 && j < n.c.j1) out.push(Object.assign(corner(n.c, n.i, j, n.u, 1 - n.v), { cross: "ew" }));
      return out;
    }
    function find(from, goals) {
      const want = new Set(goals.map(id2)), prev = /* @__PURE__ */ new Map([[id2(from), null]]), queue = [from];
      for (const n of queue) {
        if (want.has(id2(n))) {
          const out = [];
          for (let m = n; m !== from; m = prev.get(id2(m))) out.unshift(m);
          return out;
        }
        for (const m of near(n)) if (!prev.has(id2(m))) {
          prev.set(id2(m), n);
          queue.push(m);
        }
      }
      return [];
    }
    const blockOf = (x, z) => {
      const c = x > 376 ? cities[1] : cities[0], clamp = (v, a, b) => Math.max(a, Math.min(b - 1, v));
      return { c, i: clamp(Math.floor((x - c.ox) / BLOCK2), c.i0, c.i1), j: clamp(Math.floor(z / BLOCK2), c.j0, c.j1) };
    };
    const nearestCorner = (x, z) => {
      const b = blockOf(x, z);
      return corner(b.c, b.i, b.j, x > b.c.ox + (b.i + 0.5) * BLOCK2 ? 1 : 0, z > (b.j + 0.5) * BLOCK2 ? 1 : 0);
    };
    function walkTo(p, x, z) {
      const from = nearestCorner(p.g.position.x, p.g.position.z), b = blockOf(x, z);
      const cx = b.c.ox + (b.i + 0.5) * BLOCK2, cz = (b.j + 0.5) * BLOCK2;
      const alongX = Math.abs(z - cz) > Math.abs(x - cx);
      const ends = [0, 1].map((k) => alongX ? corner(b.c, b.i, b.j, k, z > cz ? 1 : 0) : corner(b.c, b.i, b.j, x > cx ? 1 : 0, k));
      return [from, ...find(from, ends), { x, z }];
    }
    const people = [];
    const stick2 = (len, color, x, y, z, tilt, head) => {
      const g = new THREE6.Group(), rod = new THREE6.Mesh(new THREE6.BoxGeometry(0.05, len, 0.05), mat2(9067058));
      g.add(rod);
      if (head) {
        const h = new THREE6.Mesh(new THREE6.BoxGeometry(...head), mat2(color));
        h.position.y = -len / 2;
        g.add(h);
      }
      g.position.set(x, y, z);
      g.rotation.x = tilt;
      return g;
    };
    function add2(job, label, x, z, extra = {}) {
      const g = spawnNPC2(people.length);
      scene2.add(g);
      g.position.set(x, 0, z);
      const tag2 = nameTag2(label);
      tag2.visible = false;
      scene2.add(tag2);
      const p = { g, tag: tag2, job, home0: { x, z }, way: [], speed: rand(1.2, 1.5), t: rand(0, 6), timer: rand(1, 6), state: "idle", down: 0, ...extra };
      people.push(p);
      return p;
    }
    const doorsIn = (c) => doors2.filter((d) => d.city === c);
    const goHome = (p, door) => {
      p.door = door;
      p.way = [...walkTo(p, door.sx, door.sz), { x: door.x, z: door.z }];
      p.state = "walk";
    };
    const spots = [];
    for (const a of roads2.nodes) for (const b of a.next) if (Math.abs(a.x - b.x) + Math.abs(a.z - b.z) === BLOCK2 && a.z !== 0) spots.push([a, b]);
    const freeSpot = (city, old) => {
      for (let n = 0; n < 40; n++) {
        const [a, b] = any(spots), s = curbSpot(a, b, rand(30, 66));
        if ((s.x > 376 ? cities[1] : cities[0]) !== city) continue;
        if (old && (a === old.a && b === old.b || a === old.b && b === old.a)) continue;
        if (cars.list.every((c) => Math.hypot(c.g.position.x - s.x, c.g.position.z - s.z) > 7 && (!c.drive?.goal || Math.hypot(c.drive.goal.x - s.x, c.drive.goal.z - s.z) > 7))) return s;
      }
    };
    const PAINT = [2976991, 15921906, 2238513, 11680328, 4165471, 14719789, 8085159, 9214629];
    for (let k = 0; k < 14; k++) {
      const home2 = cities[k < 18 ? 0 : 1], s = freeSpot(home2);
      if (!s) continue;
      const car = cars.make(PAINT[k % PAINT.length], s.x, s.z, s.yaw);
      car.spot = s;
      const p = add2("driver", "کارمند", 0, 0, { car });
      p.g.position.set(beside(car).x, 0, beside(car).z);
      car.owner = p;
    }
    function beside(car) {
      const d = 2.2;
      return { x: car.g.position.x - Math.cos(car.yaw) * d, z: car.g.position.z + Math.sin(car.yaw) * d };
    }
    for (let k = 0; k < 30; k++) {
      const d = any(doorsIn(cities[k < 9 ? 0 : 1]));
      add2("resident", "اهل محل", d.sx, d.sz, { home: true });
    }
    for (let k = 0; k < 9; k++) {
      const d = any(doorsIn(cities[1]));
      const p = add2("shop", "مغازه‌دار", d.sx, d.sz, { post: d });
      p.door = d;
    }
    for (let k = 0; k < 4; k++) {
      const c = cities[k % 2], n = corner(c, c.i0 + 1 + k, k < 2 ? 0 : -1, 0, 0), p = add2("sweep", "رفتگر", n.x, n.z, { speed: 0.55 });
      p.g.add(stick2(1.3, 13214011, 0.12, 0.75, 0.55, -0.6, [0.45, 0.22, 0.12]));
    }
    for (let k = 0; k < 4; k++) {
      const c = cities[k % 2], n = corner(c, c.i0 + 1 + k % 3, k < 2 ? 0 : 1, 1, 1);
      add2("jog", "ورزشکار", n.x, n.z, { speed: 3.4 });
    }
    const still = (job, label, x, z, yaw) => {
      const p = add2(job, label, x, z);
      p.g.rotation.y = yaw;
      return p;
    };
    for (const [x, z] of [[-73.5, 105.7], [-70.5, 105.7]]) still("build", "بنّا", x, z, 0).g.add(stick2(0.45, 5593696, 0.28, 1.05, 0.45, 1.2, [0.2, 0.12, 0.12]));
    for (const [x, z] of [[84.1, 52], [473.3, 52]]) still("sell", "میوه‌فروش", x, z, -Math.PI / 2);
    still("garden", "باغبان", 31, 31, -2.4).g.add(stick2(0.7, 2858138, 0.25, 0.9, 0.4, 1.3, [0.25, 0.25, 0.25]));
    function step(p, dt, traffic2) {
      const to = p.way[0];
      if (!to) return true;
      if (to.cross) {
        const L = lights(), far = Math.hypot(to.x - p.g.position.x, to.z - p.g.position.z) > 12;
        if (far && !p.crossing) {
          const c = to.c, mx = (p.g.position.x + to.x) / 2, mz = (p.g.position.z + to.z) / 2;
          const ok = litAt(c, Math.round((mx - c.ox) / BLOCK2), Math.round(mz / BLOCK2)) ? L.left(to.cross === "ew") > 6 : !traffic2.some((c2) => c2.drive?.v > 1 && Math.hypot(c2.g.position.x - (p.g.position.x + to.x) / 2, c2.g.position.z - (p.g.position.z + to.z) / 2) < 16);
          if (!ok) {
            p.waiting = true;
            return false;
          }
          p.crossing = true;
        }
      }
      p.waiting = false;
      const dx = to.x - p.g.position.x, dz = to.z - p.g.position.z, d = Math.hypot(dx, dz), v = p.speed * (p.crossing ? 2.2 : 1);
      if (d < v * dt + 0.05) {
        p.g.position.x = to.x;
        p.g.position.z = to.z;
        p.way.shift();
        p.crossing = false;
        return !p.way.length;
      }
      p.g.position.x += dx / d * v * dt;
      p.g.position.z += dz / d * v * dt;
      p.g.rotation.y = Math.atan2(dx, dz);
      p.moving = true;
      return false;
    }
    function think(p, dt, traffic2) {
      p.timer -= dt;
      const arrived = p.state === "walk" || p.state === "to-car" ? step(p, dt, traffic2) : false;
      if (p.job === "driver") {
        const car = p.car;
        if (car && car.owner !== p) p.car = null;
        if (p.state === "idle" && p.timer < 0) {
          if (p.car) {
            const b = beside(p.car);
            p.way = walkTo(p, b.x, b.z);
            p.state = "to-car";
          } else goHome(p, any(doorsIn(blockOf(p.g.position.x, p.g.position.z).c)));
        } else if (p.state === "to-car" && arrived) {
          const goal = p.car && freeSpot(Math.random() < 0.6 ? blockOf(p.car.spot.x, p.car.spot.z).c : any(cities), p.car.spot);
          if (!goal) {
            p.state = "idle";
            p.timer = 4;
            return;
          }
          p.state = "drive";
          driveTo(p.car, goal, () => {
            const b = beside(p.car);
            p.g.position.set(b.x, 0, b.z);
            const c = blockOf(b.x, b.z).c;
            goHome(p, [...doorsIn(c)].sort((m, n) => Math.hypot(m.x - b.x, m.z - b.z) - Math.hypot(n.x - b.x, n.z - b.z))[Math.floor(rand(0, 4))]);
          });
        } else if (p.state === "walk" && arrived) {
          if (p.leaving) {
            p.leaving = false;
            p.state = "idle";
            p.timer = 1;
          } else {
            p.state = "inside";
            p.timer = rand(8, 20);
          }
        } else if (p.state === "inside" && p.timer < 0) {
          p.way = [{ x: p.door.sx, z: p.door.sz }];
          p.state = "walk";
          p.leaving = true;
        }
      } else if (p.job === "resident") {
        if (p.state === "idle" && p.timer < 0) goHome(p, any(doorsIn(blockOf(p.g.position.x, p.g.position.z).c)));
        else if (p.state === "walk" && arrived) {
          if (p.leaving) {
            p.leaving = false;
            p.state = "idle";
            p.timer = 1;
          } else {
            p.state = "inside";
            p.timer = rand(10, 30);
          }
        } else if (p.state === "inside" && p.timer < 0) {
          p.way = [{ x: p.door.sx, z: p.door.sz }];
          p.state = "walk";
          p.leaving = true;
        }
      } else if (p.job === "shop") {
        if (p.state === "idle" && p.timer < 0) {
          p.way = [{ x: p.door.x, z: p.door.z }];
          p.state = "walk";
          p.inward = true;
        } else if (p.state === "walk" && arrived) {
          if (p.inward) {
            p.state = "inside";
            p.timer = rand(6, 12);
          } else {
            p.state = "idle";
            p.timer = rand(15, 30);
            p.g.rotation.y = 0;
          }
        } else if (p.state === "inside" && p.timer < 0) {
          p.way = [{ x: p.door.sx, z: p.door.sz }];
          p.state = "walk";
          p.inward = false;
        }
      } else if (p.job === "sweep" || p.job === "jog") {
        if (p.state === "idle") {
          p.way = [any(near(nearestCorner(p.g.position.x, p.g.position.z)))];
          p.state = "walk";
        } else if (arrived) p.state = "idle";
      }
    }
    function respawn(p) {
      p.dead = false;
      p.way = [];
      p.state = "idle";
      p.timer = 3;
      p.crossing = p.leaving = false;
      if (p.job === "driver" || p.job === "resident") {
        const d = any(doorsIn(cities[p.g.position.x > 376 ? 1 : 0]));
        p.g.position.set(d.sx, 0, d.sz);
      } else p.g.position.set(p.home0.x, 0, p.home0.z);
    }
    function update2(dt, player, traffic2) {
      for (const p of people) {
        const g = p.g, hidden = p.state === "inside" || p.state === "drive";
        if (p.down > 0) {
          p.down -= dt;
          if (p.down <= 0) {
            g.rotation.x = 0;
            if (p.dead) respawn(p);
          } else p.tag.visible = false;
          continue;
        }
        p.moving = false;
        think(p, dt, traffic2);
        const d = Math.hypot(g.position.x - player.x, g.position.z - player.z);
        g.visible = !(p.state === "inside" || p.state === "drive") && d < 120;
        p.tag.visible = g.visible && d < 9;
        p.tag.position.set(g.position.x, g.position.y + 2.05, g.position.z);
        if (!g.visible || d > 70) continue;
        p.t += dt * (p.job === "jog" ? 9 : 4.5);
        pose2(g, p.t, p.moving ? p.job === "jog" ? 0.95 : 0.6 : 0);
        if (!p.moving && (p.job === "build" || p.job === "sell" || p.job === "garden" || p.job === "shop" && p.state === "idle")) gesture2(g, p.t, p.job);
        if (p.job === "sweep") gesture2(g, p.t, "sweep");
      }
    }
    function adopt(traffic2) {
      for (const p of people) {
        const hidden = p.state === "inside" || p.state === "drive";
        p.way = [];
        p.crossing = p.leaving = false;
        p.down = 0;
        p.dead = false;
        p.g.rotation.x = 0;
        p.timer = rand(1, 8);
        if (p.job === "driver") {
          const car = p.car;
          if (car && traffic2.includes(car) && car.spot) car.owner = p;
          else p.car = null;
        }
        if (hidden) {
          const c = cities[p.g.position.x > 376 ? 1 : 0];
          p.door = doorsIn(c).reduce((a, b) => Math.hypot(a.x - p.g.position.x, a.z - p.g.position.z) < Math.hypot(b.x - p.g.position.x, b.z - p.g.position.z) ? a : b);
          p.state = "inside";
        } else p.state = "idle";
        if (p.job === "shop") p.door = p.post;
      }
    }
    const outdoors = () => people.filter((p) => p.state !== "inside" && p.state !== "drive");
    return { people, update: update2, outdoors, beside, freeSpot, adopt };
  }

  // police.js
  var EDGE = 9;
  var MAX_STARS = 5;
  var SEE = 80;
  var LOSE_AFTER = 14;
  function createPolice({ scene: scene2, roads: roads2, makeCar: makeCar2, makeOfficer: makeOfficer2, pose: pose2, nameTag: nameTag2, settle: settle2, collide: collide2, groundH: groundH2, say: say2, onFine: onFine2, onArrest: onArrest2, onEscape: onEscape2, offRoad: offRoad2, kerbPoint: kerbPoint2, human }) {
    const units = [];
    const S = { stars: 0, fled: false, grace: 0, lost: 0, spawn: 0, hold: 0, car: null, met: false, pinned: false, pinT: 0, seen: { x: 0, z: 0 } };
    let prev = null, time = 0;
    const flat2 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
    const pos = (o) => o.g.position;
    const LEVEL = { rob: 2, murder: 3, smuggle: 2, extort: 2, raid: 4, war: 3, theft: 2, light: 1, ram: 2, injure: 2, kill: 3, cop: 5 };
    const TEXT = {
      rob: "دزدی کردی! پلیس دنبالت است",
      murder: "قتل! پلیس دنبالت است",
      smuggle: "محموله لو رفت! پلیس دنبالت است",
      extort: "باج‌گیری گزارش شد!",
      raid: "حمله به کلانتری! همه‌ی مأمورها دنبالت‌اند",
      war: "درگیری مسلحانه گزارش شد!",
      theft: "ماشین دزدیدی! پلیس دنبالت است",
      light: "از چراغ قرمز رد شدی! بزن کنار و منتظر پلیس بمان",
      ram: "به ماشین پلیس کوبیدی!",
      injure: "یک عابر را زخمی کردی! پلیس دنبالت است",
      kill: "یک نفر را کشتی! پلیس دنبالت است",
      cop: "مأمور پلیس را کشتی!"
    };
    function crime(type, P2) {
      let stars = Math.max(S.stars, LEVEL[type]);
      if (S.stars && (type === "kill" || type === "injure" || type === "light")) stars = Math.max(stars, S.stars + 1);
      stars = Math.min(MAX_STARS, stars);
      if (!S.stars) {
        S.fled = false;
        S.car = null;
        S.spawn = 1.5;
        S.grace = stars === 1 ? 15 : 8;
      } else if (S.stars === 1 && stars > 1) S.grace = Math.min(S.grace, 8);
      if (P2.car) S.car = P2.car;
      S.stars = stars;
      S.lost = 0;
      S.seen = { x: P2.x, z: P2.z };
      say2(TEXT[type]);
    }
    function checkRedLight(P2) {
      const now = P2.car ? { x: P2.x, z: P2.z } : null, was = prev;
      prev = now;
      if (!now || !was || Math.abs(P2.car.v) < 2) return;
      const L = lights(), line = STOP - 1;
      for (const n of roads2.nodes) {
        if (!n.lit) continue;
        const ax = Math.abs(now.x - n.x), az = Math.abs(now.z - n.z);
        if (ax > STOP + 3 || az > STOP + 3) continue;
        const px = Math.abs(was.x - n.x), pz = Math.abs(was.z - n.z);
        if (az < EDGE && px > line && ax <= line && L.ew === "r" || ax < EDGE && pz > line && az <= line && L.ns === "r") return crime("light", P2);
      }
    }
    const nearestNode = (p) => roads2.nodes.reduce((a, b) => flat2(b, p) < flat2(a, p) ? b : a);
    function route3(from, to) {
      const back2 = /* @__PURE__ */ new Map([[from, null]]), queue = [from];
      for (const n of queue) {
        if (n === to) break;
        for (const m of n.next) if (!back2.has(m)) {
          back2.set(m, n);
          queue.push(m);
        }
      }
      const out = [];
      for (let n = to; n; n = back2.get(n)) out.unshift({ x: n.x, z: n.z });
      return out;
    }
    function clear(a, b) {
      const d = flat2(a, b), steps = Math.ceil(d / 1.5);
      for (let k = 1; k < steps; k++) {
        const x = a.x + (b.x - a.x) * k / steps, z = a.z + (b.z - a.z) * k / steps;
        if (collide2(x, z, 1.1, groundH2(x, z) + 0.3) || offRoad2(x, z) > 0) return false;
      }
      return true;
    }
    function spawn(P2) {
      const free = (n2) => units.every((u) => flat2(pos(u.car), n2) > 12);
      let list = roads2.nodes.filter((n2) => {
        const d = flat2(n2, P2);
        return d > 60 && d < 160 && free(n2);
      });
      if (!list.length) list = roads2.nodes.filter((n2) => flat2(n2, P2) > 40 && free(n2));
      if (!list.length) return;
      const n = list[Math.floor(Math.random() * list.length)];
      const car = makeCar2(n.x, n.z), officer = makeOfficer2(), tag2 = nameTag2("پلیس");
      officer.visible = false;
      tag2.visible = false;
      scene2.add(tag2);
      units.push({ car, officer, tag: tag2, v: 0, way: [], think: 0, foot: false, down: 0, t: 0, blocking: false, waited: 0 });
    }
    function remove(u) {
      scene2.remove(u.car.g, u.officer, u.tag);
      units.splice(units.indexOf(u), 1);
    }
    function end() {
      while (units.length) remove(units[0]);
      S.stars = 0;
      S.fled = false;
      S.lost = 0;
      S.hold = 0;
      S.car = null;
      S.met = false;
      S.pinned = false;
      S.pinT = 0;
    }
    const SLOTS = [0, Math.PI, Math.PI / 2, -Math.PI / 2];
    const speedOf = (P2) => P2.car ? Math.abs(P2.car.v) : P2.moving ? 5 : 0;
    function segmentDistance(a, b, p) {
      const dx = b.x - a.x, dz = b.z - a.z, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.z - a.z) * dz) / (dx * dx + dz * dz || 1)));
      return Math.hypot(a.x + dx * t - p.x, a.z + dz * t - p.z);
    }
    function slot(u, P2, at2) {
      const heading = P2.car ? P2.car.yaw + (P2.car.v < -0.5 ? Math.PI : 0) : P2.yaw, n = units.some((o) => o !== u && o.blocking) ? units.indexOf(u) % 3 + 1 : 0;
      for (const angle of [heading + SLOTS[n], heading + SLOTS[(n + 2) % 4], heading + SLOTS[(n + 1) % 4], heading + SLOTS[(n + 3) % 4]]) {
        const gap = (P2.car ? 4.6 : 3.4) + (angle === heading ? speedOf(P2) * 0.45 : 0);
        const p = { x: P2.x + Math.sin(angle) * gap, z: P2.z + Math.cos(angle) * gap };
        if (!collide2(p.x, p.z, 1.1, groundH2(p.x, p.z) + 0.3) && offRoad2(p.x, p.z) <= 0 && clear(P2, p)) return { ...p, yaw: angle + Math.PI / 2, angle };
      }
      return null;
    }
    function turn2(c, yaw, k) {
      c.yaw += Math.atan2(Math.sin(yaw - c.yaw), Math.cos(yaw - c.yaw)) * Math.min(1, k);
    }
    function drive(u, P2, dt) {
      const c = u.car, at2 = pos(c), seen = S.lost < 4;
      let d = flat2(at2, { x: P2.x, z: P2.z });
      const room = P2.car ? 3.6 : 2.4;
      const close = seen && d < 30 && Math.abs(groundH2(at2.x, at2.z) - P2.y) < 2;
      let goal = seen ? { x: P2.x, z: P2.z } : S.seen, block = null;
      if (u.blocking && (!seen || d > (P2.car ? 9 : 8))) u.blocking = false;
      if (close && !u.blocking && !S.pinned) block = slot(u, P2, at2);
      if (block) {
        goal = block;
        if (segmentDistance(at2, block, P2) < room + 0.2) {
          const rx = Math.cos(block.angle), rz = -Math.sin(block.angle);
          const s = (at2.x - P2.x) * rx + (at2.z - P2.z) * rz < 0 ? -1 : 1;
          goal = { x: P2.x + rx * s * 6.5 + Math.sin(block.angle) * 2, z: P2.z + rz * s * 6.5 + Math.cos(block.angle) * 2 };
        }
      }
      const onPave = !P2.car && offRoad2(P2.x, P2.z) > 0;
      if (onPave && seen) goal = kerbPoint2(P2.x, P2.z);
      const gap = flat2(at2, goal);
      if ((u.think -= dt) <= 0) {
        u.think = block ? 0.2 : 0.8;
        u.direct = gap < 45 && clear(at2, goal);
        if (!u.direct) {
          const way = route3(nearestNode(at2), nearestNode(goal));
          if (way.length > 1 && flat2(at2, way[1]) < flat2(way[0], way[1]) + 2) way.shift();
          way.push({ x: goal.x, z: goal.z });
          u.way = way;
        }
      }
      const to = u.direct ? block ? goal : { x: goal.x, z: goal.z } : u.way[0];
      const arrived = block && goal === block && gap < 1.1;
      const stay = u.blocking || onPave && gap < 4 || arrived || S.pinned && d < 16 || !block && d < (P2.car ? 6 : 5) && (u.direct || clear(at2, goal));
      const max = 17 + S.stars * 2.8;
      const want = !to || stay || !seen && d < 8 ? 0 : block ? Math.min(max, 3 + gap * 2.2) : u.way.length > 1 && !u.direct && flat2(at2, to) < 9 ? 11 : max;
      u.v += Math.max(-30 * dt, Math.min(9 * dt, want - u.v));
      if (stay) u.v = 0;
      if (u.v > 0.3 && to) {
        const l = flat2(at2, to), step = Math.min(u.v * dt, l);
        const x = at2.x + (to.x - at2.x) / (l || 1) * step, z = at2.z + (to.z - at2.z) / (l || 1) * step;
        const next = Math.hypot(x - P2.x, z - P2.z);
        if (next < room && next < d) {
          u.v = 0;
          u.think = 0;
        } else if (u.direct && collide2(x, z, 1.1, groundH2(x, z) + 0.3)) {
          u.v = 0;
          u.direct = false;
          u.think = 0;
        } else {
          if (l > 0.3) turn2(c, Math.atan2(to.x - at2.x, to.z - at2.z), dt * 8);
          const kerb = (a, b) => offRoad2(a, b) > 0 && offRoad2(a, b) > offRoad2(at2.x, at2.z) + 1e-6;
          if (!kerb(x, z)) {
            at2.x = x;
            at2.z = z;
          } else if (!kerb(x, at2.z)) at2.x = x;
          else if (!kerb(at2.x, z)) at2.z = z;
          else u.v = 0;
          for (const w of c.wheels) w.spin.rotation.x += step / (c.radius || 0.36);
        }
        if (!u.direct && flat2(at2, to) < 1.5) u.way.shift();
      }
      d = flat2(at2, { x: P2.x, z: P2.z });
      u.waited = close && d < 9 && speedOf(P2) < 1 && u.v < 1 ? u.waited + dt : 0;
      if (arrived || u.waited > 6) u.blocking = true;
      if (u.blocking) turn2(c, Math.atan2(P2.x - at2.x, P2.z - at2.z) + Math.PI / 2, dt * 6);
      if (!S.pinned && speedOf(P2) < 6 && (u.blocking && d < (P2.car ? 7.5 : 6) || onPave && seen && flat2(at2, goal) < 9)) {
        u.blocking = true;
        S.pinned = true;
        S.pinT = 0;
        say2("راهت بسته شد! دیگر نمی‌توانی حرکت کنی");
      }
      settle2(c);
      if (S.pinned && u.v < 1 && d < 45) {
        u.foot = true;
        u.officer.visible = true;
        const x = at2.x + (P2.x - at2.x) / (d || 1) * 1.5, z = at2.z + (P2.z - at2.z) / (d || 1) * 1.5;
        u.officer.position.set(x, groundH2(x, z), z);
      }
    }
    function walk(u, P2, dt) {
      const g = u.officer, d = flat2(g.position, P2), stop = P2.car ? 2.2 : 1.2;
      if (d > 20 || P2.car && Math.abs(P2.car.v) > 4) {
        u.foot = false;
        g.visible = false;
        u.think = 0;
        return;
      }
      let moving = false;
      if (d > stop) {
        const v = Math.min(d - stop, 6.5 * dt), x = g.position.x + (P2.x - g.position.x) / d * v, z = g.position.z + (P2.z - g.position.z) / d * v;
        if (!collide2(x, g.position.z, 0.4, g.position.y)) g.position.x = x;
        if (!collide2(g.position.x, z, 0.4, g.position.y)) g.position.z = z;
        moving = true;
      }
      g.position.y = Math.max(groundH2(g.position.x, g.position.z), Math.min(P2.y, g.position.y + 4 * dt));
      g.rotation.y = Math.atan2(P2.x - g.position.x, P2.z - g.position.z);
      u.t += dt * 9;
      pose2(g, u.t, moving ? 0.9 : 0);
    }
    let waited = 0;
    function update2(dt, P2) {
      if (S.stars && human()) {
        while (units.length) remove(units[0]);
        S.pinned = false;
        S.lost = 0;
        if ((waited += dt) > 180) {
          waited = 0;
          end();
          onEscape2();
        }
        return;
      }
      waited = 0;
      time += dt;
      checkRedLight(P2);
      if (!S.stars) return;
      let dmin = Infinity;
      for (const u of units) dmin = Math.min(dmin, flat2(pos(u.car), P2), u.foot ? flat2(u.officer.position, P2) : Infinity);
      if (dmin < SEE) {
        S.lost = 0;
        S.seen = { x: P2.x, z: P2.z };
      } else if (S.met) S.lost += dt;
      const moving = !S.pinned && (P2.car ? Math.abs(P2.car.v) > 3 : P2.moving);
      if (!S.fled && moving && (S.grace -= dt) <= 0) {
        S.fled = true;
        S.stars = Math.min(MAX_STARS, Math.max(2, S.stars + (S.stars === 1 ? 1 : 0)));
        say2("داری فرار می‌کنی! اگر بگیرنت ماشینت توقیف می‌شود");
      }
      if (S.fled && P2.car) S.car = P2.car;
      for (const u of [...units]) if (flat2(pos(u.car), P2) > 340 || units.indexOf(u) >= S.stars) remove(u);
      if (units.length < S.stars && S.lost < 6 && (S.spawn -= dt) <= 0) {
        spawn(P2);
        S.spawn = 1.2;
        S.met = true;
      }
      let caught = false;
      for (const u of units) {
        const tagAt = u.foot ? u.officer.position : null;
        u.tag.visible = !!tagAt && u.down <= 0;
        if (tagAt) u.tag.position.set(tagAt.x, tagAt.y + 2.1, tagAt.z);
        const on = Math.floor(time * 6) % 2;
        u.car.bar?.forEach((m, i) => m.visible = i === on);
        if (u.down > 0) continue;
        if (u.foot) walk(u, P2, dt);
        else drive(u, P2, dt);
        if (u.foot && flat2(u.officer.position, P2) < (P2.car ? 2.8 : 1.7) && Math.abs(u.officer.position.y - P2.y) < 1.5 && (!P2.car || Math.abs(P2.car.v) < 1.5)) caught = true;
      }
      S.hold = caught ? S.hold + dt : Math.max(0, S.hold - dt);
      if (S.pinned) {
        S.pinT += dt;
        if (!units.some((u) => u.blocking || u.foot)) S.pinned = false;
        else if (S.pinT > 10) S.hold = 2;
      }
      if (S.hold > 1.2) {
        const info = { stars: S.stars, fled: S.fled, car: S.fled ? S.car : null };
        end();
        return info.stars === 1 && !info.fled ? onFine2(info) : onArrest2(info);
      }
      if (S.lost > LOSE_AFTER) {
        const info = { stars: S.stars, fled: true, car: S.car || P2.car };
        end();
        onEscape2(info);
      }
    }
    function runOver(P2) {
      for (const u of units) {
        if (u.down > 0) {
          continue;
        }
        if (!u.foot || Math.hypot(u.officer.position.x - P2.x, u.officer.position.z - P2.z) >= 2.3) continue;
        u.down = 1e9;
        u.officer.rotation.x = -Math.PI / 2;
        crime("cop", P2);
      }
    }
    const remote = /* @__PURE__ */ new Set();
    const encode = () => !S.stars ? [] : [S.stars, ...units.flatMap((u) => [
      pos(u.car).x,
      pos(u.car).z,
      u.car.yaw,
      u.down > 0 ? 2 : u.foot ? 1 : 0,
      u.officer.position.x,
      u.officer.position.z
    ])];
    function hide(o) {
      if (!o.law) return;
      for (const u of o.law.units) scene2.remove(u.car.g, u.officer);
      if (o.law.tag) scene2.remove(o.law.tag);
      remote.delete(o.law);
      o.law = null;
    }
    function show(o, data, k, dt, head) {
      const stars = Math.min(MAX_STARS, Math.floor(data[0]) || 0);
      if (stars < 1) return hide(o);
      const law = o.law ??= { units: [], stars: 0, tag: null };
      remote.add(law);
      if (law.stars !== stars) {
        if (law.tag) scene2.remove(law.tag);
        law.tag = nameTag2("★".repeat(stars));
        law.stars = stars;
        scene2.add(law.tag);
      }
      law.tag.position.set(head.x, head.y + 0.45, head.z);
      const n = Math.min(MAX_STARS, Math.floor((data.length - 1) / 6));
      while (law.units.length > n) {
        const u = law.units.pop();
        scene2.remove(u.car.g, u.officer);
      }
      const on = Math.floor(performance.now() / 170) % 2;
      for (let i = 0; i < n; i++) {
        const [x, z, yaw, foot, ox, oz] = data.slice(1 + i * 6, 7 + i * 6);
        let u = law.units[i];
        if (!u) {
          u = law.units[i] = { car: makeCar2(x, z), officer: makeOfficer2(), t: 0, foot: false };
          u.car.yaw = yaw;
        }
        const c = u.car, at2 = pos(c), far = Math.hypot(x - at2.x, z - at2.z) > 25, f = far ? 1 : k;
        const step = Math.hypot(x - at2.x, z - at2.z) * f;
        at2.x += (x - at2.x) * f;
        at2.z += (z - at2.z) * f;
        c.yaw += Math.atan2(Math.sin(yaw - c.yaw), Math.cos(yaw - c.yaw)) * f;
        settle2(c);
        for (const w of c.wheels) w.spin.rotation.x += step / (c.radius || 0.36);
        c.bar?.forEach((m, j) => m.visible = j === on);
        const g = u.officer;
        g.visible = foot > 0;
        if (foot > 0) {
          if (!u.foot) g.position.set(ox, groundH2(ox, oz), oz);
          const dx = ox - g.position.x, dz = oz - g.position.z, moving = Math.hypot(dx, dz) > 0.25;
          g.position.x += dx * k;
          g.position.z += dz * k;
          g.position.y = Math.max(groundH2(g.position.x, g.position.z), head.y - 2.3);
          if (moving) g.rotation.y = Math.atan2(dx, dz);
          g.rotation.x = foot === 2 ? -Math.PI / 2 : 0;
          u.t += dt * 9;
          pose2(g, u.t, moving && foot === 1 ? 0.9 : 0);
        }
        u.foot = foot > 0;
      }
    }
    const remoteCars = () => [...remote].flatMap((l) => l.units.map((u) => u.car));
    const remoteOfficers = () => [...remote].flatMap((l) => l.units.filter((u) => u.officer.visible && u.officer.rotation.x === 0).map((u) => u.officer));
    return {
      state: S,
      units,
      crime,
      update: update2,
      runOver,
      end,
      LOSE_AFTER,
      encode,
      show,
      hide,
      cars: () => units.map((u) => u.car).concat(remoteCars()),
      officers: () => units.filter((u) => u.foot && u.down <= 0).map((u) => u.officer).concat(remoteOfficers())
    };
  }

  // taxi.js
  var YELLOW = 16171548;
  var fare = (metres) => Math.max(8e4, Math.min(35e4, Math.round(metres / 2) * 1e3));
  var any2 = (list) => list[Math.floor(Math.random() * list.length)];
  var away = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  var length = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.z - b.z);
  function createTaxis({ scene: scene2, cities, life: life2, traffic: traffic2, makeCar: makeCar2, spawnNPC: spawnNPC2, pose: pose2, nameTag: nameTag2 }) {
    let made = 0;
    function person2() {
      const g = spawnNPC2(made++);
      scene2.add(g);
      g.visible = false;
      return { g, t: 0 };
    }
    const kerb = (s) => life2.beside({ g: { position: s }, yaw: s.yaw });
    function walk(p, to, dt, speed = 2.6) {
      p.moving = true;
      const at2 = p.g.position, d = away(at2, to);
      if (d < 0.15) {
        p.moving = false;
        pose2(p.g, p.t, 0);
        return true;
      }
      const step = Math.min(d, speed * dt);
      at2.x += (to.x - at2.x) / d * step;
      at2.z += (to.z - at2.z) / d * step;
      p.g.rotation.y = Math.atan2(to.x - at2.x, to.z - at2.z);
      p.t += dt * 7;
      pose2(p.g, p.t, 0.7);
      return false;
    }
    const show = (p, s) => {
      const k = kerb(s);
      p.g.position.set(k.x, 0, k.z);
      p.g.visible = true;
      p.g.rotation.y = s.yaw + Math.PI / 2;
      pose2(p.g, 0, 0);
    };
    function findSpot(from, min, max, city) {
      for (let i = 0; i < 60; i++) {
        const s = life2.freeSpot(city || any2(cities));
        if (!s) continue;
        const d = length(from, s);
        if (d >= min && d <= max) return s;
      }
      return life2.freeSpot(city || any2(cities));
    }
    const cabs = [];
    const riders2 = [0, 1, 2, 3, 4].map(() => ({ ...person2(), busy: false, moving: false }));
    function newCab(city) {
      const s = life2.freeSpot(city), rider2 = riders2.find((r) => !cabs.some((c) => c.rider === r));
      if (!s || !rider2) return false;
      const car = makeCar2(YELLOW, s.x, s.z, s.yaw, "taxi");
      car.spot = s;
      traffic2.push(car);
      cabs.push({ car, city, rider: rider2, state: "idle", timer: 1 + Math.random() * 6 });
      return true;
    }
    for (const k of [0, 0, 1, 1, 1]) newCab(cities[k]);
    function adopt() {
      cabs.length = 0;
      for (const r of riders2) {
        r.busy = r.g.visible = false;
      }
      for (const car of traffic2) if (car.kind === "taxi" && car.spot && cabs.length < 5)
        cabs.push({ car, city: cities[car.g.position.x > 376 ? 1 : 0], rider: riders2[cabs.length], state: "idle", timer: 2 + Math.random() * 6 });
    }
    let refill = 30;
    function workCab(c, dt) {
      const car = c.car, p = c.rider;
      c.timer -= dt;
      if (c.state === "idle" && c.timer < 0) {
        const pickup = findSpot(car.spot, 40, 300, c.city);
        if (!pickup) return void (c.timer = 3);
        c.pickup = pickup;
        show(p, pickup);
        c.state = "go";
        driveTo(car, pickup, () => {
          c.state = "load";
        });
      } else if (c.state === "load") {
        if (walk(p, car.g.position, dt)) return;
        if (away(p.g.position, car.g.position) < 1.6) {
          const dest = findSpot(car.spot, 120, 600, Math.random() < 0.75 ? c.city : void 0);
          if (!dest) return;
          p.g.visible = false;
          c.state = "ride";
          driveTo(car, dest, () => {
            c.state = "unload";
            c.timer = 6;
            show(p, dest);
            c.off = { x: kerb(dest).x + Math.sin(dest.yaw) * 14, z: kerb(dest).z + Math.cos(dest.yaw) * 14 };
          });
        }
      } else if (c.state === "unload") {
        walk(p, c.off, dt, 1.4);
        if (c.timer < 0) {
          p.g.visible = false;
          c.state = "idle";
          c.timer = 2 + Math.random() * 6;
          c.city = cities[car.g.position.x > 376 ? 1 : 0];
        }
      }
    }
    const rider = person2(), label = nameTag2("مسافر");
    label.visible = false;
    scene2.add(label);
    const job = { on: false, phase: "pickup", spot: null, from: null, leaving: 0, count: 0, earned: 0 };
    function nextCall(from) {
      const s = findSpot(from, 60, 380, cities[from.x > 376 ? 1 : 0]);
      if (!s) return false;
      job.phase = "pickup";
      job.spot = s;
      return true;
    }
    function start(P2) {
      job.count = job.earned = 0;
      job.leaving = 0;
      rider.g.visible = false;
      if (!nextCall(P2)) return false;
      show(rider, job.spot);
      job.on = true;
      return true;
    }
    function stop() {
      job.on = false;
      job.spot = null;
      rider.g.visible = label.visible = false;
    }
    function work(P2, dt) {
      if (!job.on) return;
      const car = P2.car, stopped = car && Math.abs(car.v) < 1.5, near = car && away(car.g.position, job.spot) < 10;
      if (job.leaving > 0) {
        walk(rider, job.off, dt, 1.4);
        if ((job.leaving -= dt) <= 0) show(rider, job.spot);
      }
      if (job.phase === "pickup" && job.leaving <= 0 && stopped && near) {
        if (!walk(rider, car.g.position, dt, 3.5) || away(rider.g.position, car.g.position) > 1.8) return;
        const dest = findSpot(job.spot, 100, 600, Math.random() < 0.75 ? cities[job.spot.x > 376 ? 1 : 0] : void 0);
        if (!dest) return;
        rider.g.visible = false;
        job.from = job.spot;
        job.spot = dest;
        job.phase = "drop";
        return "picked";
      }
      if (job.phase === "drop" && stopped && near) {
        const pay = fare(length(job.from, job.spot)), here = job.spot, k = kerb(here);
        job.count++;
        job.earned += pay;
        show(rider, here);
        job.off = { x: k.x + Math.sin(here.yaw) * 14, z: k.z + Math.cos(here.yaw) * 14 };
        job.leaving = 4;
        nextCall(P2);
        return pay;
      }
    }
    function drive(dt) {
      for (const c of [...cabs]) {
        if (!traffic2.includes(c.car)) {
          c.rider.busy = c.rider.g.visible = false;
          cabs.splice(cabs.indexOf(c), 1);
          continue;
        }
        workCab(c, dt);
        c.rider.busy = c.state === "go" || c.state === "load" || c.state === "unload";
      }
      if (traffic2.filter((c) => c.kind === "taxi").length < 5 && (refill -= dt) <= 0) {
        newCab(any2(cities));
        refill = 30;
      }
    }
    function update2(dt, P2) {
      for (const r of riders2) r.g.visible = r.busy && away(r.g.position, P2) < 130;
      label.visible = job.on && rider.g.visible && job.phase === "pickup";
      if (label.visible) label.position.set(rider.g.position.x, rider.g.position.y + 2.3, rider.g.position.z);
    }
    const passenger = () => [rider.g.position.x, rider.g.position.z, job.on && rider.g.visible ? 1 : 0];
    return { job, start, stop, work, update: update2, drive, adopt, passenger, riders: riders2, cabs };
  }

  // sync.js
  var PER_CAR = 9;
  var PER_PERSON = 4;
  var turn = (from, to, k) => from + Math.atan2(Math.sin(to - from), Math.cos(to - from)) * k;
  var r1 = (v) => Math.round(v * 10) / 10;
  function createSync({ life: life2, taxis: taxis2, roads: roads2, traffic: traffic2, parked: parked2, models, makeCar: makeCar2, settle: settle2, pose: pose2 }) {
    const cars = /* @__PURE__ */ new Map();
    let top = -1, latest = null, fresh = false;
    const register3 = (c, id2 = top + 1) => {
      c.nid = id2;
      if (id2 < 1e5) top = Math.max(top, id2);
      cars.set(id2, c);
      return c;
    };
    [...parked2, ...traffic2].forEach((c) => register3(c));
    const all = () => {
      const list = traffic2.concat(parked2);
      for (const c of list) if (c.nid === void 0) register3(c);
      return list;
    };
    function snapshot2() {
      const list = all(), out = [list.length];
      for (const c of list) out.push(
        c.nid,
        models.indexOf(c.kind),
        c.color,
        r1(c.g.position.x),
        r1(c.g.position.z),
        r1(c.yaw * 10) / 10,
        r1(c.drive ? c.drive.v : c.v || 0),
        (traffic2.includes(c) ? 1 : 0) + (c.locked ? 2 : 0),
        Math.round(c.fuel)
      );
      const folk = [
        ...life2.people.map((p) => ({ g: p.g, shown: p.state !== "inside" && p.state !== "drive", down: p.down > 0, moving: p.moving })),
        ...taxis2.riders.map((r) => ({ g: r.g, shown: r.busy, down: false, moving: r.moving }))
      ];
      out.push(folk.length);
      for (const f of folk) out.push(r1(f.g.position.x), r1(f.g.position.z), r1(f.g.rotation.y), (f.shown ? 1 : 0) + (f.down ? 2 : 0) + (f.moving ? 4 : 0));
      return out;
    }
    function receive(w) {
      if (!Array.isArray(w) || w.length > 4e3 || !w.every(Number.isFinite)) return;
      latest = w;
      fresh = true;
    }
    function follow(dt, player, mine2, snap = false) {
      if (!latest) return;
      const w = latest, k = snap ? 1 : Math.min(1, dt * 8);
      let n = 1;
      for (let i = 0; i < w[0]; i++, n += PER_CAR) {
        const [id2, model, color, x, z, yaw, v, flags, fuel] = w.slice(n, n + PER_CAR);
        let c = cars.get(id2);
        if (!c) {
          c = register3(makeCar2(color, x, z, yaw, models[model] || "samand"), id2);
          (flags & 1 ? traffic2 : parked2).push(c);
        }
        if (mine2(c)) continue;
        const inTraffic = traffic2.indexOf(c);
        if (flags & 1 && inTraffic < 0) {
          const p = parked2.indexOf(c);
          if (p > 9) {
            parked2.splice(p, 1);
            traffic2.push(c);
          }
        } else if (!(flags & 1) && inTraffic >= 0) {
          traffic2.splice(inTraffic, 1);
          parked2.push(c);
          c.drive = null;
        }
        c.locked = !!(flags & 2);
        c.fuel = fuel;
        c.v = v;
        if (c.drive) c.drive = null;
        const at2 = c.g.position, f = Math.hypot(x - at2.x, z - at2.z) > 25 ? 1 : k, step = Math.hypot(x - at2.x, z - at2.z) * f;
        if (step < 1e-3 && Math.abs(yaw - c.yaw) < 1e-3 && !fresh) continue;
        at2.x += (x - at2.x) * f;
        at2.z += (z - at2.z) * f;
        c.yaw = turn(c.yaw, yaw, f);
        settle2(c);
        for (const wheel of c.wheels) wheel.spin.rotation.x += step / (c.radius || 0.36);
        c.g.visible = Math.hypot(at2.x - player.x, at2.z - player.z) < 170;
      }
      const count = w[n++];
      for (let i = 0; i < count; i++, n += PER_PERSON) {
        const [x, z, rot, flags] = w.slice(n, n + PER_PERSON);
        const p = life2.people[i], r = p ? null : taxis2.riders[i - life2.people.length], who = p || r;
        if (!who) continue;
        const g = who.g, shown = !!(flags & 1), down = !!(flags & 2) || (p?.hitUntil || 0) > performance.now(), moving = !!(flags & 4);
        const f = Math.hypot(x - g.position.x, z - g.position.z) > 6 ? 1 : k;
        g.position.x += (x - g.position.x) * f;
        g.position.z += (z - g.position.z) * f;
        g.rotation.y = turn(g.rotation.y, rot, f);
        g.rotation.x = down ? -Math.PI / 2 : 0;
        const d = Math.hypot(g.position.x - player.x, g.position.z - player.z);
        g.visible = shown && d < 120;
        if (p) {
          p.state = shown ? "idle" : "inside";
          p.down = down ? 1 : 0;
          p.moving = moving;
          p.tag.visible = g.visible && !down && d < 9;
          p.tag.position.set(g.position.x, g.position.y + 2.05, g.position.z);
        } else r.busy = shown;
        if (g.visible && d < 70 && !down) {
          who.t = (who.t || 0) + dt * (p?.job === "jog" ? 9 : 5);
          pose2(g, who.t, moving ? 0.6 : 0);
        }
      }
      fresh = false;
    }
    function locate(c) {
      const { x, z } = c.g.position, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      let best = null, score = Infinity;
      for (const a of roads2.nodes) for (const b of a.next) {
        const len = Math.hypot(b.x - a.x, b.z - a.z), dx = (b.x - a.x) / len, dz = (b.z - a.z) / len;
        const f = (x - a.x) * dx + (z - a.z) * dz, side = (x - a.x) * -dz + (z - a.z) * dx;
        if (f < 0 || f > len || side < 0 || fx * dx + fz * dz < 0.3) continue;
        if (side < score) {
          score = side;
          best = { a, b, f, side };
        }
      }
      return best && best.side < 12 ? best : null;
    }
    function adopt(player) {
      follow(0, player, () => false, true);
      for (const c of traffic2) {
        c.owner = null;
        c.drive = null;
        c.spot = null;
        const l = locate(c);
        if (!l) {
          const a = roads2.nodes[c.nid % roads2.nodes.length];
          startCruise(c, a, a.next[0], c.spec.cruise);
          continue;
        }
        if (Math.abs(l.side - CURB) < 1.2 && c.v < 0.2 && l.f > STOP && l.f < 96 - STOP) {
          c.spot = curbSpot(l.a, l.b, l.f);
          continue;
        }
        const x = c.g.position.x, z = c.g.position.z;
        startCruise(c, l.a, l.b, c.spec.cruise);
        c.drive.s = Math.max(0, Math.min(c.drive.path.total - 0.1, l.f - STOP));
        c.g.position.x = x;
        c.g.position.z = z;
        c.drive.v = c.v;
      }
      life2.adopt(traffic2);
      taxis2.adopt();
    }
    return { cars, register: register3, snapshot: snapshot2, receive, follow, adopt };
  }

  // money.js
  var WAGE = 1;
  var COIN = 1e3;
  var toman = (n) => {
    const v = Math.floor(n), say2 = (x, unit) => `${x.toLocaleString("fa", { maximumFractionDigits: 2 })} ${unit}`;
    return Math.abs(v) >= 1e9 ? say2(v / 1e9, "میلیارد تومان") : Math.abs(v) >= 1e6 ? say2(v / 1e6, "میلیون تومان") : say2(v, "تومان");
  };

  // shop.js
  var SHOP = { i: 2, j: 3, x: 704, z: 350 };
  var FOR_SALE = [
    ["peykan", 4e8, 15788758],
    ["p206", 18e8, 12597547],
    ["pickup", 21e8, 2060210],
    ["samand", 325e7, 10134445],
    ["suv", 8e9, 2237739],
    ["sport", 25e9, 16738816],
    ["porsche", 4e10, 15921906]
  ];
  var FIRST_ID = 1e5;
  var fa = (n) => n.toLocaleString("fa");
  function building(api2, nameTag2, scene2) {
    const dz = SHOP.z + 34;
    const box3 = (w, h, d, c, bx, y, z) => api2.box(w, h, d, c, bx, y, z + dz), solid2 = (bx, z, w, d, h) => api2.solid(bx, z + dz, w, d, h);
    const x = SHOP.x, WALL2 = 15328474, TRIM = 7158670;
    box3(32, 0.05, 30, 5593183, x, 0.04, -27);
    box3(28, 0.06, 16, 14209216, x, 0.06, -33);
    for (const [u, z, w, d] of [[0, -41, 28, 0.5], [-14, -33, 0.5, 16], [14, -33, 0.5, 16]]) {
      box3(w, 3.6, d, WALL2, x + u, 1.8, z);
      solid2(x + u, z, w, d, 3.6);
      box3(w + 0.1, 0.4, d + 0.1, TRIM, x + u, 3.8, z);
    }
    for (const u of [-14, 14]) box3(0.5, 5, 0.5, TRIM, x + u, 2.5, -25);
    box3(28.5, 0.7, 0.5, TRIM, x, 5.2, -25);
    box3(5, 1.05, 1.1, 8014376, x, 0.53, -36);
    box3(5.3, 0.1, 1.3, 3877408, x, 1.1, -36);
    solid2(x, -36, 5.3, 1.3, 1.15);
    const sign = nameTag2("بنگاه ماشین");
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(5);
    sign.position.set(x, 6.6, -25 + dz);
    scene2.add(sign);
  }
  function createShop({ specs, scene: scene2, parked: parked2, sync: sync2, makeCar: makeCar2, settle: settle2, solid: solid2, dealer: dealer2, nameTag: nameTag2, player, money, house: house2, ready, pay, say: say2, save, blocked }) {
    const owned = /* @__PURE__ */ new Map();
    const idOf = (i) => FIRST_ID + house2() * 10 + i;
    [[5, -9, -3], [4, 9, -3], [3, -9, 5], [1, 9, 5], [6, 0, 6]].forEach(([i, u, z]) => {
      const [kind, , color] = FOR_SALE[i], c = makeCar2(color, SHOP.x + u, SHOP.z + z, u < 0 ? 1.2 : -1.2, kind);
      solid2(c.g.position.x, c.g.position.z, 4.2, 2.8, 1.6);
    });
    dealer2.position.set(SHOP.x, 0, SHOP.z - 3.3);
    dealer2.rotation.y = 0;
    const tag2 = nameTag2("صاحب بنگاه");
    tag2.position.set(SHOP.x, 2.15, SHOP.z - 3.3);
    scene2.add(tag2);
    function spawn(i, x, z, yaw, fuel = 100) {
      const [kind, , color] = FOR_SALE[i];
      let c = sync2.cars.get(idOf(i));
      if (!c) {
        c = makeCar2(color, x, z, yaw, kind);
        sync2.register(c, idOf(i));
        parked2.push(c);
      }
      c.yaw = yaw;
      c.g.position.set(x, 0, z);
      c.fuel = fuel;
      settle2(c);
      owned.set(kind, c);
    }
    document.head.insertAdjacentHTML("beforeend", `<style>
#shopBtn{display:none;position:fixed;bottom:208px;right:12px;font-size:18px;padding:12px 22px;background:#6d3b8e}
#shop{display:none;position:fixed;inset:0;z-index:12;background:#000b;align-items:center;justify-content:center}
#shopBox{width:min(440px,92vw);max-height:90%;overflow:auto;background:#22202a;border-radius:14px;padding:14px;text-align:center}
#shopBox h2{margin:0 0 6px;color:#ffd23f}
.row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:8px 0;border-top:1px solid #fff2;text-align:right}
.row small{display:block;opacity:.7}.row button{min-width:96px}.row button:disabled{background:#555}
@media (max-height:480px){#shopBtn{bottom:92px;right:150px}}
</style>`);
    document.body.insertAdjacentHTML("beforeend", '<button id="shopBtn">دیدن ماشین‌ها</button><div id="shop"><div id="shopBox"><h2>بنگاه ماشین</h2><div id="shopMoney"></div><div id="shopList"></div><div id="shopNote"></div><button id="shopClose">بستن</button></div></div>');
    const el = (id2) => document.getElementById(id2);
    let open = false;
    function draw(note = "") {
      el("shopMoney").textContent = `نقد + کارت: ${toman(money())}`;
      el("shopNote").textContent = note;
      el("shopList").replaceChildren(...[...FOR_SALE.keys()].sort((a, b) => FOR_SALE[a][1] - FOR_SALE[b][1]).map((i) => {
        const [kind, price] = FOR_SALE[i];
        const s = specs[kind], row = document.createElement("div");
        row.className = "row";
        row.innerHTML = `<div>${s.name}<small>${toman(price)} — حداکثر ${fa(Math.round(s.boost * 3.6))} — ${fa(s.seats)} نفره</small></div>`;
        const b = document.createElement("button");
        b.textContent = owned.has(kind) ? "مال توست" : "خرید";
        b.disabled = owned.has(kind) || money() < price;
        b.onclick = () => buy(i);
        row.append(b);
        return row;
      }));
    }
    function buy(i) {
      const [kind, price] = FOR_SALE[i];
      if (!ready()) return draw("پیشرفتت هنوز خوانده نشده؛ کمی صبر کن");
      if (owned.has(kind) || money() < price) return;
      pay(price);
      spawn(i, SHOP.x - 13.5 + i * 4.5, SHOP.z + 16, 0);
      save();
      draw(`مبارک است! ${specs[kind].name} جلوی بنگاه منتظر توست`);
    }
    const near = () => {
      const p = player();
      return !p.car && !p.ride && !(p.dead > 0) && Math.hypot(p.x - SHOP.x, p.z - SHOP.z) < 2.8;
    };
    const show = (on) => {
      open = on;
      el("shop").style.display = on ? "flex" : "none";
      if (on) draw();
    };
    el("shopBtn").onclick = () => {
      if (near()) show(true);
    };
    el("shopClose").onclick = () => show(false);
    addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.code === "KeyE" && !e.repeat) {
        if (open) show(false);
        else if (el("shopBtn").style.display === "block") show(true);
      }
      if (e.code === "Escape") show(false);
    });
    return {
      get open() {
        return open;
      },
      hud(paused2) {
        el("shopBtn").style.display = !paused2 && !open && near() ? "block" : "none";
        if (paused2 && open) show(false);
      },
      // آیا این ماشین خریده‌ی بازیکن دیگری است؟
      foreign: (c) => c.nid >= FIRST_ID && Math.floor((c.nid - FIRST_ID) / 10) !== house2(),
      // ماشین خریده‌ی بازیکن دیگر که این دستگاه هنوز ندیده
      remote(id2, kind) {
        const sale = FOR_SALE.find((s) => s[0] === kind);
        if (id2 < FIRST_ID || !sale) return null;
        const c = makeCar2(sale[2], 0, 0, 0, kind);
        sync2.register(c, id2);
        parked2.push(c);
        return c;
      },
      // ذخیره: [مدل، x، z، جهت، بنزین]؛ ماشین توقیف‌شده با جای اصلی‌اش ذخیره می‌شود
      save: (backOf) => FOR_SALE.flatMap(([kind], i) => {
        const c = owned.get(kind);
        if (!c) return [];
        const at2 = backOf(c) || { x: c.g.position.x, z: c.g.position.z, yaw: c.yaw };
        return [[i, Math.round(at2.x * 10) / 10, Math.round(at2.z * 10) / 10, Math.round(at2.yaw * 100) / 100, Math.round(c.fuel)]];
      }),
      load(list) {
        if (!Array.isArray(list)) return;
        for (const e of list) if (Array.isArray(e) && FOR_SALE[e[0]] && e.every(Number.isFinite)) {
          if (blocked(e[1], e[2])) spawn(e[0], SHOP.x - 13.5 + e[0] * 4.5, SHOP.z + 16, 0, e[4]);
          else spawn(...e);
        }
      }
    };
  }

  // food.js
  var place = (kind, city, i, j) => ({ kind, city, i, j, x: (city === "new" ? 464 : 0) + (i + 0.5) * 96, z: j * 96 + 62 });
  var FOOD_PLACES = [place("market", "old", -1, -2), place("market", "new", 5, 0), place("restaurant", "old", -3, 2), place("restaurant", "new", 1, -3), { kind: "market", city: "third", x: 704, z: -1858 }, { kind: "restaurant", city: "third", x: 800, z: -1858 }];
  var FOODS = [
    ["آدامس", 0.5, 5e3],
    ["آب", 1, 1e4],
    ["چای", 2, 2e4],
    ["سیب", 5, 3e4],
    ["موز", 7, 5e4],
    ["نان", 15, 15e3],
    ["شیر", 14, 17e4],
    ["تخم‌مرغ", 12, 4e4],
    ["پنیر", 16, 22e4],
    ["خرما", 20, 25e4]
  ];
  var MEALS = [
    ["ساندویچ", 25, 2e5],
    ["همبرگر", 32, 45e4],
    ["پیتزا", 45, 65e4],
    ["قورمه‌سبزی", 50, 55e4],
    ["زرشک‌پلو با مرغ", 55, 6e5],
    ["چلوکباب کوبیده", 60, 7e5],
    ["دیزی", 65, 75e4],
    ["چلوکباب برگ", 70, 11e5],
    ["چلوکباب سلطانی", 85, 16e5]
  ];
  var OLD = [["مرغ و برنج", 9], ["چلوکباب", 10], ["ساندویچ", 7.5]];
  var EVERY = 60;
  var LOSS = 4;
  var fa2 = (n) => n.toLocaleString("fa", { maximumFractionDigits: 1 });
  function buildFood(api2, p, nameTag2, scene2) {
    const x = p.x, z = p.z, market = p.kind === "market", WALL2 = market ? 16053486 : 15785912, TRIM = market ? 3050327 : 11879215;
    const box3 = (w, h, d, c, bx, y, dz) => api2.box(w, h, d, c, bx, y, z + dz), solid2 = (bx, dz, w, d, h) => api2.solid(bx, z + dz, w, d, h);
    box3(28, 0.06, 18, 14278112, x, 0.06, 0);
    for (const [u, dz, w, d] of [[0, -9, 28, 0.5], [-14, 0, 0.5, 18], [14, 0, 0.5, 18]]) {
      box3(w, 3.4, d, WALL2, x + u, 1.7, dz);
      solid2(x + u, dz, w, d, 3.4);
      box3(w + 0.1, 0.5, d + 0.1, TRIM, x + u, 3.6, dz);
    }
    if (market) for (const u of [-10, -6, 6, 10]) {
      box3(1.2, 1.6, 8, 10252624, x + u, 0.8, -2);
      solid2(x + u, -2, 1.2, 8, 1.6);
      for (let k = 0; k < 8; k++) box3(1.3, 0.35, 0.6, [13912123, 14721072, 7319103, 2719929][(k + Math.abs(u)) % 4], x + u, 1.8, k - 5.5);
    }
    else for (const u of [-9, 9]) for (const dz of [-5, 0, 5]) {
      box3(2, 0.1, 1.4, 11879215, x + u, 0.8, dz);
      box3(0.2, 0.8, 0.2, 3877408, x + u, 0.4, dz);
      solid2(x + u, dz, 2, 1.4, 0.85);
      for (const k of [-1.4, 1.4]) box3(0.5, 0.5, 0.6, 7029032, x + u + k, 0.25, dz);
    }
    box3(5, 1.05, 1, 8014376, x, 0.53, -2);
    solid2(x, -2, 5, 1, 1.15);
    for (const u of [-14, 14]) box3(0.5, 4.6, 0.5, TRIM, x + u, 2.3, 9);
    box3(28.5, 0.8, 0.5, TRIM, x, 4.9, 9);
    const sign = nameTag2(market ? "سوپرمارکت" : "رستوران");
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(5);
    sign.position.set(x, 6.3, z + 9);
    scene2.add(sign);
  }
  function createFood({ player, money, pay, ready, say: say2, save, starve: starve2, ask }) {
    let energy = 100, t = 0, open = null;
    const bag = /* @__PURE__ */ new Map(), fridge = /* @__PURE__ */ new Map();
    document.getElementById("health").insertAdjacentHTML("afterend", '<div id="energyRow">انرژی: <b id="energyText"></b><span style="display:block;height:8px;background:#0008;border-radius:4px;overflow:hidden"><i id="energy" style="display:block;height:100%"></i></span></div>');
    document.head.insertAdjacentHTML("beforeend", `<style>
#marketBtn{display:none;position:fixed;bottom:208px;right:12px;font-size:18px;padding:12px 22px;background:#2e8b57}
#food{display:none;position:fixed;inset:0;z-index:12;background:#000b;align-items:center;justify-content:center}
#foodBox{width:min(420px,92vw);max-height:92%;overflow:auto;background:#1f2a26;border-radius:14px;padding:12px;text-align:center}
#foodBox h2{margin:0;color:#ffd23f}#foodBox h3{margin:8px 0 2px;font-size:14px;color:#8fe3c8}
@media (max-height:480px){#marketBtn{bottom:92px;right:150px}}
</style>`);
    document.body.insertAdjacentHTML("beforeend", '<button id="marketBtn">خرید خوراکی</button><div id="food"><div id="foodBox"><h2 id="foodTitle"></h2><div id="foodInfo"></div><div id="foodList"></div><button id="foodClose">بستن</button></div></div>');
    const el = (id2) => document.getElementById(id2);
    const info = (name) => FOODS.concat(OLD, MEALS).find((f) => f[0] === name);
    const add2 = (map2, name, n) => {
      const v = (map2.get(name) || 0) + n;
      v > 0 ? map2.set(name, v) : map2.delete(name);
    };
    const row = (text, label, off, click) => {
      const d = document.createElement("div");
      d.className = "row";
      const s = document.createElement("div");
      s.textContent = text;
      const b = Object.assign(document.createElement("button"), { textContent: label, disabled: off, onclick: () => {
        if (!ready()) return say2("کمی صبر کن");
        click();
        save();
        draw();
      } });
      d.append(s, b);
      return d;
    };
    const head = (text) => Object.assign(document.createElement("h3"), { textContent: text });
    function draw() {
      const list = [];
      el("foodTitle").textContent = { market: "سوپرمارکت", restaurant: "رستوران", fridge: "یخچال" }[open];
      el("foodInfo").textContent = `انرژی: ${fa2(energy)}٪` + (open !== "fridge" ? ` — نقد + کارت: ${toman(money())}` : "");
      if (open === "market") for (const [name, e, price] of FOODS)
        list.push(row(
          `${name} — انرژی ${fa2(e)}٪ — ${toman(price)} (در کیسه: ${fa2(bag.get(name) || 0)})`,
          "خرید",
          money() < price || (bag.get(name) || 0) >= 99,
          () => ask("market", name, price, () => {
            pay(price);
            add2(bag, name, 1);
            save();
            if (open) draw();
          })
        ));
      else if (open === "restaurant") for (const [name, e, price] of MEALS)
        list.push(row(
          `${name} — انرژی ${fa2(e)}٪ — ${toman(price)}`,
          "سفارش و خوردن",
          money() < price || energy >= 100,
          () => ask("chef", name, price, () => {
            pay(price);
            energy = Math.min(100, Math.round((energy + e) * 10) / 10);
            say2("نوش جان");
            save();
            if (open) draw();
          })
        ));
      else {
        list.push(head("داخل یخچال"));
        for (const [name, n] of fridge) list.push(row(
          `${name} × ${fa2(n)} — انرژی ${fa2(info(name)[1])}٪`,
          "بخور",
          energy >= 100,
          () => {
            add2(fridge, name, -1);
            energy = Math.min(100, Math.round((energy + info(name)[1]) * 10) / 10);
          }
        ));
        if (!fridge.size) list.push("خالی است");
        list.push(head("کیسه‌ی خرید"));
        for (const [name, n] of bag) list.push(row(
          `${name} × ${fa2(n)}`,
          "بگذار در یخچال",
          false,
          () => {
            const m = Math.min(n, 99 - (fridge.get(name) || 0));
            add2(fridge, name, m);
            add2(bag, name, -m);
          }
        ));
        if (!bag.size) list.push("خالی است؛ از سوپرمارکت خرید کن");
      }
      el("foodList").replaceChildren(...list);
    }
    const near = () => {
      const p = player();
      return p.car || p.ride || p.dead > 0 ? null : [...FOOD_PLACES, ...W4.stops.flatMap((c) => [{ x: c.x - 26, z: c.z - 12, kind: "restaurant" }, { x: c.x + 6, z: c.z - 12, kind: "market" }]), ...W4.food, ...openShops()].find((f) => Math.hypot(p.x - f.x, p.z - f.z) < 3)?.kind || null;
    };
    const show = (kind) => {
      open = kind;
      el("food").style.display = kind ? "flex" : "none";
      if (kind) draw();
    };
    el("marketBtn").onclick = () => {
      if (near()) show(near());
    };
    el("foodClose").onclick = () => show(null);
    addEventListener("keydown", (e) => {
      if (e.code === "Escape") return show(null);
      if (e.code !== "KeyE" || e.repeat || e.target.tagName === "INPUT") return;
      if (open && open !== "fridge") show(null);
      else if (el("marketBtn").style.display === "block") show(near());
    });
    const load = (map2, s) => {
      map2.clear();
      for (const [k, n] of Object.entries(s || {})) if (info(k) && Number.isInteger(n) && n > 0) map2.set(k, Math.min(n, 99));
    };
    return {
      get open() {
        return !!open;
      },
      get energy() {
        return energy;
      },
      openFridge: () => show("fridge"),
      tick(dt) {
        if (!ready() || (t += dt) < EVERY) return;
        t -= EVERY;
        const before = energy;
        energy = Math.max(0, Math.round((energy - LOSS) * 10) / 10);
        if (before > 20 && energy <= 20) say2("گرسنه‌ای؛ چیزی بخور");
        if (before > 0 && energy <= 0) say2("انرژی‌ات تمام شد؛ دیگر نمی‌توانی بدوی");
        if (energy <= 0) starve2();
        if (open) draw();
      },
      // بیمارستان به کسی که از گرسنگی افتاده غذا می‌دهد
      feed(min) {
        energy = Math.max(energy, min);
      },
      hud(paused2) {
        const at2 = !paused2 && !open && near();
        el("marketBtn").style.display = at2 ? "block" : "none";
        if (at2) el("marketBtn").textContent = at2 === "market" ? "خرید خوراکی" : "منوی رستوران";
        if (paused2 && open) show(null);
        el("energyText").textContent = fa2(energy) + "٪";
        el("energy").style.width = energy + "%";
        el("energy").style.background = energy > 50 ? "#8fd14f" : energy > 20 ? "#ffb020" : "#ff3b30";
      },
      save: () => ({ energy, et: Math.floor(t), bag: Object.fromEntries(bag), fridge: Object.fromEntries(fridge) }),
      load(s) {
        if (Number.isFinite(s.energy)) energy = Math.min(100, Math.max(0, s.energy));
        if (Number.isFinite(s.et)) t = Math.min(EVERY, Math.max(0, s.et));
        load(bag, s.bag);
        load(fridge, s.fridge);
      }
    };
  }

  // decor.js
  var import_BufferGeometryUtils = __toESM(require_BufferGeometryUtils());
  var CREAM = 16182486;
  var WOOD = 8014634;
  var DARK = 4861468;
  var WHITE = 16250609;
  var GOLD = 14263361;
  var STEEL = 10133928;
  var TEAL = 2858138;
  var BLACK = 1513500;
  var LEAF = 4164165;
  var CLAY = 11887676;
  var RUGS = [["#8c2f2a", "#1f2f5a"], ["#1f3b63", "#8c2f2a"], ["#7a2440", "#d9b36a"], ["#24584c", "#8c3a24"]];
  function createDecor(THREE6, mat2) {
    const cache3 = /* @__PURE__ */ new Map();
    function tex(key, w, h, draw, rx = 1, ry = 1, extra) {
      if (cache3.has(key)) return cache3.get(key);
      const c = document.createElement("canvas");
      c.width = w;
      c.height = h;
      draw(c.getContext("2d"), w, h);
      const t = new THREE6.CanvasTexture(c);
      t.colorSpace = THREE6.SRGBColorSpace;
      t.anisotropy = 4;
      t.wrapS = t.wrapT = THREE6.RepeatWrapping;
      t.repeat.set(rx, ry);
      const m = new THREE6.MeshLambertMaterial({ map: t, ...extra });
      cache3.set(key, m);
      return m;
    }
    const planks = () => tex("planks", 256, 256, (g) => {
      const tones = ["#b98552", "#ad7a49", "#c18e5b", "#a97645"];
      for (let i = 0; i < 8; i++) {
        for (let k = -1; k < 2; k++) {
          const y = k * 128 + i * 53 % 128;
          g.fillStyle = tones[(i * 3 + k + 5) % 4];
          g.fillRect(i * 32, y, 32, 128);
          g.fillStyle = "#6e4a2c";
          g.fillRect(i * 32, y, 32, 2);
        }
        g.fillStyle = "#6e4a2c";
        g.fillRect(i * 32, 0, 2, 256);
      }
    }, 4, 3.5);
    const tiles = (key, a, b, rx, ry) => tex(key, 128, 128, (g) => {
      for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        g.fillStyle = (i + j) % 2 ? a : b;
        g.fillRect(i * 64, j * 64, 64, 64);
      }
      g.strokeStyle = "#ffffffaa";
      g.lineWidth = 3;
      for (const p of [0, 64, 128]) {
        g.strokeRect(p, -4, 0, 136);
        g.strokeRect(-4, p, 136, 0);
      }
    }, rx, ry);
    const rug = (k) => tex("rug" + k, 256, 384, (g, w, h) => {
      const [main, second] = RUGS[k];
      const band = (m, c) => {
        g.fillStyle = c;
        g.fillRect(m, m, w - 2 * m, h - 2 * m);
      };
      const diamond = (x, y, a, b, c) => {
        g.fillStyle = c;
        g.beginPath();
        g.moveTo(x, y - b);
        g.lineTo(x + a, y);
        g.lineTo(x, y + b);
        g.lineTo(x - a, y);
        g.fill();
      };
      band(0, "#efe3c4");
      band(8, main);
      band(14, "#efe3c4");
      band(18, second);
      band(40, "#efe3c4");
      band(44, main);
      for (let x = 29; x < w; x += 24.7) {
        diamond(x, 29, 8, 8, "#e3b65c");
        diamond(x, h - 29, 8, 8, "#e3b65c");
      }
      for (let y = 53; y < h - 40; y += 23) {
        diamond(29, y, 8, 8, "#e3b65c");
        diamond(w - 29, y, 8, 8, "#e3b65c");
      }
      for (const [x, y] of [[44, 44], [w - 44, 44], [44, h - 44], [w - 44, h - 44]]) {
        diamond(x, y, 52, 70, second);
        diamond(x, y, 30, 42, "#e3b65c");
      }
      for (let y = 70; y < h - 60; y += 26) for (let x = 66; x < w - 60; x += 26) diamond(x + y / 26 % 2 * 6, y, 3, 3, "#efe3c4");
      diamond(w / 2, h / 2, 76, 116, "#efe3c4");
      diamond(w / 2, h / 2, 68, 104, second);
      diamond(w / 2, h / 2, 46, 70, "#e3b65c");
      diamond(w / 2, h / 2, 30, 46, main);
      diamond(w / 2, h / 2, 12, 18, "#efe3c4");
      for (const s of [-1, 1]) diamond(w / 2, h / 2 + s * 134, 14, 20, second);
    });
    const painting = (k) => tex("art" + k, 192, 128, (g, w, h) => {
      const sky2 = g.createLinearGradient(0, 0, 0, h);
      const [a, b, sand] = [["#5b4b8a", "#f2a65a", "#c98b4e"], ["#101a3a", "#3f5a8a", "#6b5a55"], ["#6fb7e6", "#e8f3f7", "#e0b877"]][k];
      sky2.addColorStop(0, a);
      sky2.addColorStop(0.75, b);
      g.fillStyle = sky2;
      g.fillRect(0, 0, w, h);
      g.fillStyle = k === 1 ? "#f4f1d8" : "#ffd36b";
      g.beginPath();
      g.arc(140, 44, 16, 0, 7);
      g.fill();
      g.fillStyle = sand;
      g.beginPath();
      g.moveTo(0, 96);
      g.quadraticCurveTo(60, 60, 120, 94);
      g.quadraticCurveTo(160, 112, w, 80);
      g.lineTo(w, h);
      g.lineTo(0, h);
      g.fill();
      g.fillStyle = "#3a2a22";
      g.fillRect(34, 56, 4, 34);
      for (let i = -2; i <= 2; i++) {
        g.beginPath();
        g.ellipse(36 + i * 9, 56 + Math.abs(i) * 4, 11, 3.5, i * 0.45, 0, 7);
        g.fill();
      }
    });
    const soft = (key, color, blend) => {
      if (cache3.has(key)) return cache3.get(key);
      const c = document.createElement("canvas");
      c.width = c.height = 64;
      const g = c.getContext("2d"), r = g.createRadialGradient(32, 32, 2, 32, 32, 32);
      r.addColorStop(0, `rgba(${color},1)`);
      r.addColorStop(1, `rgba(${color},0)`);
      g.fillStyle = r;
      g.fillRect(0, 0, 64, 64);
      const m = new THREE6.MeshBasicMaterial({ map: new THREE6.CanvasTexture(c), transparent: true, depthWrite: false, opacity: blend });
      cache3.set(key, m);
      return m;
    };
    const roof = new THREE6.MeshLambertMaterial({ color: 15985366, emissive: 6971474 });
    const glow = (c) => {
      const k = "glow" + c;
      if (!cache3.has(k)) cache3.set(k, new THREE6.MeshBasicMaterial({ color: c }));
      return cache3.get(k);
    };
    function rounded(w, h, d, r) {
      r = Math.min(r, w / 2.2, h / 2.2, d / 2.2);
      const s = new THREE6.Shape(), a = w / 2 - r, b = d / 2 - r;
      s.moveTo(-a, -d / 2 + r);
      s.lineTo(a, -d / 2 + r);
      s.lineTo(a, b);
      s.lineTo(-a, b);
      s.closePath();
      const g = new THREE6.ExtrudeGeometry(s, { depth: h - 2 * r, bevelThickness: r, bevelSize: r, bevelSegments: 2, curveSegments: 3 });
      g.rotateX(-Math.PI / 2);
      g.translate(0, -h / 2 + r, 0);
      return g;
    }
    function arch(width2, height) {
      const r = width2 / 2, s = new THREE6.Shape();
      s.moveTo(-r, 0);
      s.lineTo(r, 0);
      s.lineTo(r, height - r);
      s.absarc(0, height - r, r, 0, Math.PI, false);
      s.lineTo(-r, 0);
      return new THREE6.ShapeGeometry(s, 8);
    }
    function build2(n, o, Y2, plan, flip, wall, sofa) {
      const g = new THREE6.Group(), solids = [], bins = /* @__PURE__ */ new Map(), rugK = n + (n >> 3) & 3;
      let fridge;
      const put = (geo, material, x, y, z) => {
        geo.translate(o.x + x, Y2 + y, o.z + z);
        if (typeof material === "number") material = mat2(material);
        let list = bins.get(material);
        if (!list) bins.set(material, list = []);
        list.push(geo.index ? geo.toNonIndexed() : geo);
      };
      const merge = (from, to) => {
        for (const [material, list] of from) to.add(new THREE6.Mesh((0, import_BufferGeometryUtils.mergeGeometries)(list), material));
      };
      const solid2 = (w, d, x, z) => solids.push([o.x + x - w / 2, o.x + x + w / 2, o.z + z - d / 2, o.z + z + d / 2]);
      const box3 = (w, h, d, c, x, y, z) => put(new THREE6.BoxGeometry(w, h, d), c, x, y, z);
      const soft3 = (w, h, d, c, x, y, z, r = 0.08) => put(rounded(w, h, d, r), c, x, y, z);
      const cyl = (a, b, h, c, x, y, z, seg = 14) => put(new THREE6.CylinderGeometry(a, b, h, seg), c, x, y, z);
      const ball = (r, c, x, y, z, sy = 1) => {
        const geo = new THREE6.SphereGeometry(r, 10, 7);
        geo.scale(1, sy, 1);
        put(geo, c, x, y, z);
      };
      const flat2 = (w, d, material, x, y, z, turn2 = 0) => {
        const geo = new THREE6.PlaneGeometry(w, d);
        geo.rotateX(-Math.PI / 2);
        geo.rotateY(turn2);
        put(geo, material, x, y, z);
      };
      const shadow = (w, d, x, z, y = 0.035) => flat2(w * 1.35, d * 1.35, soft("shade", "0,0,0", 0.42), x, y, z);
      const plant = (x, z, s = 1) => {
        shadow(0.7 * s, 0.7 * s, x, z);
        cyl(0.24 * s, 0.17 * s, 0.4 * s, CLAY, x, 0.2 * s, z);
        for (const [dx, dy, dz, r] of [[0, 0.8, 0, 0.3], [0.18, 0.62, 0.08, 0.2], [-0.17, 0.66, -0.08, 0.22], [0.02, 1.08, 0.04, 0.18]]) ball(r * s, dy > 0.9 ? 5612370 : LEAF, x + dx * s, dy * s, z + dz * s, 1.15);
      };
      const lamp = (x, y, z) => {
        cyl(0.09, 0.14, 0.05, GOLD, x, y + 0.02, z);
        cyl(0.02, 0.02, 0.34, GOLD, x, y + 0.2, z);
        cyl(0.13, 0.24, 0.26, glow(16768922), x, y + 0.45, z);
        flat2(2, 2, soft("warm", "255,196,110", 0.4), x, 0.045, z);
      };
      box3(40, 0.1, 40, 1513244, 0, -0.4, 0);
      box3(14.4, 0.2, 12.4, DARK, 0, -0.14, 0);
      flat2(14, 12, planks(), 0, 5e-3, 0);
      const H3 = 3.1;
      const plaster = tex("wall" + wall, 8, 128, (c, w, h) => {
        c.fillStyle = "#" + wall.toString(16).padStart(6, "0");
        c.fillRect(0, 0, w, h);
        const s = c.createLinearGradient(0, 0, 0, h);
        for (const [at2, a] of [[0, 0.22], [0.18, 0], [0.8, 0.02], [1, 0.25]]) s.addColorStop(at2, `rgba(70,45,30,${a})`);
        c.fillStyle = s;
        c.fillRect(0, 0, w, h);
      });
      const windows = { "-1": [], 1: [] };
      plan.forEach((room, slot) => {
        if (room !== "w") windows[slot < 2 ? -1 : 1].push((slot % 2 ? 1 : -1) * flip * (room === "b" ? 5.7 : 4.5));
      });
      for (const [nx, nz] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
        const len = nx ? 12.4 : 14.4, dist = nx ? 7.1 : 6.1;
        const on = (w, h, d, c, u, y, depth) => box3(nx ? d : w, h, nx ? w : d, c, nx ? nx * (dist - depth) : u, y, nx ? u : nz * (dist - depth));
        const face = (geo, c, u, y, depth) => {
          geo.rotateY(nx ? -nx * Math.PI / 2 : nz > 0 ? Math.PI : 0);
          put(geo, c, nx ? nx * (dist - depth) : u, y, nx ? u : nz * (dist - depth));
        };
        on(len, H3, 0.2, plaster, 0, H3 / 2, 0);
        solid2(nx ? 0.2 : len, nx ? len : 0.2, nx * dist, nz * dist);
        on(len - 0.2, 0.14, 0.04, DARK, 0, 0.07, 0.12);
        on(len - 0.2, 0.12, 0.09, CREAM, 0, H3 - 0.06, 0.12);
        on(len - 0.4, 0.55, 0.04, 9067068, 0, 0.625, 0.11);
        on(len - 0.4, 0.07, 0.07, GOLD, 0, 0.93, 0.12);
        on(len - 0.4, 0.09, 0.05, TEAL, 0, H3 - 0.25, 0.11);
        const windowAt = (u) => {
          face(arch(1.7, 1.75), WOOD, u, 0.9, 0.115);
          face(arch(1.46, 1.55), glow(12575733), u, 0.99, 0.125);
          ["#d63b3b", "#e8b23a", "#2f9e6a", "#2f6fd0", "#d63b3b"].forEach((c, i) => face(new THREE6.CircleGeometry(0.1, 6), glow(c), u + (i - 2) * 0.25, 2.12 - Math.abs(i - 2) * 0.03 + (i === 2 ? 0.14 : 0), 0.135));
          for (const k of [-0.25, 0.25]) on(0.05, 1.05, 0.03, WOOD, u + k, 1.5, 0.135);
          on(1.5, 0.07, 0.04, WOOD, u, 1.98, 0.14);
          on(1.9, 0.09, 0.22, CREAM, u, 0.93, 0.18);
          for (const k of [-1, 1]) {
            for (let f = 0; f < 3; f++) on(0.13, 1.85, 0.09 + f % 2 * 0.04, sofa, u + k * (0.92 + f * 0.12), 1.55, 0.16);
            on(0.4, 0.09, 0.19, GOLD, u + k * 1.04, 1.25, 0.16);
          }
          on(2.6, 0.06, 0.06, GOLD, u, 2.52, 0.24);
        };
        const frame = (u, k, w = 1.3) => {
          on(w + 0.14, w * 0.66 + 0.14, 0.05, GOLD, u, 1.75, 0.12);
          face(new THREE6.PlaneGeometry(w, w * 0.66), painting(k), u, 1.75, 0.15);
        };
        if (nz > 0) {
          face(arch(2.2, 2.55), TEAL, 0, 0, 0.115);
          face(arch(1.9, 2.38), CREAM, 0, 0, 0.125);
          face(arch(1.6, 2.2), WOOD, 0, 0, 0.135);
          for (const u of [-0.38, 0.38]) for (const y of [0.55, 1.35]) on(0.55, 0.6, 0.03, DARK, u, y, 0.145);
          for (const u of [-0.12, 0.12]) ball(0.055, GOLD, u, 1.05, nz * (dist - 0.19));
          windows[1].forEach(windowAt);
        } else if (nz < 0) {
          windows[-1].forEach(windowAt);
          frame(0, n % 3, 1.7);
        } else plan.forEach((room, slot) => {
          if (room === "b" && (slot % 2 ? 1 : -1) * flip === nx) frame(slot < 2 ? -3 : 3, (n + 1) % 3);
        });
      }
      flat2(8, 1.9, rug(rugK + 1 & 3), 0, 0.02, -0.4, Math.PI / 2);
      box3(1.5, 0.03, 0.75, 10169388, 0, 0.025, 5.45);
      const inner = (w, d, x, z) => {
        box3(w, H3, d, plaster, x, H3 / 2, z);
        box3(w + 0.07, 0.12, d + 0.07, CREAM, x, H3 - 0.06, z);
        box3(w + 0.03, 0.13, d + 0.03, DARK, x, 0.065, z);
        solid2(w, d, x, z);
      };
      const doorway = (x, z, width2) => {
        box3(0.16, H3 - 2.35, width2, plaster, x, (H3 + 2.35) / 2, z);
        box3(0.23, 0.12, width2 + 0.2, CREAM, x, H3 - 0.06, z);
        for (const k of [-1, 1]) box3(0.24, 2.35, 0.1, WOOD, x, 1.175, z + k * (width2 / 2 - 0.03));
        box3(0.24, 0.12, width2 + 0.04, WOOD, x, 2.36, z);
        box3(0.26, 0.05, width2 + 0.16, GOLD, x, 2.45, z);
      };
      const ceiling = new THREE6.PlaneGeometry(14, 12);
      ceiling.rotateX(Math.PI / 2);
      put(ceiling, roof, 0, H3, 0);
      for (const x of [-5.6, -3.4, 3.4, 5.6, -0.95, 0.95]) box3(0.18, 0.12, 12, 9067058, x, H3 - 0.06, 0);
      const hanging = (x, z) => {
        cyl(0.015, 0.015, 0.4, DARK, x, H3 - 0.2, z);
        cyl(0.12, 0.34, 0.26, glow(16768922), x, H3 - 0.5, z);
        cyl(0.13, 0.13, 0.05, GOLD, x, H3 - 0.36, z);
        const halo = new THREE6.PlaneGeometry(2.6, 2.6);
        halo.rotateX(Math.PI / 2);
        put(halo, soft("halo", "255,190,100", 0.55), x, H3 - 0.125, z);
      };
      hanging(0, -3);
      hanging(0, 3);
      plan.forEach((room, slot) => {
        const sx = (slot % 2 ? 1 : -1) * flip, sz = slot < 2 ? -1 : 1;
        const X2 = (u) => sx * (2 + u), Z = (v) => sz * v;
        const f = (w, h, d, c, u, y, v, hard) => {
          box3(w, h, d, c, X2(u), y, Z(v));
          if (hard) solid2(w, d, X2(u), Z(v));
        };
        const r = (w, h, d, c, u, y, v, rad) => soft3(w, h, d, c, X2(u), y, Z(v), rad);
        const side = (a, b) => inner(0.16, b - a, X2(0), Z((a + b) / 2));
        const door = (a, b) => doorway(X2(0), Z((a + b) / 2), b - a);
        if (room !== "w") {
          box3(0.04, 0.72, 0.98, GOLD, sx * 1.9, 1.7, Z(1.1));
          const art = new THREE6.PlaneGeometry(0.86, 0.6);
          art.rotateY(-sx * Math.PI / 2);
          put(art, painting((n + slot) % 3), sx * 1.875, 1.7, Z(1.1));
        }
        if (room === "w") {
          hanging(X2(2.5), Z(1.5));
          hanging(X2(2.5), Z(4.5));
        } else hanging(X2(2.6), Z(3));
        inner(5, 0.16, sx * 4.5, 0);
        if (room === "w") {
          side(0, 0.8);
          side(2.2, 3.8);
          side(5.2, 6);
          door(0.8, 2.2);
          door(3.8, 5.2);
          inner(5, 0.16, sx * 4.5, sz * 3);
        } else {
          side(0, 2.2);
          side(3.8, 6);
          door(2.2, 3.8);
        }
        if (room === "l") {
          flat2(3.5, 4.6, rug(rugK), X2(2.7), 0.025, Z(3));
          shadow(0.6, 2.6, X2(4.62), Z(3));
          r(0.55, 0.45, 2.6, DARK, 4.65, 0.33, 3, 0.04);
          solid2(0.55, 2.6, X2(4.65), Z(3));
          for (const v of [1.9, 4.1]) f(0.35, 0.12, 0.08, GOLD, 4.65, 0.06, v);
          for (const v of [2.2, 3, 3.8]) f(0.03, 0.3, 0.7, WOOD, 4.36, 0.33, v);
          r(0.1, 1.05, 1.85, BLACK, 4.82, 1.25, 3, 0.03);
          {
            const geo = new THREE6.PlaneGeometry(1.7, 0.92);
            geo.rotateY(-sx * Math.PI / 2);
            put(geo, painting((n + 2) % 3), X2(4.75), 1.25, Z(3));
          }
          shadow(1.1, 2.9, X2(1.45), Z(3));
          solid2(0.9, 2.4, X2(1.6), Z(3));
          solid2(0.3, 2.4, X2(1.2), Z(3));
          r(1.1, 0.3, 2.9, sofa, 1.45, 0.27, 3, 0.1);
          r(0.36, 0.95, 2.9, sofa, 1.05, 0.6, 3, 0.15);
          for (const v of [1.68, 4.32]) r(1.1, 0.62, 0.3, sofa, 1.45, 0.44, v, 0.13);
          for (const v of [2.42, 3.58]) {
            r(0.82, 0.22, 1.12, sofa, 1.62, 0.5, v, 0.1);
            r(0.22, 0.48, 1.05, sofa, 1.3, 0.82, v, 0.1);
          }
          r(0.2, 0.42, 0.45, GOLD, 1.46, 0.8, 2.15, 0.09);
          r(0.2, 0.42, 0.45, CREAM, 1.46, 0.8, 3.85, 0.09);
          shadow(0.9, 1.3, X2(2.85), Z(3));
          solid2(0.8, 1.2, X2(2.9), Z(3));
          r(0.8, 0.09, 1.25, WOOD, 2.85, 0.43, 3, 0.03);
          for (const u of [2.55, 3.15]) for (const v of [2.48, 3.52]) f(0.08, 0.4, 0.08, DARK, u, 0.2, v);
          cyl(0.27, 0.27, 0.02, GOLD, X2(2.85), 0.49, Z(2.75));
          cyl(0.09, 0.12, 0.17, 3108816, X2(2.85), 0.58, Z(2.75));
          ball(0.035, GOLD, X2(2.85), 0.69, Z(2.75));
          for (const [du, dv] of [[0.17, 0.08], [-0.14, 0.13]]) cyl(0.04, 0.035, 0.09, 12604975, X2(2.85 + du), 0.545, Z(2.75 + dv));
          cyl(0.2, 0.11, 0.09, TEAL, X2(2.85), 0.52, Z(3.35));
          for (const [du, dv, c] of [[0.06, 0, 13842988], [-0.06, 0.03, 15241258], [0, -0.07, 9418810]]) ball(0.07, c, X2(2.85 + du), 0.6, Z(3.35 + dv));
          solid2(0.4, 0.4, X2(4.6), Z(5.5));
          plant(X2(4.55), Z(5.45), 1.15);
          f(0.55, 0.5, 0.55, DARK, 4.6, 0.25, 0.5);
          shadow(0.55, 0.55, X2(4.6), Z(0.5));
          lamp(X2(4.6), 0.5, Z(0.5));
          for (const u of [1.5, 2.6]) {
            r(0.95, 0.62, 0.22, 9187114, u, 0.36, 5.83, 0.1);
            r(0.55, 0.3, 0.05, 14923356, u, 0.38, 5.7, 0.02);
          }
        } else if (room === "k") {
          flat2(5, 6, tiles("kitchen", "#d9ccb4", "#f1e8d6", 5, 6), X2(2.5), 0.015, Z(3));
          shadow(0.9, 0.9, X2(4.5), Z(0.65));
          r(0.9, 1.95, 0.92, 15659508, 4.5, 0.98, 0.65, 0.07);
          solid2(0.9, 0.9, X2(4.5), Z(0.65));
          f(0.02, 0.025, 0.86, STEEL, 4.04, 1.3, 0.65);
          for (const y of [1.55, 0.9]) r(0.07, 0.42, 0.06, STEEL, 4, y, 0.95, 0.02);
          f(0.02, 0.2, 0.16, 13842988, 4.04, 1.66, 0.4);
          fridge = { x: o.x + sx * 5.6, z: o.z + sz * 0.9 };
          shadow(0.9, 3.8, X2(4.55), Z(3.5));
          solid2(0.8, 3.8, X2(4.55), Z(3.5));
          f(0.76, 0.82, 3.8, TEAL, 4.57, 0.47, 3.5);
          f(0.66, 0.08, 3.74, DARK, 4.6, 0.04, 3.5);
          r(0.92, 0.09, 3.9, 15525336, 4.53, 0.93, 3.5, 0.025);
          for (let i = 0; i < 5; i++) {
            const v = 1.98 + i * 0.76;
            f(0.025, 0.66, 0.66, 3583659, 4.18, 0.47, v);
            f(0.03, 0.04, 0.22, GOLD, 4.155, 0.72, v);
          }
          f(0.04, 0.55, 3.8, 15267058, 4.97, 1.25, 3.5);
          f(0.45, 0.7, 2.6, TEAL, 4.75, 1.95, 4.1);
          for (let i = 0; i < 3; i++) {
            f(0.025, 0.6, 0.8, 3583659, 4.51, 1.95, 3.25 + i * 0.86);
            f(0.03, 0.18, 0.04, GOLD, 4.49, 1.75, 3.55 + i * 0.86);
          }
          f(0.75, 0.03, 0.85, BLACK, 4.52, 0.99, 2.45);
          for (const u of [4.35, 4.7]) for (const v of [2.25, 2.65]) cyl(0.12, 0.12, 0.03, STEEL, X2(u), 1.01, Z(v));
          cyl(0.17, 0.15, 0.2, 12597547, X2(4.35), 1.12, Z(2.25));
          cyl(0.18, 0.18, 0.03, STEEL, X2(4.35), 1.23, Z(2.25));
          ball(0.04, BLACK, X2(4.35), 1.27, Z(2.25));
          cyl(0.13, 0.16, 0.22, STEEL, X2(4.7), 1.14, Z(2.65));
          ball(0.09, STEEL, X2(4.7), 1.3, Z(2.65));
          r(0.56, 0.04, 0.78, STEEL, 4.5, 0.99, 4.4, 0.015);
          f(0.4, 0.02, 0.6, 7173501, 4.48, 1.015, 4.4);
          cyl(0.025, 0.025, 0.3, STEEL, X2(4.85), 1.13, Z(4.4));
          f(0.28, 0.04, 0.04, STEEL, 4.72, 1.27, 4.4);
          cyl(0.11, 0.09, 0.2, CLAY, X2(4.65), 1.08, Z(5.15));
          for (const [du, dy] of [[0, 1.3], [0.08, 1.24], [-0.07, 1.22]]) ball(0.1, LEAF, X2(4.65 + du), dy, Z(5.15));
          shadow(1.7, 1.7, X2(2), Z(4.6));
          solid2(1.4, 1.4, X2(2), Z(4.6));
          cyl(0.8, 0.8, 0.07, WOOD, X2(2), 0.76, Z(4.6), 24);
          cyl(0.09, 0.11, 0.72, DARK, X2(2), 0.38, Z(4.6));
          cyl(0.4, 0.45, 0.05, DARK, X2(2), 0.04, Z(4.6));
          cyl(0.42, 0.42, 0.012, CREAM, X2(2), 0.803, Z(4.6), 24);
          cyl(0.06, 0.09, 0.22, 3108816, X2(2), 0.92, Z(4.6));
          for (const [du, dv, c] of [[0, 0, 14697323], [0.08, 0.05, 15909198], [-0.07, 0.04, 14697323]]) ball(0.07, c, X2(2 + du), 1.09, Z(4.6 + dv));
          for (const [v, back2] of [[3.55, -1], [5.6, 1]]) {
            shadow(0.55, 0.5, X2(2), Z(v));
            r(0.56, 0.1, 0.52, sofa, 2, 0.46, v, 0.035);
            r(0.56, 0.55, 0.09, WOOD, 2, 0.86, v + back2 * 0.23, 0.03);
            for (const du of [-0.22, 0.22]) for (const dv of [-0.2, 0.2]) f(0.06, 0.42, 0.06, DARK, 2 + du, 0.21, v + dv);
          }
          solid2(0.4, 0.4, X2(0.45), Z(5.55));
          plant(X2(0.45), Z(5.55));
        } else if (room === "b") {
          flat2(3.4, 4.2, rug(rugK + 2 & 3), X2(2.6), 0.025, Z(3));
          shadow(2.8, 2.2, X2(3.55), Z(3));
          solid2(2.6, 2, X2(3.6), Z(3));
          r(2.7, 0.34, 2.15, WOOD, 3.6, 0.26, 3, 0.07);
          r(2.5, 0.26, 2, WHITE, 3.55, 0.52, 3, 0.1);
          r(1.75, 0.2, 2.1, sofa, 3.15, 0.62, 3, 0.09);
          r(0.3, 0.21, 2.11, CREAM, 3.95, 0.63, 3, 0.09);
          r(0.5, 0.06, 2.13, GOLD, 2.75, 0.71, 3, 0.02);
          for (const v of [2.55, 3.45]) r(0.45, 0.18, 0.75, WHITE, 4.45, 0.72, v, 0.085);
          r(0.2, 1.25, 2.4, DARK, 4.9, 0.68, 3, 0.09);
          for (const v of [2.25, 3, 3.75]) r(0.07, 0.62, 0.66, sofa, 4.77, 0.95, v, 0.03);
          for (const v of [1.4, 4.6]) {
            shadow(0.6, 0.6, X2(4.6), Z(v));
            r(0.55, 0.52, 0.55, WOOD, 4.6, 0.28, v, 0.05);
            f(0.02, 0.04, 0.2, GOLD, 4.31, 0.38, v);
            solid2(0.55, 0.55, X2(4.6), Z(v));
            lamp(X2(4.62), 0.54, Z(v));
          }
          shadow(1.7, 0.8, X2(1.7), Z(5.55));
          r(1.6, 2.2, 0.7, WOOD, 1.7, 1.1, 5.55, 0.05);
          solid2(1.6, 0.7, X2(1.7), Z(5.55));
          for (const u of [1.32, 2.08]) {
            f(0.7, 1.95, 0.03, 9395252, u, 1.12, 5.19);
            f(0.04, 0.24, 0.03, GOLD, u + (u < 1.7 ? 0.25 : -0.25), 1.15, 5.16);
          }
          solid2(0.4, 0.4, X2(0.5), Z(0.55));
          plant(X2(0.5), Z(0.55));
        } else {
          flat2(5, 6, tiles("bath", "#5fb3b8", "#e6f4f3", 6, 7), X2(2.5), 0.015, Z(3));
          shadow(0.8, 0.7, X2(4.5), Z(1.5));
          solid2(0.7, 0.6, X2(4.3), Z(1.5));
          solid2(0.3, 0.7, X2(4.8), Z(1.5));
          cyl(0.27, 0.18, 0.42, WHITE, X2(4.3), 0.21, Z(1.5));
          cyl(0.31, 0.31, 0.07, WHITE, X2(4.3), 0.45, Z(1.5));
          cyl(0.2, 0.2, 0.01, 9425904, X2(4.3), 0.49, Z(1.5));
          r(0.28, 0.6, 0.7, WHITE, 4.78, 0.72, 1.5, 0.07);
          cyl(0.04, 0.04, 0.03, STEEL, X2(4.78), 1.04, Z(1.5));
          for (const [v, edge] of [[0.45, 0.11], [5.55, 5.95]]) {
            shadow(0.9, 0.6, X2(2), Z(v));
            solid2(0.8, 0.55, X2(2), Z(v));
            r(0.82, 0.7, 0.52, WOOD, 2, 0.4, v, 0.04);
            r(0.9, 0.1, 0.6, WHITE, 2, 0.81, v, 0.035);
            cyl(0.2, 0.15, 0.1, 14676987, X2(2), 0.9, Z(v));
            const back2 = v < 3 ? -1 : 1;
            cyl(0.022, 0.022, 0.2, STEEL, X2(2), 0.95, Z(v + back2 * 0.2));
            r(0.74, 0.86, 0.05, GOLD, 2, 1.5, edge, 0.02);
            f(0.64, 0.76, 0.02, 12577275, 2, 1.5, edge - back2 * 0.035);
          }
          shadow(1.7, 2.8, X2(4.15), Z(4.55));
          solid2(1.5, 2.6, X2(4.15), Z(4.55));
          r(1.55, 0.52, 2.65, WHITE, 4.15, 0.3, 4.55, 0.22);
          r(1.2, 0.04, 2.3, 5424350, 4.15, 0.57, 4.55, 0.015);
          for (const [du, dv] of [[0.2, 0.7], [-0.15, 0.85], [0.05, 0.5], [-0.3, 0.6], [0.3, 0.95]]) ball(0.13, WHITE, X2(4.15 + du), 0.6, Z(4.55 + dv), 0.55);
          cyl(0.03, 0.03, 1.5, STEEL, X2(4.9), 1.25, Z(3.45));
          f(0.3, 0.04, 0.04, STEEL, 4.76, 2, 3.45);
          cyl(0.12, 0.09, 0.05, STEEL, X2(4.62), 1.97, Z(3.45));
          flat2(0.9, 1.4, mat2(15308410), X2(2.7), 0.03, Z(4.5));
          f(0.05, 0.05, 0.8, STEEL, 4.93, 1.35, 5.3);
          f(0.06, 0.55, 0.6, 15308410, 4.9, 1.08, 5.3);
          solid2(0.4, 0.4, X2(0.5), Z(3.45));
          plant(X2(0.5), Z(3.45), 0.8);
        }
      });
      merge(bins, g);
      return { g, solids, fridge, o };
    }
    return { build: build2 };
  }

  // interiors.js
  var Y = 300;
  var PLANS = [["k", "b", "l", "w"], ["b", "w", "k", "l"], ["w", "l", "b", "k"], ["l", "k", "w", "b"]];
  var WALL = [15785912, 14213328, 15320242, 13621480];
  var SOFA = [9318235, 2059098, 3100559, 10506797];
  var origin = (n) => ({ x: -800 - n % 8 * 40, z: -600 + Math.floor(n % 64 / 8) * 40 });
  function createInteriors({ THREE: THREE6, scene: scene2, mat: mat2, doors: doors2, player, move, me, net: net2, say: say2, stars, openFridge }) {
    const built = /* @__PURE__ */ new Map(), owners = [];
    let inside = null, pending = null, visitor = null, actions = [], shown = "";
    const deco = createDecor(THREE6, mat2);
    function build2(n) {
      if (built.has(n)) return built.get(n);
      const room = deco.build(n, origin(n), Y, PLANS[n % 4], n >> 2 & 1 ? -1 : 1, WALL[n >> 3 & 3], SOFA[(n >> 3) + n & 3]);
      scene2.add(room.g);
      built.set(n, room);
      return room;
    }
    document.head.insertAdjacentHTML("beforeend", `<style>
#homeBtns{position:fixed;bottom:208px;right:12px;display:flex;flex-direction:column;gap:8px;align-items:flex-end}
#homeBtns button{font-size:17px;padding:10px 18px;background:#8a5a32}
#guest{display:none;position:fixed;top:32%;left:50%;transform:translateX(-50%);z-index:11;background:#000d;border-radius:12px;padding:12px 18px;text-align:center}
#guest button{margin:6px}
@media (max-height:480px){#homeBtns{bottom:92px;right:150px}}
</style>`);
    document.body.insertAdjacentHTML("beforeend", '<div id="homeBtns"></div><div id="guest"><div id="guestText"></div><button id="yes">راه بده</button><button id="no">رد کن</button></div>');
    const el = (id2) => document.getElementById(id2);
    function chime(kind) {
      try {
        const a = chime.a ??= new AudioContext();
        a.resume();
        const notes = kind === "ring" ? [[880, 0, 0.35], [660, 0.35, 0.5]] : [[120, 0, 0.09], [120, 0.18, 0.09], [120, 0.36, 0.09]];
        for (const [hz, at2, len] of notes) {
          const osc = a.createOscillator(), v = a.createGain(), t = a.currentTime + at2;
          osc.frequency.value = hz;
          v.gain.setValueAtTime(0.2, t);
          v.gain.exponentialRampToValueAtTime(1e-3, t + len);
          osc.connect(v).connect(a.destination);
          osc.start(t);
          osc.stop(t + len);
        }
      } catch {
      }
    }
    const front2 = (slot) => {
      const d = doors2[slot];
      return d && { x: d.x, z: d.z, f: d.f };
    };
    function enter2(house2, slot) {
      if (stars()) return say2("تا پلیس دنبالت است نمی‌توانی وارد خانه شوی");
      const r = build2(house2);
      inside = { house: house2, slot, ...r };
      move(r.o.x, Y, r.o.z + 4.8, Math.PI);
      say2("خوش آمدی");
    }
    function leave() {
      const d = front2(inside.slot);
      inside = null;
      visitor = null;
      el("guest").style.display = "none";
      move(d.x, null, d.z + d.f * 0.7, d.f > 0 ? 0 : Math.PI);
    }
    function ask(kind, owner, slot) {
      chime(kind);
      if (!net2()?.door) return say2("کسی در را باز نکرد (صاحب‌خانه آنلاین نیست)");
      if (pending && Date.now() - pending.at < 5e3) return say2("کمی صبر کن");
      const request = pending = { ...owner, slot, at: Date.now() };
      net2().door({ t: kind, from: me().name, to: owner.name });
      say2(kind === "ring" ? "زنگ زدی؛ منتظر بمان" : "در زدی؛ منتظر بمان");
      setTimeout(() => {
        if (pending === request) {
          pending = null;
          say2("کسی در را باز نکرد");
        }
      }, 2e4);
    }
    function answer(ok) {
      if (visitor) net2()?.door?.({ t: ok ? "yes" : "no", from: me().name, to: visitor });
      visitor = null;
      el("guest").style.display = "none";
    }
    el("yes").onclick = () => answer(true);
    el("no").onclick = () => answer(false);
    function choices() {
      const p = player(), near = (x, z, r) => Math.hypot(p.x - x, p.z - z) < r;
      if (p.car || p.ride || p.dead > 0) return [];
      if (inside) {
        if (near(inside.o.x, inside.o.z + 5.2, 1.3)) return [["خروج از خانه", leave]];
        return inside.fridge && near(inside.fridge.x, inside.fridge.z, 1.7) ? [["باز کردن یخچال", () => inside.house === (me().house || 0) ? openFridge() : say2("فقط صاحب‌خانه می‌تواند یخچال را باز کند")]] : [];
      }
      const mine2 = (me().house || 0) % doors2.length;
      for (let slot = 0; slot < doors2.length; slot++) {
        const d = front2(slot);
        if (!d || !near(d.x, d.z + d.f * 0.6, 1.8)) continue;
        if (slot === mine2) return [["ورود به خانه‌ات", () => enter2(me().house || 0, slot)]];
        const owner = owners[slot];
        return owner ? [[`زنگ خانه‌ی ${owner.name}`, () => ask("ring", owner, slot)], ["در زدن", () => ask("knock", owner, slot)]] : [];
      }
      return [];
    }
    addEventListener("keydown", (e) => {
      if (e.code === "KeyE" && !e.repeat && e.target.tagName !== "INPUT" && shown) actions[0]?.[1]();
    });
    return {
      get inside() {
        return inside;
      },
      drop() {
        inside = null;
        visitor = null;
        el("guest").style.display = "none";
      },
      // از حال رفتن داخل خانه
      floor: Y,
      owner(name, house2) {
        if (name !== me().name) owners[house2 % doors2.length] = { name, house: house2 };
      },
      blocked(x, z) {
        return inside.solids.some(([a, b, c, d]) => (x - Math.max(a, Math.min(x, b))) ** 2 + (z - Math.max(c, Math.min(z, d))) ** 2 < 0.12);
      },
      hud(paused2) {
        actions = paused2 ? [] : choices();
        const key = actions.map((a) => a[0]).join("|");
        if (key === shown) return;
        shown = key;
        el("homeBtns").replaceChildren(...actions.map(([label], i) => Object.assign(document.createElement("button"), { textContent: label, onclick: () => actions[i]?.[1]() })));
      },
      receive(m) {
        if (!m || typeof m.from !== "string" || m.to !== me()?.name) return;
        const from = m.from.slice(0, 16);
        if (m.t === "ring" || m.t === "knock") {
          if (!inside || inside.house !== (me().house || 0)) return;
          visitor = from;
          chime(m.t);
          el("guestText").textContent = `${from} ${m.t === "ring" ? "زنگ می‌زند" : "در می‌زند"}`;
          el("guest").style.display = "block";
        } else if (pending?.name === from) {
          const p = pending;
          pending = null;
          if (m.t !== "yes") return say2(`${from} اجازه نداد`);
          const d = front2(p.slot), at2 = player();
          if (!at2.car && !at2.ride && Math.hypot(at2.x - d.x, at2.z - d.z) < 6) enter2(p.house, p.slot);
          else say2("اجازه داد، ولی از در دور شده بودی");
        }
      }
    };
  }

  // jobs.js
  var JOBS = {
    post: ["پست‌چی", "از اداره‌ی پست بسته بردار و سر وقت برسان"],
    thief: ["دزد", "به هدف (ستون زرد) برو و ۴ ثانیه بمان تا دزدی کنی؛ پلیس دنبالت می‌آید"],
    killer: ["آدم‌کش", "قرارداد بگیر و خودت را به هدف برسان؛ پلیس دنبالت می‌آید"],
    godfather: ["گادفادر", "نوچه‌ها پول می‌آورند؛ سهمت را از مخفیگاه بردار"],
    mafia: ["عضو مافیا", "به مغازه‌ی هدف برو و ۴ ثانیه بمان تا پول بگیری"],
    police: ["پلیس", "به گزارش‌های ستون زرد برس و ۴ ثانیه آنجا بمان"],
    taxi: ["راننده تاکسی", "تاکسی بردار و با «دریافت مأموریت» مسافر ببر"],
    banker: ["بانک‌دار", "در بانک کار مشتری‌ها را درست حساب کن"],
    fruit: ["میوه‌فروش", "کنار بساط میوه قیمت را درست حساب کن"],
    farmer: ["کشاورز", "در مزرعه بکار، آب بده و برداشت کن"],
    chef: ["رستوران‌دار", "در رستوران غذا را به ترتیب درست بپز"],
    market: ["سوپرمارکتی", "در سوپرمارکت سفارش مشتری را جمع کن"]
  };
  var PAY = { thief: 5e5, killer: 9e5, mafia: 45e4, police: 45e4, banker: 4e5, fruit: 15e4, farmer: 6e5, chef: 35e4, market: 2e5 };
  var PERIOD = 300;
  var NEED = 2;
  var MISS = 5e5;
  var MISTAKE = 1e5;
  var BAN = 240;
  var DISHES = { "کباب کوبیده": ["گوشت", "پیاز", "سیخ", "منقل"], "قورمه‌سبزی": ["پیاز", "گوشت", "سبزی", "لوبیا"], "املت": ["روغن", "گوجه", "تخم‌مرغ", "نمک"] };
  var GOODS = ["نان", "شیر", "پنیر", "خرما", "چای", "آب", "موز", "آدامس"];
  var rand2 = (n) => Math.floor(Math.random() * n);
  var mix = (a) => [...a].sort(() => Math.random() - 0.5);
  var fa3 = (n) => n.toLocaleString("fa");
  function createJobs({ places, player, earn, fine, say: say2, save, split }) {
    let id2 = null, left = PERIOD, count = 0, warn = 0, ban = 0, rest = 0, stay = 0, pot = 0, clock2 = 0, grow = 0, stage = 0, open = false, turf = {}, home = "";
    document.head.insertAdjacentHTML("beforeend", `<style>#workBtn{display:none;position:fixed;bottom:262px;right:12px;font-size:18px;padding:12px 22px;background:#1f5f8b}
#work{display:none;position:fixed;inset:0;z-index:12;background:#000b;align-items:center;justify-content:center}
#workBox{width:min(400px,92vw);max-height:92%;overflow:auto;background:#1f2a26;border-radius:14px;padding:12px;text-align:center}
#workText{white-space:pre-line}#workList button{margin:4px}@media (max-height:480px){#workBtn{bottom:140px;right:150px}}</style>`);
    document.body.insertAdjacentHTML("beforeend", '<button id="workBtn">شروع کار</button><div id="work"><div id="workBox"><p id="workText"></p><div id="workList"></div><button id="workClose">بستن</button></div></div>');
    const el = (i) => document.getElementById(i);
    const close = () => {
      open = false;
      el("work").style.display = "none";
    };
    el("workClose").onclick = close;
    const show = (text, buttons = []) => {
      open = true;
      el("work").style.display = "flex";
      el("workText").textContent = text;
      el("workList").replaceChildren(...buttons.map(([t, f]) => Object.assign(document.createElement("button"), { textContent: t, onclick: f })));
    };
    const done = (pay = PAY[id2]) => {
      count++;
      rest = 8;
      if (pay) earn(pay * WAGE);
      say2(pay ? `کار انجام شد! ${toman(pay * WAGE)}` : id2 === "mafia" ? "باج برای رئیس فرستاده شد" : "مسافر رسید");
      close();
      save();
    };
    const wrong = () => {
      rest = 8;
      fine(MISTAKE);
      say2(`اشتباه بود! ${toman(MISTAKE)} خسارت دادی`);
      close();
      save();
    };
    const ask = (text, answer, step) => show(text, mix([answer, answer + step, answer - step]).map((v) => [toman(v), () => v === answer ? done() : wrong()]));
    function collect(title, need, all, ordered, end) {
      const got = [];
      const draw = () => show(`${title}: ${need.join(ordered ? " ← " : "، ")}
انتخاب‌شده: ${got.join("، ") || "—"}`, all.filter((g) => !got.includes(g)).map((g) => [g, () => {
        if (ordered ? need[got.length] !== g : !need.includes(g)) return wrong();
        got.push(g);
        got.length === need.length ? end() : draw();
      }]));
      draw();
    }
    function desk() {
      const yes = (text, ok, a, b) => show("💻 " + text, [[a, () => ok ? done() : wrong()], [b, () => ok ? wrong() : done()]]);
      const k = rand2(4);
      if (k === 0) {
        const d = Array.from({ length: 9 }, () => rand2(10)), r = d.reduce((s, v, i) => s + v * (10 - i), 0) % 11, right = r < 2 ? r : 11 - r, ok = Math.random() < 0.5;
        yes(`افتتاح حساب. کد ملی: ${d.join("")}${ok ? right : (right + 1 + rand2(9)) % 10}
رقم‌های اول تا نهم را در ۱۰ تا ۲ ضرب و جمع کن؛ باقی‌مانده بر ۱۱ اگر کمتر از ۲ بود همان رقم آخر است، وگرنه ۱۱ منهای آن.`, ok, "حساب باز کن", "کد ملی نامعتبر");
      } else if (k === 1) {
        const n = 2 + rand2(8), bad = rand2(4);
        yes(`نقد کردن چک
مبلغ عددی: ${toman(n * 1e6)}
مبلغ حروفی: ${["دو", "سه", "چهار", "پنج", "شش", "هفت", "هشت", "نه", "ده"][n - 2 + (bad === 1 ? 1 : 0)]} میلیون تومان
تاریخ سررسید: ${bad === 2 ? "ماه آینده" : "امروز"}
امضا: ${bad === 3 ? "با نمونه فرق دارد" : "مطابق نمونه"}`, bad === 0, "پرداخت", "برگشت بزن");
      } else if (k === 2) {
        const pay = (10 + rand2(20)) * 1e6, loan = (5 + rand2(20)) * 1e7, months = [12, 24, 36][rand2(3)], part2 = loan * 1.04 / months;
        yes(`درخواست وام ${toman(loan)}، ${fa3(months)} ماهه، کارمزد ۴٪
حقوق ماهانه: ${toman(pay)}
قانون: قسط حداکثر ۴۰٪ حقوق`, part2 <= pay * 0.4, "تأیید وام", "رد وام");
      } else {
        const a = 1 + rand2(20), b = 1 + rand2(20), c = 1 + rand2(30), total = a * 1e5 + b * 5e4 + c * 1e4;
        show(`💻 تراز صندوق
${fa3(a)} چک‌پول ۱۰۰ هزاری، ${fa3(b)} تا ۵۰ هزاری، ${fa3(c)} تا ۱۰ هزاری
جمع را به تومان وارد کن:`, [["ثبت", () => {
          const v = el("workList").querySelector("input").value.replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/\D/g, "");
          Number(v) === total ? done() : wrong();
        }]]);
        el("workList").prepend(Object.assign(document.createElement("input"), { inputMode: "numeric" }));
      }
    }
    function work() {
      if (ban > 0) return say2(`تعلیق هستی: ${fa3(Math.ceil(ban))} ثانیه`);
      if (rest > 0) return say2("مشتری بعدی هنوز نرسیده");
      if (id2 === "banker") desk();
      if (id2 === "godfather") {
        if (pot <= 0) return say2("هنوز پولی نرسیده");
        show(`نوچه‌ها ${toman(pot)} آورده‌اند`, [["بردار", () => {
          const n = pot;
          pot = 0;
          done(n);
        }]]);
      }
      if (id2 === "fruit") {
        const k = 2 + rand2(5), [name, price] = [["سیب", 6e4], ["موز", 11e4], ["انار", 9e4], ["پرتقال", 7e4]][rand2(4)];
        ask(`مشتری ${fa3(k)} کیلو ${name} می‌خواهد، کیلویی ${toman(price)}. جمعش؟`, k * price, price);
      }
      if (id2 === "market") collect("سفارش مشتری", mix(GOODS).slice(0, 4), GOODS, false, () => done());
      if (id2 === "chef") {
        const dish = Object.keys(DISHES)[rand2(3)], steps = DISHES[dish];
        collect(`بپز «${dish}»`, steps, mix([...new Set(Object.values(DISHES).flat())]), true, () => {
          show("در حال پختن...");
          setTimeout(() => open && show(`${dish} آماده است`, [["سرو کن", () => done()]]), 5e3);
        });
      }
      if (id2 === "farmer") {
        if (stage === 0) show("زمین آماده است", [["بذر بکار", () => {
          stage = 1;
          work();
        }]]);
        else if (stage === 1) show("بذرها آب می‌خواهند", [["آب بده", () => {
          stage = 2;
          grow = 30;
          close();
          say2("۳۰ ثانیه تا رسیدن محصول");
        }]]);
        else if (grow > 0) say2(`هنوز نرسیده: ${fa3(Math.ceil(grow))} ثانیه`);
        else show("محصول رسیده!", [["برداشت", () => {
          stage = 0;
          done();
        }]]);
      }
    }
    el("workBtn").onclick = work;
    const nearest = () => {
      const p = player();
      return (places[id2] || []).reduce((a, q2) => !a || Math.hypot(q2.x - p.x, q2.z - p.z) < Math.hypot(a.x - p.x, a.z - p.z) ? q2 : a, null);
    };
    const near = () => {
      const p = player(), q2 = nearest();
      return !p.car && !p.ride && q2 && Math.hypot(p.x - q2.x, p.z - q2.z) < (id2 === "fruit" || id2 === "farmer" ? 3.5 : 2);
    };
    return {
      get id() {
        return id2;
      },
      set id(v) {
        id2 = v;
      },
      get open() {
        return open;
      },
      get home() {
        return home;
      },
      set home(v) {
        home = v;
      },
      get banned() {
        return ban > 0;
      },
      done,
      nearest,
      near,
      tribute(n) {
        pot = Math.min(5e7, pot + n);
      },
      // برمی‌گرداند true اگر گزارش پلیس رسیدگی شد
      tick(dt, marker2) {
        rest -= dt;
        grow -= dt;
        if (id2 === "godfather") {
          if ((clock2 += dt) >= 60) {
            clock2 = 0;
            const n = gang.income();
            this.tribute(n);
            say2(`نوچه‌ها ${toman(n)} از مغازه‌ها باج گرفتند`);
          }
          return false;
        }
        if (ban > 0) ban -= dt;
        else if ((left -= dt) <= 0) {
          left = PERIOD;
          count = 0;
          save();
        }
        if (!["police", "thief", "killer", "mafia"].includes(id2) || ban > 0) return false;
        const p = player();
        stay = Math.hypot(p.x - marker2.x, p.z - marker2.z) < 5 ? stay + dt : 0;
        if (stay < 4) return false;
        stay = 0;
        done(id2 === "mafia" && split() ? 0 : PAY[id2]);
        return true;
      },
      hud(paused2) {
        el("workBtn").style.display = !paused2 && !open && !["police", "taxi", "post", "mafia", "thief", "killer"].includes(id2) && near() ? "block" : "none";
        if (paused2 && open) close();
      },
      status: () => !id2 ? "" : `${JOBS[id2][0]}${home ? ` (شهر ${home})` : ""} — کارهای این دوره: ${fa3(count)}`,
      save: () => ({ home, turf, pot, left: Math.ceil(left), count, warn, ban: Math.ceil(Math.max(0, ban)) }),
      load(s = {}) {
        if (Number.isFinite(s.left)) left = s.left;
        pot = s.pot || 0;
        turf = { ...s.turf };
        home = s.home || "";
        count = s.count || 0;
        warn = 0;
        ban = 0;
      }
    };
  }

  // social.js
  function createService({ net: net2, me, job, atWork, earn, say: say2, extra }) {
    const seen = {}, pending = /* @__PURE__ */ new Map(), queue = [];
    document.body.insertAdjacentHTML("beforeend", '<div id="orders" style="position:fixed;top:90px;left:8px;z-index:11;max-width:260px"></div>');
    const send = (m) => net2()?.door?.({ t: "svc", from: me().name, ...m });
    const draw = () => document.getElementById("orders").replaceChildren(...queue.map((q2) => {
      const d = document.createElement("div");
      d.style.cssText = "background:#000c;border-radius:8px;padding:8px;margin:4px";
      d.append(`${q2.from}: ${q2.text} `, ...[["انجام بده", "ok"], ["رد", "no"]].map(([t, k]) => Object.assign(document.createElement("button"), { textContent: t, onclick: () => {
        if (k === "ok" && !atWork()) return say2("اول برو پشت پیشخوان");
        queue.splice(queue.indexOf(q2), 1);
        send({ k, to: q2.from, id: q2.id });
        draw();
      } })));
      return d;
    }));
    setInterval(() => {
      if (me() && atWork()) send({ k: "here", job: job() });
    }, 3e3);
    const who = (j) => seen[j] && Date.now() - seen[j].at < 8e3 ? seen[j].name : null;
    return {
      who,
      send,
      // اگر کارمندِ بازیکن سر کار باشد درخواست برایش می‌رود، وگرنه همان لحظه انجام می‌شود
      request(j, text, price, go) {
        const to = who(j);
        if (!to) return go();
        const id2 = Math.random().toString(36).slice(2);
        pending.set(id2, { go, price, to });
        send({ k: "req", to, id: id2, text, price });
        say2(`درخواستت برای ${to} رفت؛ منتظر باش`);
      },
      receive(m) {
        if (m.k === "here") {
          seen[m.job] = { name: m.from, at: Date.now() };
          return;
        }
        if (extra(m)) return;
        if (m.to !== me()?.name) return;
        if (m.k === "req") {
          queue.push(m);
          draw();
          say2(`مشتری داری: ${m.from}`);
        }
        if (m.k === "paid") {
          earn(Number(m.price) || 0);
          say2(`${toman(m.price)} از ${m.from} گرفتی`);
        }
        const p = pending.get(m.id);
        if (!p || p.to !== m.from) return;
        pending.delete(m.id);
        if (m.k === "no") return say2(`${m.from} درخواستت را رد کرد`);
        if (m.k === "ok") {
          p.go();
          send({ k: "paid", to: m.from, price: p.price || 1e5 });
        }
      }
    };
  }

  // mob.js
  var NAMES = ["سوپرمارکت", "آرایشگاه", "لباس‌فروشی", "کفش‌فروشی", "نانوایی", "موبایل‌فروشی"];
  var COLORS = [3050327, 11549306, 3499696, 9067058, 13666848, 5983152];
  function createMob({ doors: doors2, cities, box: box3, nameTag: nameTag2, scene: scene2, spawnNPC: spawnNPC2, pose: pose2 }) {
    const lines = /* @__PURE__ */ new Map();
    for (const d of doors2) {
      const k = cities.indexOf(d.city) + ":" + Math.round(d.sz);
      (lines.get(k) || lines.set(k, []).get(k)).push(d);
    }
    const usable = [...lines.values()].filter((l) => l.length >= 4), shops = [], men = [];
    for (let n = 0; n < 12 && usable.length; n++) {
      const line = usable.splice(Math.floor(n * 7) % usable.length, 1)[0].sort((a, b) => a.x - b.x).slice(0, 4);
      line.forEach((d, k) => {
        const i = (n + k) % NAMES.length, face = Math.sign(d.sz - d.z) || 1;
        box3(4.5, 0.8, 0.2, COLORS[i], d.x, 3.5, d.z);
        box3(4.5, 0.12, 1.3, COLORS[i], d.x, 2.95, d.z + face * 0.6);
        const sign = nameTag2(NAMES[i]);
        sign.material.depthTest = true;
        sign.scale.multiplyScalar(2.5);
        sign.position.set(d.x, 4.6, d.z + face * 0.5);
        scene2.add(sign);
        shops.push({ x: d.sx, z: d.sz });
      });
      const g = spawnNPC2(n * 3), tag2 = nameTag2("نوچه‌ی مافیا");
      scene2.add(g, tag2);
      const bag = new THREE5.Mesh(new THREE5.BoxGeometry(0.4, 0.45, 0.3), new THREE5.MeshLambertMaterial({ color: 3050327 }));
      bag.position.set(0.45, 0.8, 0);
      const take = nameTag2("💰 باج می‌گیرد");
      scene2.add(take);
      bag.visible = take.visible = false;
      g.add(bag);
      men.push({ g, tag: tag2, line, t: 0, bag, take, visit: null });
    }
    const flags = [];
    for (let i = 0; i < Math.floor(shops.length / 4); i++) {
      const g = new THREE5.Group(), q = shops[i * 4];
      for (const [w, h, d, c, x, y] of [[0.15, 6, 0.15, 3355443, 0, 3], [1.8, 1, 0.1, 12000284, 0.95, 5.4]]) {
        const m = new THREE5.Mesh(new THREE5.BoxGeometry(w, h, d), new THREE5.MeshLambertMaterial({ color: c }));
        m.position.set(x, y, 0);
        g.add(m);
      }
      g.position.set(q.x - 3, 0, q.z);
      g.visible = false;
      scene2.add(g);
      flags.push({ g, owner: null, tag: null });
    }
    const raiders = Array.from({ length: 4 }, (_, n) => {
      const g = spawnNPC2(n * 3 + 1);
      g.visible = false;
      scene2.add(g);
      return g;
    });
    let raid = null, raidLeft = 0, phase = 0;
    const visits = {};
    return {
      shops,
      take(name) {
        const n = visits[name] || 0;
        visits[name] = 0;
        return n;
      },
      flags(ownerOf) {
        flags.forEach((f, i) => {
          const o = ownerOf(i);
          if (o === f.owner) return;
          f.owner = o;
          f.g.visible = !!o;
          if (f.tag) f.g.remove(f.tag);
          if (o) {
            f.tag = nameTag2(`قلمرو ${o}`);
            f.tag.position.set(0, 6.6, 0);
            f.g.add(f.tag);
          }
        });
      },
      raid(at, seconds) {
        raid = at && { x: at.x, z: at.z };
        raidLeft = seconds || 0;
        for (const g of raiders) g.visible = !!raid;
      },
      update(dt) {
        if (raid) {
          if ((raidLeft -= dt) <= 0) this.raid(null);
          else raiders.forEach((g, n) => {
            const a = (phase += dt * 0.25) * 0.7 + n * 1.57;
            g.position.set(raid.x + Math.cos(a) * 6, 0, raid.z + Math.sin(a) * 6);
            g.rotation.y = -a;
            pose2(g, phase * 8 + n, 0.6);
          });
        }
        for (const [n, m] of men.entries()) {
          const count = m.line.length * 2 - 2, clock2 = Date.now() / 14e3 + n * 1.7, at2 = (i) => {
            const k = i % count;
            return m.line[k < m.line.length ? k : count - k];
          };
          const a = at2(Math.floor(clock2)), b = at2(Math.floor(clock2) + 1), f = Math.max(0, (clock2 % 1 - 0.4) / 0.6);
          const x = a.sx + (b.sx - a.sx) * f, z = a.sz + (b.sz - a.sz) * f;
          m.g.position.set(x, 0, z);
          m.tag.position.set(x, 2.2, z);
          m.g.rotation.y = f ? Math.atan2(b.sx - a.sx, b.sz - a.sz) : Math.atan2(a.x - x, a.z - z);
          m.t += dt * 6;
          pose2(m.g, m.t, f ? 0.6 : 0);
          const boss = flags[n]?.owner, visit = Math.floor(clock2);
          m.bag.visible = !!boss;
          m.take.visible = !!boss && !f;
          m.take.position.set(x, 3, z);
          if (boss && m.visit !== null && visit > m.visit) visits[boss] = (visits[boss] || 0) + 2e4;
          m.visit = visit;
        }
      }
    };
  }

  // manhunt.js
  function createManhunt({ send, isCop, me, player, stars, arrest, earn, say: say2 }) {
    const wanted = /* @__PURE__ */ new Map();
    document.body.insertAdjacentHTML("beforeend", '<button id="cuff" style="display:none;position:fixed;bottom:262px;right:12px;z-index:11;background:#1f4e8c">دستگیرش کن</button>');
    const btn = document.getElementById("cuff");
    const near = () => {
      const p = player();
      let best = null, d = 1e9;
      for (const [name, w] of wanted) {
        if (Date.now() - w.at > 4e3) {
          wanted.delete(name);
          continue;
        }
        const k = Math.hypot(w.x - p.x, w.z - p.z);
        if (k < d) {
          d = k;
          best = { ...w, name, d: k };
        }
      }
      return isCop() ? best : null;
    };
    btn.onclick = () => {
      const w = near();
      if (w) {
        send({ k: "arrest", to: w.name, x: player().x, z: player().z });
        say2("ایست! اگر ایستاده باشد دستگیر می‌شود");
      }
    };
    setInterval(() => {
      if (me() && !isCop() && stars() > 0) {
        const p = player();
        send({ k: "wanted", stars: stars(), x: p.x, z: p.z });
      }
    }, 1e3);
    return {
      near,
      hud(paused2) {
        const w = !paused2 && near();
        btn.style.display = w && w.d < 8 ? "block" : "none";
      },
      receive(m) {
        if (m.k === "wanted") {
          if (isCop()) {
            if (!wanted.has(m.from)) say2(`خلافکار تحت تعقیب: ${m.from}`);
            wanted.set(m.from, { x: m.x, z: m.z, stars: m.stars, at: Date.now() });
          }
          return true;
        }
        if (m.k !== "arrest" && m.k !== "arrested") return false;
        if (m.to !== me()?.name) return true;
        const p = player();
        if (m.k === "arrested") {
          wanted.delete(m.from);
          earn();
        } else if (stars() > 0 && Math.hypot(m.x - p.x, m.z - p.z) < 10 && !(p.car && Math.abs(p.car.v) > 4)) {
          arrest();
          send({ k: "arrested", to: m.from });
        }
        return true;
      }
    };
  }

  // bigmap.js
  function createBigMap({ cities, BLOCK: BLOCK2, riverX: riverX2, places, player, mark, others }) {
    const nodes = [], at2 = /* @__PURE__ */ new Map();
    cities.forEach((c, n) => {
      for (let i = c.i0; i <= c.i1; i++) for (let j = c.j0; j <= c.j1; j++) {
        const p = { x: c.ox + i * BLOCK2, z: j * BLOCK2, next: [] };
        at2.set(n + "," + i + "," + j, p);
        nodes.push(p);
        for (const q2 of [at2.get(n + "," + (i - 1) + "," + j), at2.get(n + "," + i + "," + (j - 1))]) if (q2) {
          p.next.push(q2);
          q2.next.push(p);
        }
      }
    });
    const A = at2.get("0," + cities[0].i1 + ",0"), B2 = at2.get("1," + cities[1].i0 + ",0");
    A.next.push(B2);
    B2.next.push(A);
    const link2 = (a, b) => {
      a.next.push(b);
      b.next.push(a);
    };
    const add2 = (x, z) => {
      const p = { x, z, next: [] };
      nodes.push(p);
      return p;
    };
    const grid = /* @__PURE__ */ new Map(), C = CITY_C;
    for (let i = C.i0; i <= C.i1; i++) for (let j = C.j0; j <= C.j1; j++) {
      const p = add2(C.ox + i * BLOCK2, j * BLOCK2);
      grid.set(i + "," + j, p);
      for (const q2 of [grid.get(i - 1 + "," + j), grid.get(i + "," + (j - 1))]) if (q2) link2(p, q2);
    }
    let prev = at2.get("1,3,-3");
    for (const q2 of HIGHWAY.slice(1, -1)) {
      const p = add2(q2.x, q2.z);
      link2(prev, p);
      prev = p;
    }
    link2(prev, grid.get("0," + C.j1));
    const node = (q) => nodes.find((p) => Math.hypot(p.x - q.x, p.z - q.z) < 1) || add2(q.x, q.z);
    for (const s of W4.segs) link2(node(s.a), node(s.b));
    const dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), near = (p) => nodes.reduce((a, b) => dist(b, p) < dist(a, p) ? b : a);
    let goal = null, path2 = [], t = 0;
    function route3() {
      const s = near(player()), e = near(goal), cost = /* @__PURE__ */ new Map([[s, 0]]), from = /* @__PURE__ */ new Map(), todo = /* @__PURE__ */ new Set([s]);
      while (todo.size) {
        let u;
        for (const n of todo) if (!u || cost.get(n) < cost.get(u)) u = n;
        todo.delete(u);
        if (u === e) break;
        for (const v of u.next) {
          const d = cost.get(u) + dist(u, v);
          if (!(cost.get(v) <= d)) {
            cost.set(v, d);
            from.set(v, u);
            todo.add(v);
          }
        }
      }
      path2 = [goal];
      for (let n = e; n; n = from.get(n)) path2.unshift(n);
      path2.unshift(player());
    }
    document.body.insertAdjacentHTML("beforeend", '<div id="big" style="display:none;position:fixed;inset:0;z-index:13;background:#1b211f;direction:ltr"><canvas id="bigC" style="position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;cursor:grab"></canvas><div dir="rtl" style="position:absolute;left:0;right:0;bottom:8px;text-align:center;pointer-events:none"><span style="background:#000a;border-radius:8px;padding:4px 8px">روی نقشه بزن تا مارک بگذاری</span> <span style="pointer-events:auto"><button id="bigIn">+ زوم</button> <button id="bigOut">− زوم</button> <button id="bigClear">حذف مارک</button> <button id="bigClose">بستن</button></span></div></div>');
    const el = (i) => document.getElementById(i), cv2 = el("bigC"), g = cv2.getContext("2d");
    const x0 = -2250, z0 = CITY_C.z0 - 40, x1 = 1220, z1 = 940;
    // مرکز دید (vx, vz) و مقیاس k: پیکسل صفحه برای هر متر
    let vx = 0, vz = 0, k = 0;
    const fit = () => Math.min(innerWidth / (x1 - x0), innerHeight / (z1 - z0));
    const fill = () => Math.max(innerWidth / (x1 - x0), innerHeight / (z1 - z0));
    const clampView = () => {
      k = Math.max(fit(), Math.min(fill() * 8, k));
      const keep = (v, a, b, size) => size >= b - a ? (a + b) / 2 : Math.max(a + size / 2, Math.min(b - size / 2, v));
      vx = keep(vx, x0, x1, innerWidth / k);
      vz = keep(vz, z0, z1, innerHeight / k);
    };
    const line = (pts, color, w) => {
      g.strokeStyle = color;
      g.lineWidth = w;
      g.beginPath();
      pts.forEach((p, i) => i ? g.lineTo(p.x, p.z) : g.moveTo(p.x, p.z));
      g.stroke();
    };
    const overlay = (ctx) => {
      if (!goal) return;
      ctx.strokeStyle = "#c45cff";
      ctx.lineWidth = 8;
      ctx.lineJoin = "round";
      ctx.beginPath();
      path2.forEach((p) => ctx.lineTo(p.x, p.z));
      ctx.stroke();
      ctx.fillStyle = "#c45cff";
      ctx.beginPath();
      ctx.arc(goal.x, goal.z, 14, 0, 7);
      ctx.fill();
    };
    function draw() {
      const dpr = Math.min(2, devicePixelRatio || 1), w = Math.round(innerWidth * dpr), h = Math.round(innerHeight * dpr);
      if (cv2.width !== w || cv2.height !== h) {
        cv2.width = w;
        cv2.height = h;
      }
      clampView();
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, w, h);
      g.setTransform(k * dpr, 0, 0, k * dpr, w / 2 - vx * k * dpr, h / 2 - vz * k * dpr);
      // اندازه‌ی نوشته‌ها روی صفحه ثابت می‌ماند
      const f = 13 / (44 * k);
      const river = [];
      for (let z = z0; z <= z1; z += 20) river.push({ x: riverX2(z), z });
      line(river, "#3aa0d0", 68);
      for (const n of nodes) for (const m of n.next) line([n, m], "#888", 14);
      for (const n of nodes) for (const m of n.next) if (n.z < -290) line([n, m], "#888", 14);
      overlay(g);
      g.textAlign = "center";
      g.font = "bold " + 44 * f + "px Tahoma";
      for (const [name, p2] of places()) {
        g.fillStyle = "#ffd23f";
        g.fillRect(p2.x - 8 * f, p2.z - 8 * f, 16 * f, 16 * f);
        g.fillStyle = "#fff";
        g.fillText(name, p2.x, p2.z - 14 * f);
      }
      for (const o of others()) {
        g.fillStyle = "#39e6ff";
        g.beginPath();
        g.arc(o.x, o.z, 13, 0, 7);
        g.fill();
        g.fillText(o.name, o.x, o.z + 34 * f);
      }
      const p = player();
      g.fillStyle = "#ff4d4d";
      g.beginPath();
      g.arc(p.x, p.z, 14, 0, 7);
      g.fill();
    }
    const show = (v) => {
      el("big").style.display = v ? "block" : "none";
      if (!v) return;
      // با باز شدن، کل صفحه پر و روی خودت وسط می‌شود
      k = fill();
      ({ x: vx, z: vz } = player());
      draw();
    };
    const set = (p) => {
      goal = p;
      if (p) route3();
      else path2 = [];
      mark(p);
      draw();
    };
    const mini = el("map");
    mini.style.pointerEvents = "auto";
    mini.style.cursor = "pointer";
    mini.onclick = () => show(true);
    let moved = 0, last = null;
    const fingers = new Map();
    const at = (cx, cy) => ({ x: vx + (cx - innerWidth / 2) / k, z: vz + (cy - innerHeight / 2) / k });
    const zoom = (factor, cx, cy) => {
      const q = at(cx, cy);
      k = Math.max(fit(), Math.min(fill() * 8, k * factor));
      vx = q.x - (cx - innerWidth / 2) / k;
      vz = q.z - (cy - innerHeight / 2) / k;
      draw();
    };
    const pan = (dx, dy) => {
      vx -= dx / k;
      vz -= dy / k;
      draw();
    };
    const gesture2 = () => {
      const [a, b] = [...fingers.values()];
      return b ? { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) } : { x: a.x, y: a.y, d: 0 };
    };
    cv2.onpointerdown = (e) => {
      cv2.setPointerCapture(e.pointerId);
      if (!fingers.size) moved = 0;
      else moved = 99;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      last = gesture2();
    };
    cv2.onpointermove = (e) => {
      if (!fingers.has(e.pointerId)) return;
      fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      const now = gesture2(), dx = now.x - last.x, dy = now.y - last.y;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved < 8) return;
      pan(dx, dy);
      if (now.d && last.d) zoom(now.d / last.d, now.x, now.y);
      last = now;
    };
    cv2.onpointerup = cv2.onpointercancel = (e) => {
      if (!fingers.delete(e.pointerId)) return;
      if (fingers.size) last = gesture2();
      else if (moved < 8 && e.type === "pointerup") {
        const q = at(e.clientX, e.clientY);
        set({ x: q.x, z: q.z });
      }
    };
    cv2.onwheel = (e) => {
      e.preventDefault();
      zoom(Math.exp(-e.deltaY * 15e-4), e.clientX, e.clientY);
    };
    const middle = (factor) => zoom(factor, innerWidth / 2, innerHeight / 2);
    el("bigIn").onclick = () => middle(1.5);
    el("bigOut").onclick = () => middle(1 / 1.5);
    el("bigClear").onclick = () => set(null);
    el("bigClose").onclick = () => show(false);
    addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT") return;
      if (e.code === "KeyM") show(el("big").style.display === "none");
      if (e.code === "Escape") show(false);
    });
    setInterval(() => {
      if (el("big").style.display === "block") draw();
    }, 500);
    return { overlay, tick(dt) {
      if (!goal || (t += dt) < 0.5) return;
      t = 0;
      if (dist(player(), goal) < 8) set(null);
      else route3();
    } };
  }

  // bank.js
  var BANK = { i: 3, j: 1, x: 800, z: 158 };
  var BANKS = [BANK, { x: -240, z: -34 }, { x: 704, z: -1954 }];
  var nearestOf = (list, p) => list.reduce((a, b) => Math.hypot(b.x - p.x, b.z - p.z) < Math.hypot(a.x - p.x, a.z - p.z) ? b : a);
  var ATMS = [
    [724, -1908, -1],
    [30, 12, -1],
    [-60, -12, 1],
    [130, 84, 1],
    [-130, 108, -1],
    [490, 12, -1],
    [610, 108, -1],
    [-330, -12, 1],
    [-150, 372, -1],
    [890, 204, -1],
    [700, -180, -1]
  ];
  var DAY = 240;
  var FEE = 0.1;
  var LATE = 0.02;
  var SAVE_RATE = 5e-3;
  var SAVE_MAX = 5e7;
  var PER_JOB = 2e7;
  var LOAN_MAX = 2e9;
  var fa4 = (n) => Math.floor(n).toLocaleString("fa");
  var digits = (t) => Number(t.replace(/[۰-۹٠-٩]/g, (d) => d.charCodeAt(0) & 15).replace(/[,٬\s]/g, ""));
  function buildBank(api2, nameTag2, scene2, at = BANK) {
    const dz = at.z + 130;
    const box3 = (w, h, d, c, bx, y, z) => api2.box(w, h, d, c, bx, y, z), solid2 = (bx, z, w, d, h) => api2.solid(bx, z, w, d, h);
    const x = at.x, WALL2 = 15127210, TRIM = 2059098;
    const sign = (text, sx, y, z, k) => {
      const s = nameTag2(text);
      s.material.depthTest = true;
      s.scale.multiplyScalar(k);
      s.position.set(sx, y, z);
      scene2.add(s);
    };
    box3(28, 0.06, 18, 14209216, x, 0.06, -130 + dz);
    for (const [u, z, w, d] of [[0, -139 + dz, 28, 0.5], [-14, -130 + dz, 0.5, 18], [14, -130 + dz, 0.5, 18]]) {
      box3(w, 3.6, d, WALL2, x + u, 1.8, z);
      solid2(x + u, z, w, d, 3.6);
      box3(w + 0.1, 0.4, d + 0.1, TRIM, x + u, 3.8, z);
    }
    for (const u of [-14, -5, 5, 14]) {
      box3(0.8, 5, 0.8, 16053488, x + u, 2.5, dz - 121);
      solid2(x + u, dz - 121, 0.8, 0.8, 5);
    }
    box3(29, 0.9, 1, TRIM, x, 5.4, dz - 121);
    box3(8, 1.1, 1, 8014376, x, 0.55, dz - 132);
    box3(8.3, 0.1, 1.2, TRIM, x, 1.15, dz - 132);
    solid2(x, dz - 132, 8.3, 1.2, 1.2);
    sign("بانک کویر", x, 6.8, dz - 121, 5);
    for (const [ax, az, f] of at === BANK ? ATMS : []) {
      box3(1, 1.9, 0.6, TRIM, ax, 0.95, az);
      solid2(ax, az, 1, 0.6, 1.9);
      box3(0.7, 0.5, 0.05, 9430015, ax, 1.35, az + f * 0.31);
      box3(0.6, 0.08, 0.2, 2237739, ax, 0.95, az + f * 0.34);
      sign("خودپرداز", ax, 2.35, az, 1.4);
    }
  }
  function createBank({ scene: scene2, teller: teller2, nameTag: nameTag2, player, cash, addCash, jobs: jobs2, ready, say: say2, save, send, claim: claim2, gate }) {
    let B2 = { bal: 0, sav: 0, debt: 0, t: 0, log: [] }, open = null, busy2 = false;
    teller2.position.set(BANK.x, 0, BANK.z - 3.2);
    const tag2 = nameTag2("کارمند بانک");
    tag2.position.set(BANK.x, 2.15, BANK.z - 3.2);
    scene2.add(tag2);
    teller2.userData.tag = tag2;
    const log = (what, n) => {
      B2.log.unshift([what, Math.floor(n)]);
      B2.log.length = Math.min(B2.log.length, 10);
    };
    document.head.insertAdjacentHTML("beforeend", `<style>
#bankBtn{display:none;position:fixed;bottom:208px;right:12px;font-size:18px;padding:12px 22px;background:#1f6b5a}
#bank{display:none;position:fixed;inset:0;z-index:12;background:#000b;align-items:center;justify-content:center}
#bankBox{width:min(460px,92vw);max-height:94%;overflow:auto;background:#1d2624;border-radius:14px;padding:12px;text-align:center;line-height:1.8}
#bankBox h2{margin:0;color:#ffd23f}#bankBox h3{margin:8px 0 2px;font-size:14px;color:#8fe3c8}
#bankBox input{font:inherit;width:44%;margin:2px;padding:6px;border-radius:8px;border:0;text-align:center;user-select:text;-webkit-user-select:text}
#bankBox button{margin:2px;padding:6px 12px}#bankBox button:disabled{background:#555}#bankNote{color:#ffcc66;min-height:1.8em}#bankLog{font-size:13px;opacity:.8}
@media (max-height:480px){#bankBtn{bottom:92px;right:150px}}
</style>`);
    document.body.insertAdjacentHTML("beforeend", `<button id="bankBtn"></button><div id="bank"><div id="bankBox"><h2 id="bankTitle"></h2><div id="bankInfo"></div>
<input id="bankSum" inputmode="numeric" placeholder="مبلغ (تومان)"><div id="bankNote"></div>
<h3>کارت و پول نقد</h3><button data-op="in">واریز نقد</button><button data-op="out">برداشت</button>
<div class="branch"><h3>پس‌انداز (سود روزانه ${(SAVE_RATE * 100).toLocaleString("fa")}٪، تا ${toman(SAVE_MAX)}، فقط وقتی وام نداری)</h3><button data-op="toSav">از کارت به پس‌انداز</button><button data-op="fromSav">از پس‌انداز به کارت</button>
<h3>وام (کارمزد ${fa4(FEE * 100)}٪، هر روز ${fa4(10)}٪ بدهی از کارت کم می‌شود)</h3><div id="loanInfo"></div><button data-op="loan">گرفتن وام</button><button data-op="repay">پرداخت بدهی</button></div>
<h3>انتقال به بازیکن دیگر</h3><input id="bankTo" maxlength="16" placeholder="اسم کاربری گیرنده"><button data-op="send">انتقال</button>
<h3>گردش حساب</h3><div id="bankLog"></div><button id="bankClose">بستن</button></div></div>`);
    const el = (id2) => document.getElementById(id2);
    const limit = () => Math.min(LOAN_MAX, jobs2() * PER_JOB);
    function draw() {
      el("bankTitle").textContent = open === "atm" ? "خودپرداز" : "بانک کویر";
      el("bankInfo").textContent = `نقد: ${toman(cash())} — کارت: ${toman(B2.bal)}` + (open === "atm" ? "" : ` — پس‌انداز: ${toman(B2.sav)}`);
      el("loanInfo").textContent = `بدهی: ${toman(B2.debt)} — سقف وام تو: ${toman(limit())} (هر تحویل بسته ${toman(PER_JOB)})`;
      el("bankBox").querySelector(".branch").style.display = open === "atm" ? "none" : "block";
      el("bankLog").replaceChildren(...B2.log.map(([w, n]) => Object.assign(document.createElement("div"), { textContent: `${w}: ${toman(n)}` })));
    }
    const note = (t) => {
      el("bankNote").textContent = t;
      draw();
    };
    async function run(op) {
      if (busy2) return;
      if (!ready()) return note("پیشرفتت هنوز خوانده نشده؛ کمی صبر کن");
      const n = digits(el("bankSum").value);
      if (!Number.isSafeInteger(n) || n <= 0 || n > 1e11) return note("یک مبلغ درست بنویس");
      if (op === "send" && n > 1e9) return note("هر انتقال حداکثر ۱ میلیارد تومان است");
      let what;
      if (op === "in") {
        if (n > cash()) return note("این‌قدر پول نقد نداری");
        addCash(-n);
        B2.bal += n;
        what = "واریز نقد";
      } else if (op === "out") {
        if (n > B2.bal) return note("موجودی کارت کافی نیست");
        B2.bal -= n;
        addCash(n);
        what = "برداشت";
      } else if (op === "toSav") {
        if (n > B2.bal) return note("موجودی کارت کافی نیست");
        B2.bal -= n;
        B2.sav += n;
        what = "واریز به پس‌انداز";
      } else if (op === "fromSav") {
        if (n > B2.sav) return note("پس‌انداز کافی نیست");
        B2.sav -= n;
        B2.bal += n;
        what = "برداشت از پس‌انداز";
      } else if (op === "loan") {
        if (B2.debt > 0) return note("اول وام قبلی را تسویه کن");
        if (n > limit()) return note(`سقف وام تو ${toman(limit())} است`);
        B2.bal += n;
        B2.debt = Math.ceil(n * (1 + FEE));
        what = "دریافت وام";
      } else if (op === "repay") {
        const paid = Math.min(n, B2.debt);
        if (!paid) return note("بدهی نداری");
        if (paid > B2.bal) return note("موجودی کارت کافی نیست");
        B2.bal -= paid;
        B2.debt -= paid;
        log("پرداخت بدهی", paid);
        save();
        return note("پرداخت شد");
      } else {
        const to = el("bankTo").value.trim();
        if (!to) return note("اسم گیرنده را بنویس");
        if (n > B2.bal) return note("موجودی کارت کافی نیست");
        busy2 = true;
        B2.bal -= n;
        const error = await send(to, n);
        busy2 = false;
        if (error) {
          B2.bal += n;
          return note(error);
        }
        what = "انتقال به " + to;
      }
      log(what, n);
      el("bankSum").value = "";
      save();
      note("انجام شد");
    }
    async function receive() {
      if (!ready() || busy2) return;
      busy2 = true;
      const list = await claim2();
      busy2 = false;
      for (const [from, n] of list) {
        B2.bal += n;
        log("دریافت از " + from, n);
        say2(`${toman(n)} از ${from} به کارتت واریز شد`);
      }
      if (list.length) {
        save();
        if (open) draw();
      }
    }
    setInterval(receive, 2e4);
    const near = () => {
      const p = player();
      if (p.car || p.ride || p.dead > 0) return null;
      if (bankSpots().some((b) => Math.hypot(p.x - b.x, p.z - b.z) < 3.5)) return "bank";
      return ATMS.some(([x, z, f]) => Math.hypot(p.x - x, p.z - z - f * 0.9) < 1.6) ? "atm" : null;
    };
    const show = (kind) => {
      open = kind;
      el("bank").style.display = kind ? "flex" : "none";
      if (kind) {
        el("bankNote").textContent = "";
        draw();
        receive();
      }
    };
    el("bankBtn").onclick = () => show(near());
    el("bankClose").onclick = () => show(null);
    for (const b of el("bankBox").querySelectorAll("[data-op]")) b.onclick = () => {
      const v = el("bankSum").value, to = el("bankTo").value, go = () => {
        el("bankSum").value = v;
        el("bankTo").value = to;
        run(b.dataset.op);
      };
      open === "bank" && v ? gate(`${b.textContent} — ${v}`, go) : go();
    };
    addEventListener("keydown", (e) => {
      if (e.code === "Escape") return show(null);
      if (e.target.tagName === "INPUT" || e.code !== "KeyE" || e.repeat) return;
      if (open) show(null);
      else if (el("bankBtn").style.display === "block") show(near());
    });
    return {
      get open() {
        return !!open;
      },
      hud(paused2) {
        const n = !paused2 && !open && near();
        el("bankBtn").style.display = n ? "block" : "none";
        if (n) el("bankBtn").textContent = n === "atm" ? "خودپرداز" : "خدمات بانکی";
        if (paused2 && open) show(null);
      },
      get balance() {
        return B2.bal;
      },
      charge(n) {
        B2.bal -= n;
        log("خرید با کارت", n);
      },
      tick(dt) {
        if (!ready() || (B2.t += dt) < DAY) return;
        B2.t = 0;
        if (B2.debt > 0) {
          const due = Math.min(B2.debt, Math.ceil(B2.debt * 0.1) + 1e6);
          if (B2.bal >= due) {
            B2.bal -= due;
            B2.debt -= due;
            log("قسط وام", due);
            say2(`قسط وام کم شد: ${toman(due)}`);
          } else {
            const fine = Math.ceil(B2.debt * LATE);
            B2.debt += fine;
            log("دیرکرد وام", fine);
            say2("قسط وام پرداخت نشد؛ دیرکرد خوردی");
          }
        } else {
          const gain = Math.min(SAVE_MAX, Math.floor(B2.sav * SAVE_RATE));
          if (gain) {
            B2.sav += gain;
            log("سود پس‌انداز", gain);
          }
        }
        if (open) draw();
      },
      save: () => ({ ...B2, t: Math.floor(B2.t) }),
      load(s) {
        if (!s) return;
        for (const k of ["bal", "sav", "debt", "t"]) if (Number.isFinite(s[k]) && s[k] >= 0) B2[k] = s[k];
        if (Array.isArray(s.log)) B2.log = s.log.filter((e) => Array.isArray(e)).slice(0, 10);
      }
    };
  }

  // game.js
  var import_BufferGeometryUtils2 = __toESM(require_BufferGeometryUtils());
  var $ = (id2) => document.getElementById(id2);
  if (!$("fuelRow") && $("health")) $("health").insertAdjacentHTML("afterend", '<div id="fuelRow">بنزین: <b id="fuelText"></b><span id="fuelbar"><i id="fuel"></i></span></div>');
  if (!$("job")) document.body.insertAdjacentHTML("beforeend", '<button id="job"></button>');
  if (!$("jobs") && $("select")) {
    $("select").insertAdjacentHTML("beforebegin", '<div id="jobs"><h2>شغلت را انتخاب کن</h2><div id="jobList"></div><div id="jobAbout"></div><b>دقت کن: فقط یک بار می‌توانی شغل انتخاب کنی!</b><button id="jobGo" disabled>همین شغل را می‌خواهم</button></div>');
    document.head.insertAdjacentHTML("beforeend", "<style>#jobs{display:none;flex-direction:column;align-items:center;gap:8px;margin:auto;max-width:92vw}#jobList button{margin:3px}</style>");
  }
  var renderer = new THREE5.WebGLRenderer({ antialias: !matchMedia("(pointer: coarse)").matches, powerPreference: "high-performance" });
  // Visual upgrade: color-managed, filmic rendering while retaining the existing scene/game logic.
  renderer.outputColorSpace = THREE5.SRGBColorSpace;
  renderer.toneMapping = THREE5.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.physicallyCorrectLights = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE5.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  var frameNo = 0;
  var quality = 1;
  var applyQuality = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1) * quality);
    renderer.setSize(innerWidth, innerHeight);
  };
  applyQuality();
  document.body.appendChild(renderer.domElement);
  var scene = new THREE5.Scene();
  scene.background = new THREE5.Color(9422830);
  scene.fog = new THREE5.Fog(9422830, 130, 330);
  var camera = new THREE5.PerspectiveCamera(65, innerWidth / innerHeight, 0.3, 340);
  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    applyQuality();
  });
  var hemi = new THREE5.HemisphereLight(15134463, 6644313, 1.55);
  scene.add(hemi);
  var sun = new THREE5.DirectionalLight(16772070, 2.35);
  sun.position.set(-180, 260, 120);
  sun.castShadow = true;
  var shadowRes = matchMedia("(pointer: coarse)").matches ? 512 : 1024;
  sun.shadow.mapSize.set(shadowRes, shadowRes);
  sun.shadow.camera.left = -65;
  sun.shadow.camera.right = 65;
  sun.shadow.camera.top = 65;
  sun.shadow.camera.bottom = -65;
  sun.shadow.camera.near = 1;
  sun.shadow.camera.far = 520;
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.025;
  scene.add(sun, sun.target);
  var fillLight = new THREE5.DirectionalLight(10079487, 0.42);
  fillLight.position.set(180, 90, -160);
  scene.add(fillLight);
  var seed = 7;
  var rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  var pick = (a) => a[Math.floor(rnd() * a.length)];
  var buckets = /* @__PURE__ */ new Map();
  var colliders = [];
  function add(geo, color, x, y, z) {
    geo.translate(x, y, z);
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute("uv");
    const key = color + "|" + Math.floor(x / 160) + "|" + Math.floor(z / 160);
    if (!buckets.has(key)) buckets.set(key, { color, list: [] });
    buckets.get(key).list.push(g);
  }
  var box2 = (w, h, d, c, x, y, z) => add(new THREE5.BoxGeometry(w, h, d), c, x, y, z);
  var solid = (x, z, w, d, h) => colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h });
  var disc = (r, c, x, y, z) => add(new THREE5.CylinderGeometry(r, r, 0.04, 24), c, x, y, z);
  var BLOCK = 96;
  var ROAD = 18;
  var PAVE = 3.5;
  var IN = 10.6;
  var CITY_A = { ox: 0, i0: -5, i1: 3, j0: -3, j1: 5 };
  var CITY_B = { ox: 464, i0: 0, i1: 6, j0: -3, j1: 5, lights: true };
  var CITIES = [CITY_A, CITY_B];
  for (const c of CITIES) Object.assign(c, { x0: c.ox + c.i0 * BLOCK, x1: c.ox + c.i1 * BLOCK, z0: c.j0 * BLOCK, z1: c.j1 * BLOCK });
  var CITY_C = { ox: 752, i0: -3, i1: 3, j0: -23, j1: -19, x0: 464, x1: 1040, z0: -2208, z1: -1824 };
  var hwX = (z) => {
    const t = -288 - z;
    return 752 + 220 * Math.sin(t * Math.PI / 300) * Math.max(0, Math.min(1, t / 150, (1536 - t) / 150));
  };
  var HIGHWAY = Array.from({ length: 257 }, (_, k) => ({ x: hwX(-288 - k * 6), z: -288 - k * 6 }));
  var hwDist = (x, z) => z > -200 || z < -1920 || Math.abs(x - 752) > 360 ? 999 : Math.max(0, Math.min(...HIGHWAY.map((p) => Math.hypot(p.x - x, p.z - z))) - 18);
  // world4: شهر چهارم (بی‌نظم) و دو جاده‌ی سخت. دانه‌ی ثابت، پس برای همه یکی است
  var W4 = (() => {
    let seed = 4444;
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const segs = [], grid = new Map(), boulders = [];
    const seg = (a, b, half) => {
      const s = { a, b, half };
      segs.push(s);
      for (let i = Math.floor((Math.min(a.x, b.x) - 110) / 100); i <= Math.floor((Math.max(a.x, b.x) + 110) / 100); i++)
        for (let j = Math.floor((Math.min(a.z, b.z) - 110) / 100); j <= Math.floor((Math.max(a.z, b.z) + 110) / 100); j++) {
          const k = i + "," + j;
          if (!grid.has(k)) grid.set(k, []);
          grid.get(k).push(s);
        }
      return s;
    };
    const dist = (x, z) => {
      let d = 999;
      for (const { a, b, half } of grid.get(Math.floor(x / 100) + "," + Math.floor(z / 100)) || []) {
        const dx = b.x - a.x, dz = b.z - a.z, t = Math.max(0, Math.min(1, ((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz || 1)));
        d = Math.min(d, Math.hypot(x - a.x - dx * t, z - a.z - dz * t) - half);
      }
      return d;
    };
    const N = 9, P4 = [];
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const inner = i > 0 && i < N - 1 && j > 0 && j < N - 1;
      P4.push({ x: -2150 + i * 137 + (inner ? (rand() - 0.5) * 84 : 0), z: -1300 + j * 137 + (inner ? (rand() - 0.5) * 84 : 0) });
    }
    // خیابان‌های خمیده: هر خیابان از وسط کمی کج می‌شود
    const street = (a, b) => {
      const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz), k = (rand() - 0.5) * 44;
      const m = { x: (a.x + b.x) / 2 - dz / len * k, z: (a.z + b.z) / 2 + dx / len * k };
      seg(a, m, 9).hw = true;
      seg(m, b, 9).hw = true;
    };
    for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
      const n = i * N + j;
      if (i < N - 1) street(P4[n], P4[n + N]);
      if (j < N - 1 && (i === 0 || i === N - 1 || (i * 3 + j * 5) % 7 > 1)) street(P4[n], P4[n + 1]);
      if (i < N - 1 && j < N - 1 && ((i === j && i > 0) || (i + j * 2) % 11 === 4)) street(P4[n], P4[n + N + 1]);
    }
    const paths = [];
    const winding = (c, main = false) => {
      const path = [c[0]];
      paths.push(path);
      let prev = c[0], run = 0, side = 1;
      for (let k = 0; k < c.length - 1; k++) {
        const p0 = c[Math.max(0, k - 1)], p1 = c[k], p2 = c[k + 1], p3 = c[Math.min(c.length - 1, k + 2)];
        const steps = Math.ceil(Math.hypot(p2.x - p1.x, p2.z - p1.z) / 14);
        for (let n = 1; n <= steps; n++) {
          const t = n / steps, f = (u) => 0.5 * (2 * p1[u] + (p2[u] - p0[u]) * t + (2 * p0[u] - 5 * p1[u] + 4 * p2[u] - p3[u]) * t * t + (3 * p1[u] - p0[u] - 3 * p2[u] + p3[u]) * t * t * t);
          const q = { x: f("x"), z: f("z") }, dx = q.x - prev.x, dz = q.z - prev.z, len = Math.hypot(dx, dz);
          const sg = seg(prev, q, main ? 8 : 6);
          sg.main = main;
          sg.hw = true;
          run += len;
          if (!main && run > 110 && q.x < -560) {
            run = 0;
            side = -side;
            boulders.push({ x: q.x - dz / len * 4 * side, z: q.z + dx / len * 4 * side });
          }
          prev = q;
          path.push(q);
        }
      }
    };
    const pts = (a) => a.map(([x, z]) => ({ x, z }));
    winding([...pts([[-480, 288], [-640, 290], [-720, 850], [-950, 830], [-1000, 60], [-1250, 40], [-1300, 800], [-1600, 780]]), P4[4 * N + N - 1]], true);
    winding([...pts([[464, -2016], [420, -2016], [360, -2016], [300, -2016], [100, -2012], [-180, -1950], [-480, -1820], [-780, -1650], [-1060, -1510], [-1260, -1400]]), P4[6 * N]], true);
    const stops = [];
    const addStop = (path, ok = () => true, part = 0.5) => {
      const along = [0];
      for (let i = 1; i < path.length; i++) along.push(along[i - 1] + Math.hypot(path[i].x - path[i - 1].x, path[i].z - path[i - 1].z));
      const mid = along.findIndex((v) => v >= along[along.length - 1] * part);
      for (let n = 0; n < path.length; n++) {
        const k = mid + (n % 2 ? -(n + 1) / 2 : n / 2), a = path[k], b = path[k + 1];
        if (!a || !b) continue;
        const len = Math.hypot(b.x - a.x, b.z - a.z) || 1;
        for (const side of [1, -1]) {
          const c = { x: a.x - (b.z - a.z) / len * 62 * side, z: a.z + (b.x - a.x) / len * 62 * side };
          let free = true;
          for (let u = -44; u <= 44 && free; u += 11) for (let w = -30; w <= 30 && free; w += 10) free = dist(c.x + u, c.z + w) > 3 && ok(c.x + u, c.z + w);
          if (!free) continue;
          seg(a, c, 9);
          seg({ x: c.x - 29, z: c.z }, c, 30);
          seg(c, { x: c.x + 29, z: c.z }, 30);
          for (let i = boulders.length - 1; i >= 0; i--) if (Math.hypot(boulders[i].x - c.x, boulders[i].z - c.z) < 90) boulders.splice(i, 1);
          stops.push(c);
          return;
        }
      }
    };
    for (const path of paths) for (const part of [1 / 3, 2 / 3]) addStop(path, (x) => x < 250 || x > 500, part);
    const addPlot = (hw, hd, ax, az) => {
      const spots = [];
      for (let x = -2150 + hw; x <= -1050 - hw; x += 8) for (let z = -1300 + hd; z <= -200 - hd; z += 8) spots.push({ x, z });
      spots.sort((a, b) => Math.hypot(a.x - ax, a.z - az) - Math.hypot(b.x - ax, b.z - az));
      const c = spots.find((q) => {
        for (let u = 0; u <= 8; u++) for (let w = 0; w <= 8; w++) if (dist(q.x - hw + u * hw / 4, q.z - hd + w * hd / 4) < 2) return false;
        return true;
      });
      if (!c) return null;
      let road = null, best = 1e9;
      for (const { a } of segs) {
        const d = Math.hypot(a.x - c.x, a.z - c.z);
        if (d < best) {
          best = d;
          road = a;
        }
      }
      seg(road, c, 7);
      seg({ x: c.x - hw + hd / 2, z: c.z }, c, hd);
      seg(c, { x: c.x + hw - hd / 2, z: c.z }, hd);
      return c;
    };
    // از هر خدمت دو تا، پخش در کل شهر (۳ ستون × ۴ ردیف؛ دو تای هم‌نوع دور از هم)
    const SIZES = { hospital: [32, 28], police: [40, 30], pump: [34, 28], market: [27, 19], restaurant: [27, 19], bank: [23, 20] };
    const plots = [
      ["hospital", "police", "pump"],
      ["market", "restaurant", "bank"],
      ["restaurant", "hospital", "market"],
      ["bank", "pump", "police"]
    ].flatMap((row, r) => row.map((kind, c) => {
      const q = addPlot(...SIZES[kind], -2030 + c * 430, -1210 + r * 320);
      return q && { kind, ...q };
    })).filter(Boolean);
    return { plots, food: [], segs, dist, boulders, rand, stops, addStop, clinics: [], rect: { x0: -2210, x1: -990, z0: -1360, z1: -140 }, bridge: (x, z) => Math.abs(z + 2016) < 8 && x > 336 && x < 444 };
  })();
  W4.addStop(HIGHWAY, (x, z) => x > 500 && Math.abs(x - hwX(z)) > 12);
  var FLAT = [W4.rect, CITY_C, { x0: 1040, x1: 1190, z0: 40, z1: 340 }, ...CITIES, { x0: -22, x1: 22, z0: -372, z1: -326 }, { x0: CITY_A.x1, x1: CITY_B.x0, z0: -8, z1: 8 }];
  var outside = (x, z) => Math.min(hwDist(x, z), Math.max(0, W4.dist(x, z)), ...FLAT.map((r) => Math.hypot(Math.max(r.x0 - x, 0, x - r.x1), Math.max(r.z0 - z, 0, z - r.z1))));
  var RIVER_HALF = 34;
  var WATER_Y = -1.6;
  var BRIDGE = { x0: 324, x1: 428, half: 10, rise: 4.5 };
  var riverX = (z) => 376 + 70 * Math.sin((Math.abs(z) - 420) * 8e-3) * Math.max(0, Math.min(1, (Math.abs(z) - 420) / 200));
  var deckY = (x) => BRIDGE.rise * Math.sin(Math.PI * (x - BRIDGE.x0) / (BRIDGE.x1 - BRIDGE.x0));
  var onBridge = (x, z) => x > BRIDGE.x0 && x < BRIDGE.x1 && Math.abs(z) < BRIDGE.half;
  var LIMIT = 2300;
  var SIZE = 4800;
  var SEG = 480;
  var CELL = SIZE / SEG;
  var H2 = new Float32Array((SEG + 1) ** 2);
  var smooth = (a, b, v) => {
    const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let j = 0; j <= SEG; j++) for (let i = 0; i <= SEG; i++) {
    const x = i * CELL - SIZE / 2, z = j * CELL - SIZE / 2;
    const dunes = 7 + 5 * Math.sin(x * 0.028 + Math.sin(z * 0.017) * 2) + 4 * Math.sin(z * 0.041 + x * 0.013);
    const peaks = 45 + 30 * Math.sin(x * 0.019) * Math.cos(z * 0.023) + 18 * Math.sin((x + z) * 0.037);
    const h = dunes * smooth(18, 100, outside(x, z)) + peaks * smooth(860, 1080, Math.hypot(x - 280, z)) * smooth(0, 80, outside(x, z) - 15);
    const dry = x > CITY_C.x0 - 16 && z > CITY_C.z0 - 16 && z < CITY_C.z1 + 16;
    const wet = dry ? 0 : 1 - smooth(RIVER_HALF - 4, RIVER_HALF + 12, Math.abs(x - riverX(z)));
    H2[j * (SEG + 1) + i] = (x > 540 && x < 1220 && z > 520 && z < 2150 ? 0 : h + (-7 - h) * wet);
  }
  function groundH(x, z) {
    if (onBridge(x, z)) return deckY(x);
    if (W4.bridge(x, z)) return 0.1;
    const u = Math.max(0, Math.min(SEG - 1e-4, (x + SIZE / 2) / CELL)), v = Math.max(0, Math.min(SEG - 1e-4, (z + SIZE / 2) / CELL));
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * (SEG + 1) + i;
    const h00 = H2[k], h10 = H2[k + 1], h01 = H2[k + SEG + 1], h11 = H2[k + SEG + 2];
    return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
  }
  {
    const groundMat = new THREE5.MeshStandardMaterial({ vertexColors: true, roughness: 0.96, metalness: 0.0 });
    const all = new THREE5.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    all.rotateX(-Math.PI / 2);
    const p = all.attributes.position, col = [], sand = new THREE5.Color(13215339), rock = new THREE5.Color(9070160), c = new THREE5.Color();
    for (let n = 0; n < p.count; n++) {
      p.setY(n, H2[n]);
      c.copy(sand).lerp(rock, smooth(18, 55, H2[n]));
      if (H2[n] < -0.5) c.multiplyScalar(0.62);
      col.push(c.r, c.g, c.b);
    }
    all.setAttribute("color", new THREE5.Float32BufferAttribute(col, 3));
    all.computeVertexNormals();
    const idx = all.index.array, T = 30;
    for (let tz = 0; tz < SEG; tz += T) for (let tx = 0; tx < SEG; tx += T) {
      const g = new THREE5.BufferGeometry();
      for (const name of ["position", "normal", "color"]) g.setAttribute(name, all.attributes[name]);
      const list = [];
      for (let j = tz; j < tz + T; j++) for (let i = tx; i < tx + T; i++) {
        const q2 = (j * SEG + i) * 6;
        for (let k = 0; k < 6; k++) list.push(idx[q2 + k]);
      }
      g.setIndex(list);
      const box3 = new THREE5.Box3(), v = new THREE5.Vector3();
      for (const n of list) box3.expandByPoint(v.fromBufferAttribute(p, n));
      g.boundingBox = box3;
      g.boundingSphere = box3.getBoundingSphere(new THREE5.Sphere());
      const groundTile = new THREE5.Mesh(g, groundMat);
      groundTile.receiveShadow = true;
      scene.add(groundTile);
    }
  }
  var roadSegs = [];
  var decoMeshes = [];
  function road(x0, z0, x1, z1) {
    if (window.CITY_MODELS?.roads) return void roadSegs.push({ a: { x: x0, z: z0 }, b: { x: x1, z: z1 }, half: ROAD / 2 });
    const alongX = z0 === z1, a = alongX ? x0 : z0, b = alongX ? x1 : z1;
    if (alongX) box2(b - a, 0.1, ROAD, 4539981, (a + b) / 2, 5e-3, z0);
    else box2(ROAD, 0.1, b - a, 4539981, x0, 0, (a + b) / 2);
  }
  for (const c of CITIES) {
    for (let i = c.i0; i <= c.i1; i++) window.CITY_MODELS?.roads || road(c.ox + i * BLOCK, c.z0 - ROAD / 2, c.ox + i * BLOCK, c.z1 + ROAD / 2);
    for (let j = c.j0; j <= c.j1; j++) window.CITY_MODELS?.roads || road(c.x0 - ROAD / 2, j * BLOCK, c.x1 + ROAD / 2, j * BLOCK);
    const dash = (v) => Math.abs((v % BLOCK + BLOCK) % BLOCK - BLOCK / 2) < BLOCK / 2 - ROAD / 2 - 2;
    for (let s = c.z0; !window.CITY_MODELS?.roads && s < c.z1; s += 7) if (dash(s + 1.5)) for (let i = c.i0; i <= c.i1; i++) box2(0.3, 0.02, 3, 15918768, c.ox + i * BLOCK, 0.065, s);
    for (let s = c.x0; !window.CITY_MODELS?.roads && s < c.x1; s += 7) if (dash(s - c.ox + 1.5)) for (let j = c.j0; j <= c.j1; j++) box2(3, 0.02, 0.3, 15918768, s, 0.07, j * BLOCK);
  }
  for (const c of CITIES) for (let i = c.i0; i < c.i1; i++) for (let j = c.j0; j < c.j1; j++) {
    const x = c.ox + (i + 0.5) * BLOCK, z = (j + 0.5) * BLOCK, half = BLOCK / 2 - ROAD / 2, W = PAVE, tone = c.lights ? 12172480 : 13087385;
    if (c.lights) box2((half - W) * 2, 0.02, (half - W) * 2, 10724509, x, 5e-3, z);
    for (const s of [-1, 1]) {
      box2(half * 2, 0.09, W, tone, x, 0.01, z + s * (half - W / 2));
      box2(W, 0.09, (half - W) * 2, tone, x + s * (half - W / 2), 0.01, z);
    }
  }
  var WHITE2 = 16053486;
  for (const c of CITIES) for (let i = c.i0; i <= c.i1; i++) for (let j = c.j0; j <= c.j1; j++) {
    const x = c.ox + i * BLOCK, z = j * BLOCK;
    for (const [dx, dz, has] of [[1, 0, i < c.i1 || c === CITY_A && j === 0], [-1, 0, i > c.i0 || c === CITY_B && j === 0], [0, 1, j < c.j1], [0, -1, j > c.j0]]) {
      if (!has || window.CITY_MODELS?.roads) continue;
      for (let o = -8; o <= 8; o += 1.6) box2(dx ? 2.4 : 0.8, 0.02, dx ? 0.8 : 2.4, WHITE2, x + dx * IN + (dx ? 0 : o), 0.066, z + dz * IN + (dx ? o : 0));
      if (litAt(c, i, j)) box2(dx ? 0.4 : 8.6, 0.02, dx ? 8.6 : 0.4, WHITE2, x + dx * STOP + dz * 4.5, 0.067, z + dz * STOP - dx * 4.5);
    }
  }
  var FOOT = { x: CITY_B.ox + 1.5 * BLOCK, half: 1.3, end: 27, flat: 11.6, h: 4.8 };
  var footH = (z) => FOOT.h * Math.max(0, Math.min(1, (FOOT.end - Math.abs(z)) / (FOOT.end - FOOT.flat)));
  for (let z = -FOOT.end; z < FOOT.end; z += 0.7) {
    const m = z + 0.35, y = footH(m);
    box2(FOOT.half * 2, 0.16, 0.74, 7174790, FOOT.x, y - 0.06, m);
    for (const sx of [-1, 1]) box2(0.1, 0.12, 0.74, 14721072, FOOT.x + sx * FOOT.half, y + 1.05, m);
  }
  for (const sx of [-1, 1]) for (let z = -FOOT.end + 2; z <= FOOT.end - 2; z += 2.9) box2(0.09, 1.05, 0.09, 14721072, FOOT.x + sx * FOOT.half, footH(z) + 0.55, z);
  for (const z of [-11.8, 11.8]) for (const sx of [-1, 1]) box2(0.3, FOOT.h, 0.3, 4871261, FOOT.x + sx * 1.15, FOOT.h / 2, z);
  road(CITY_A.x1 + ROAD / 2, 0, BRIDGE.x0, 0);
  road(BRIDGE.x1, 0, CITY_B.x0 - ROAD / 2, 0);
  {
    const STEPS = 26, len = (BRIDGE.x1 - BRIDGE.x0) / STEPS, W = BRIDGE.half * 2;
    for (let i = 0; i < STEPS; i++) {
      const a = BRIDGE.x0 + i * len, b = a + len, x = (a + b) / 2, y = (deckY(a) + deckY(b)) / 2, tilt = Math.atan2(deckY(b) - deckY(a), len);
      const slab = (w, h, d, c, dy, z) => add(new THREE5.BoxGeometry(w, h, d).rotateZ(tilt), c, x, y + dy, z);
      slab(len + 0.15, 0.8, W, 12157018, -0.4, 0);
      slab(len + 0.15, 0.1, ROAD - 1, 4539981, 0.02, 0);
      for (const z of [-BRIDGE.half + 0.3, BRIDGE.half - 0.3]) {
        slab(len + 0.15, 1.1, 0.6, 13803626, 0.55, z);
        solid(x, z, len, 0.6, y + 1.2);
      }
    }
    const SPAN = 13;
    for (let x = BRIDGE.x0 + SPAN; x < BRIDGE.x1; x += SPAN) {
      const top = deckY(x) - 0.6;
      box2(2.6, top + 8, W, 12618328, x, (top - 8) / 2, 0);
      add(new THREE5.ConeGeometry(2, 3, 4), 12618328, x, 0, -BRIDGE.half - 0.5);
      add(new THREE5.ConeGeometry(2, 3, 4), 12618328, x, 0, BRIDGE.half + 0.5);
    }
    for (let x = BRIDGE.x0 + SPAN / 2; x < BRIDGE.x1; x += SPAN)
      for (const z of [-BRIDGE.half + 0.4, BRIDGE.half - 0.4]) add(new THREE5.TorusGeometry(SPAN / 2 - 1, 0.55, 4, 14, Math.PI), 15127210, x, deckY(x) - SPAN / 2 - 0.2, z);
    for (let x = BRIDGE.x0 + 13; x < BRIDGE.x1; x += 26) for (const z of [-BRIDGE.half + 0.3, BRIDGE.half - 0.3]) {
      box2(0.25, 3, 0.25, 3816e3, x, deckY(x) + 2.4, z);
      box2(0.7, 0.7, 0.7, 16769162, x, deckY(x) + 4.1, z);
    }
    for (const x of [BRIDGE.x0 - 2, BRIDGE.x1 + 2]) for (const z of [-BRIDGE.half - 2, BRIDGE.half + 2]) {
      add(new THREE5.CylinderGeometry(2, 2.3, 11, 8), 13213035, x, 5.5, z);
      add(new THREE5.SphereGeometry(2.3, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), 2858138, x, 11, z);
      solid(x, z, 3.8, 3.8, 13);
    }
  }
  {
    const pos = [], idx = [];
    for (let n = 0, z = -SIZE / 2; z <= SIZE / 2; z += 20, n++) {
      pos.push(riverX(z) - RIVER_HALF - 6, WATER_Y, z, riverX(z) + RIVER_HALF + 6, WATER_Y, z);
      if (z + 20 <= SIZE / 2) idx.push(n * 2, n * 2 + 2, n * 2 + 1, n * 2 + 1, n * 2 + 2, n * 2 + 3);
    }
    const g = new THREE5.BufferGeometry();
    g.setAttribute("position", new THREE5.Float32BufferAttribute(pos, 3));
    g.setIndex(idx);
    g.computeVertexNormals();
    scene.add(new THREE5.Mesh(g, new THREE5.MeshPhysicalMaterial({ color: 3116984, metalness: 0.22, roughness: 0.19, clearcoat: 0.9, clearcoatRoughness: 0.12, transparent: true, opacity: 0.9 })));
  }
  var WALLS = [14268810, 13213035, 15127210, 12157018, 14469024];
  var treeSpots;
  function tree(x, z) {
    if (x > 540 && x < 1220 && z > 520 && z < 2150) return;
    const y = groundH(x, z);
    if (window.CITY_MODELS) {
      (treeSpots || (treeSpots = [])).push({ x, y, z });
      solid(x, z, 0.8, 0.8, y + 7);
      return;
    }
    const variant = Math.abs(Math.floor(x * 13 + z * 7)) % 3;
    const foliage = [3046706, 3378234, 3905340, 3575590, 2787384];
    const crown = foliage[Math.abs(Math.floor(x * 13 + z * 7)) % foliage.length];
    if (variant === 0) {
      add(new THREE5.CylinderGeometry(0.24, 0.42, 3.5, 8), 6245680, x, y + 1.55, z);
      add(new THREE5.IcosahedronGeometry(2.25, 1), crown, x, y + 4.35, z);
      add(new THREE5.IcosahedronGeometry(1.7, 1), crown, x - 1.15, y + 4.1, z + 0.55);
      add(new THREE5.IcosahedronGeometry(1.65, 1), crown, x + 1.05, y + 4.45, z - 0.4);
    } else if (variant === 1) {
      add(new THREE5.CylinderGeometry(0.28, 0.4, 4.2, 8), 6245680, x, y + 1.9, z);
      for (let k = 0; k < 3; k++) add(new THREE5.ConeGeometry(2.45 - k * 0.35, 3.6, 8), crown, x, y + 3.6 + k * 1.75, z);
    } else {
      add(new THREE5.CylinderGeometry(0.22, 0.38, 3.1, 8), 6245680, x, y + 1.4, z);
      add(new THREE5.SphereGeometry(2.25, 9, 7), crown, x, y + 4.1, z);
      add(new THREE5.SphereGeometry(1.65, 8, 6), crown, x - 1.15, y + 4.0, z + 0.4);
      add(new THREE5.SphereGeometry(1.6, 8, 6), crown, x + 1.1, y + 4.15, z - 0.35);
    }
    solid(x, z, 0.8, 0.8, y + 7);
  }
  function house(x, z, w, d) {
    const h = 4 + Math.floor(rnd() * 3) * 3, c = pick(WALLS);
    const glass = [3104115, 2446684, 3760200][Math.floor(rnd() * 3)];
    box2(w, h, d, c, x, h / 2, z);
    box2(w + 0.8, 0.45, d + 0.8, 10252624, x, h + 0.18, z);
    box2(w + 0.35, 0.18, d + 0.35, 15127210, x, 0.18, z);
    solid(x, z, w, d, h);
    for (let y = 2.15; y < h - 0.5; y += 3) {
      for (let o = -w / 2 + 1.65; o <= w / 2 - 1.4; o += 2.8) {
        for (const side of [-1, 1]) {
          const face = z + side * (d / 2 + 0.11);
          box2(1.35, 1.72, 0.12, 15127210, x + o, y, face);
          box2(1.05, 1.4, 0.08, glass, x + o, y + 0.04, face + side * 0.07);
          box2(1.5, 0.12, 0.42, 5990256, x + o, y - 0.92, face + side * 0.12);
          box2(0.1, 1.55, 0.14, 15127210, x + o, y, face + side * 0.1);
        }
      }
    }
    // Entry door, stoop and compact exterior AC units make residential streets less box-like.
    const front = z + d / 2 + 0.13;
    box2(1.25, 2.45, 0.16, 2764083, x, 1.23, front);
    box2(0.12, 0.12, 0.08, 16763904, x + 0.38, 1.2, front + 0.12);
    box2(1.8, 0.18, 0.75, 12157018, x, 0.12, front + 0.45);
    if (h > 6) {
      const acx = x + (w > 11 ? 2.6 : -2.6);
      box2(0.9, 0.7, 0.55, 9080211, acx, 2.3, front + 0.32);
      for (let q = -1; q <= 1; q++) box2(0.08, 0.45, 0.04, 3104115, acx + q * 0.2, 2.3, front + 0.62);
    }
    const r = rnd();
    if (r < 0.3) {
      add(new THREE5.SphereGeometry(Math.min(w, d) * 0.28, 12, 7, 0, Math.PI * 2, 0, Math.PI / 2), 2858138, x, h + 0.4, z);
      box2(w * 0.55, 0.25, d * 0.55, 5990256, x, h + 0.1, z);
    } else if (r < 0.62) {
      box2(2.4, 4.4, 2.4, c, x, h + 2.2, z);
      for (const o of [-0.6, 0, 0.6]) box2(0.3, 2.6, 2.5, 7162933, x + o, h + 3.3, z);
      box2(2.8, 0.4, 2.8, 10252624, x, h + 4.5, z);
    } else {
      box2(w * 0.35, 0.25, d * 0.28, 5990256, x, h + 0.3, z);
      for (const u of [-1, 1]) box2(0.22, 0.9, 0.22, 9080211, x + u * w * 0.16, h + 0.72, z);
    }
  }
  var HOSPITAL = { i: -4, j: 3, x: -336, z: 301 };
  function scaledSpot(x, z) {
    const b = window.BIG, k = b ? b.k : 1;
    return [b ? b.cx + (x - b.cx) * k : x, 0.06, b ? b.cz + (z - b.cz) * k : z, Math.PI, k, k, k];
  }
  function hospital(cx, cz) {
    const WHITE3 = 16053488, RED = 14036783, GLASS = 3104115, bz = cz + 4, front2 = bz - 7;
    const H = window.HOSPITAL_MODEL;
    if (H) {
      // مدل رو به ‎+z ساخته شده، پس نیم‌دور می‌چرخد تا در رو به خیابان باشد
      const [x0, x1, z0, z1, top] = H.box, ox = cx + (x0 + x1) / 2, oz = front2 + z1;
      (window.HOSPITAL_SPOTS ||= []).push(scaledSpot(ox, oz));
      solid(cx, oz - (z0 + z1) / 2, x1 - x0, z1 - z0, top);
      const tag = nameTag("بیمارستان");
      tag.material.depthTest = true;
      tag.scale.multiplyScalar(5);
      tag.position.set(cx, top + 2, front2);
      if (!window.BIG) scene.add(tag);
      return;
    }
    box2(26, 9, 14, WHITE3, cx, 4.5, bz);
    solid(cx, bz, 26, 14, 9);
    box2(26.4, 0.5, 14.4, RED, cx, 9.25, bz);
    for (const y of [2.6, 6.2]) for (const u of [-10, -6.5, 6.5, 10]) box2(2.2, 1.8, 0.12, GLASS, cx + u, y, front2 - 0.05);
    box2(3.6, 3, 0.14, GLASS, cx, 1.5, front2 - 0.06);
    box2(6, 0.3, 2.4, RED, cx, 3.4, front2 - 1.2);
    box2(3.2, 0.9, 0.2, RED, cx, 6.4, front2 - 0.1);
    box2(0.9, 3.2, 0.2, RED, cx, 6.4, front2 - 0.12);
    box2(7, 0.05, 9, 14209216, cx, 0.06, front2 - 4.5);
    const sign = nameTag("بیمارستان");
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(5);
    sign.position.set(cx, 10.8, front2);
    scene.add(sign);
  }
  var HOME_BLOCKS = [[0, -1], [-1, 0], [1, 0], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
  var HOME_PLOTS = [[-1, 1], [1, 1], [-1, -1], [1, -1]].flatMap(([a, b]) => HOME_BLOCKS.map(([i, j]) => [i, j, a, b]));
  var STATION = { i: -5, j: -2, x: -432, z: -181 };
  var IMPOUND = [[-440, -173], [-424, -173], [-432, -173]];
  var HOSPITALS = [HOSPITAL, { x: 800, z: -179 }, { x: 608, z: -1879 }];
  var STATIONS = [{ x: STATION.x, z: STATION.z, cell: { x: -413, z: -160 } }, { x: 608, z: 299, cell: { x: 627, z: 320 } }, { x: 896, z: -1887, cell: { x: 915, z: -1866 } }];
  var jail = STATIONS[0];
  function station(cx, cz) {
    const jx = cx + 19, jz = cz + 6, BAR = 3817286;
    box2(7, 0.08, 7, 7171955, jx, 0.06, jz);
    box2(7.3, 0.25, 7.3, BAR, jx, 3, jz);
    for (let u = -3.5; u <= 3.5; u += 0.5) for (const [a, b] of [[u, -3.5], [u, 3.5], [-3.5, u], [3.5, u]]) box2(0.09, 3, 0.09, BAR, jx + a, 1.5, jz + b);
    for (const [a, b, w, d] of [[0, -3.5, 7, 0.2], [0, 3.5, 7, 0.2], [-3.5, 0, 0.2, 7], [3.5, 0, 0.2, 7]]) solid(jx + a, jz + b, w, d, 2.6);
    box2(2.4, 0.4, 0.9, 9067058, jx, 0.4, jz + 2.7);
    const cell = nameTag("بازداشتگاه");
    cell.material.depthTest = true;
    cell.scale.multiplyScalar(3);
    cell.position.set(jx, 3.9, jz - 3.5);
    scene.add(cell);
    const WALL2 = 14278112, GREEN = 1532986, GLASS = 3104115, bz = cz + 8, front2 = bz - 5;
    const M = window.POLICE_MODEL;
    if (M) (window.POLICE_SPOTS ||= []).push(scaledSpot(cx, front2 + M.d / 2));
    const WIDE = M ? 28 : 24, DEEP = M ? M.d : 10, TALL = M ? M.h : 7.5;
    solid(cx, front2 + DEEP / 2, WIDE, DEEP, TALL);
    if (!M) {
    box2(24, 7.5, 10, WALL2, cx, 3.75, bz);
    box2(24.4, 1, 10.4, GREEN, cx, 7.6, bz);
    for (const y of [2.4, 5.4]) for (const u of [-9, -5, 5, 9]) box2(2, 1.6, 0.12, GLASS, cx + u, y, front2 - 0.05);
    box2(2.8, 2.8, 0.14, GLASS, cx, 1.4, front2 - 0.06);
    box2(5, 0.3, 1.8, GREEN, cx, 3.2, front2 - 0.9);
    }
    box2(26, 0.05, 13, 5593183, cx, 0.05, cz - 7);
    for (const u of [-13, 13]) for (let k = 0; k < 5; k++) box2(0.25, 1.1, 0.25, GREEN, cx + u, 0.55, cz - 13 + k * 3);
    for (const [text, y, z, x] of [["کلانتری", TALL + 2, front2, cx], ["پارکینگ توقیف", 2.3, cz - 13, cx - 11]]) {
      const sign = nameTag(text);
      sign.material.depthTest = true;
      sign.scale.multiplyScalar(text.length > 8 ? 3 : 5);
      sign.position.set(x, y, z);
      scene.add(sign);
    }
  }
  var TAXI = { i: 4, j: -2, x: 896, z: -166 };
  function taxiOffice(cx, z0) {
    const front2 = z0 + 16, bz = front2 + 6, DARK2 = 2764083, GLASS = 3104115;
    box2(26, 8, 12, YELLOW, cx, 4, bz);
    solid(cx, bz, 26, 12, 8);
    box2(26.4, 0.8, 12.4, DARK2, cx, 8.2, bz);
    for (const y of [2.4, 5.6]) for (const u of [-9.5, -5, 5, 9.5]) box2(2.6, 1.7, 0.12, GLASS, cx + u, y, front2 - 0.05);
    box2(3.2, 2.9, 0.14, GLASS, cx, 1.45, front2 - 0.06);
    box2(8, 0.3, 2.2, DARK2, cx, 3.3, front2 - 1.1);
    for (let i = 0; i < 26; i++) box2(1, 0.5, 0.1, i % 2 ? DARK2 : 16777215, cx - 12.5 + i, 7.2, front2 - 0.04);
    box2(28, 0.05, 15, 5593183, cx, 0.05, z0 + 7.5);
    for (const u of [-12, -4, 4, 12]) box2(0.18, 0.02, 7, 16053486, cx + u, 0.09, z0 + 8);
    const sign = nameTag("تاکسیرانی");
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(5);
    sign.position.set(cx, 10.4, front2);
    scene.add(sign);
  }
  var OLD_PUMP = { i: 1, j: 3 };
  var NEW_PUMP = { i: 4, j: 3 };
  var pumps = [];
  function petrolStation(cx, z0, wall, trim) {
    const z = z0 + 10, DARK2 = 3356735, WHITE3 = 16053488;
    box2(30, 0.05, 24, 5593183, cx, 0.05, z0 + 12);
    for (const u of [-9, 9]) {
      box2(0.6, 5, 0.6, WHITE3, cx + u, 2.5, z);
      solid(cx + u, z, 0.6, 0.6, 5);
    }
    box2(22, 0.5, 11, WHITE3, cx, 5.25, z);
    box2(22.2, 0.35, 11.2, trim, cx, 5.1, z);
    for (const u of [-4, 4]) {
      box2(1.6, 0.2, 2.4, 14209216, cx + u, 0.1, z);
      box2(0.7, 1.6, 0.9, trim, cx + u, 1, z);
      box2(0.72, 0.35, 0.6, DARK2, cx + u, 1.4, z);
      box2(0.08, 0.9, 0.08, DARK2, cx + u + 0.42, 1, z + 0.3);
      solid(cx + u, z, 0.8, 1, 1.9);
    }
    box2(16, 4, 7, wall, cx, 2, z0 + 24);
    solid(cx, z0 + 24, 16, 7, 4);
    box2(16.4, 0.4, 7.4, trim, cx, 4.2, z0 + 24);
    box2(2.2, 2.6, 0.12, 3104115, cx, 1.3, z0 + 20.45);
    for (const u of [-5, 5]) box2(3.6, 1.8, 0.12, 3104115, cx + u, 1.9, z0 + 20.45);
    const sign = nameTag("پمپ بنزین");
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(5);
    sign.position.set(cx, 7, z - 5.6);
    scene.add(sign);
    pumps.push({ x: cx, z });
  }
  var api = { THREE: THREE5, add, box: box2, solid, disc, rnd, pick };
  var homes = [];
  var doors = [];
  var ROW = [-24, -8, 8, 24];
  var BACK = 27;
  function sideTrees(cx, cz) {
    for (const a of [-1, 1]) for (const o of [-12, 0, 12]) tree(cx + a * 32, cz + o);
  }
  var villaSpots = [];
  function parkBlock(cx, cz, trees) {
    disc(30, 7314261, cx, 0.02, cz);
    const villa = window.CITY_MODELS?.house;
    if (villa) {
      villaSpots.push({ x: cx, z: cz });
      solid(cx, cz, 9, 12, 10);
    }
    for (let t = 0; t < trees; t++) {
      const x = cx + (rnd() - 0.5) * 52, z = cz + (rnd() - 0.5) * 52;
      if (!villa || Math.hypot(x - cx, z - cz) > 14) tree(x, z);
    }
  }
  var POST = { i: 2, j: 0, x: 240, z: 62 };
  function postOffice() {
    const x = POST.x, z = POST.z, Y2 = 15909424, B2 = 2051724;
    box2(22, 0.06, 16, 14278112, x, 0.06, z);
    for (const [u, dz, w, d] of [[0, -8, 22, 0.5], [-11, 0, 0.5, 16], [11, 0, 0.5, 16]]) {
      box2(w, 4, d, Y2, x + u, 2, z + dz);
      solid(x + u, z + dz, w, d, 4);
    }
    box2(5, 1.05, 1, B2, x, 0.53, z - 2);
    solid(x, z - 2, 5, 1, 1.15);
    for (const u of [-7, -5, 6]) box2(1.2, 0.9, 1.2, 10252624, x + u, 0.45, z - 5);
    for (const u of [-11, 11]) box2(0.5, 4.6, 0.5, B2, x + u, 2.3, z + 8);
    box2(22.5, 0.8, 0.5, B2, x, 4.6, z + 8);
    const sign = nameTag("اداره‌ی پست");
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(5);
    sign.position.set(x, 6, z + 8);
    scene.add(sign);
  }
  for (let i = CITY_A.i0; i < CITY_A.i1; i++) for (let j = CITY_A.j0; j < CITY_A.j1; j++) {
    const cx = (i + 0.5) * BLOCK, cz = (j + 0.5) * BLOCK, s = BLOCK - ROAD;
    const eat = FOOD_PLACES.find((p) => p.city === "old" && p.i === i && p.j === j);
    if (i === -3 && j === -1) {
      buildBank(api, nameTag, scene, BANKS[1]);
      sideTrees(cx, cz);
    } else if (eat) {
      buildFood(api, eat, nameTag, scene);
      sideTrees(cx, cz);
    } else if (i === POST.i && j === POST.j) {
      postOffice();
      sideTrees(cx, cz);
    } else if (i === HOSPITAL.i && j === HOSPITAL.j) {
      hospital(cx, cz - 28);
      sideTrees(cx, cz);
    } else if (i === STATION.i && j === STATION.j) {
      station(cx, j * BLOCK + 26);
      sideTrees(cx, cz);
    } else if (i === OLD_PUMP.i && j === OLD_PUMP.j) {
      petrolStation(cx, j * BLOCK + 13, 14268810, 2858138);
      sideTrees(cx, cz);
    } else if (i === 0 && j === 0) {
      disc(30, 7314261, cx, 0.02, cz);
      add(new THREE5.CylinderGeometry(8, 8.6, 0.8, 20), 14209216, cx, 0.4, cz);
      add(new THREE5.CylinderGeometry(7.2, 7.2, 0.1, 20), 4961238, cx, 0.82, cz);
      add(new THREE5.CylinderGeometry(0.5, 0.9, 4, 8), 14209216, cx, 2.4, cz);
      solid(cx, cz, 14, 14, 0.9);
      for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) tree(cx + a * 22, cz + b * 22);
    } else if (rnd() < 0.14 && !HOME_PLOTS.some((p) => p[0] === i && p[1] === j)) parkBlock(cx, cz, 22);
    else {
      for (const u of ROW) for (const b of [-1, 1]) {
        const x = cx + u, z = cz + b * BACK, w = 10 + rnd() * 3, d = 10 + rnd() * 3;
        const n = Math.abs(u) === 8 ? HOME_PLOTS.findIndex((p) => p[0] === i && p[1] === j && p[2] === Math.sign(u) && p[3] === b) : -1;
        if (!window.HOUSES) house(x, z, w, d);
        else if (n >= 0) homes[n] = HOUSES.home(api, x, z, b, n);
        else HOUSES.house(api, x, z, w, d, b);
        if (n < 0) doors.push({ city: CITY_A, x, z: z + b * (d / 2 + 0.3), sx: x, sz: cz + b * (BLOCK / 2 - IN) });
      }
      sideTrees(cx, cz);
      for (let t = 0; t < 4; t++) tree(cx + (rnd() - 0.5) * 40, cz + (rnd() - 0.5) * 20);
    }
  }
  var towerSpots = [];
  function tower(x, z, face) {
    const w = 11 + rnd() * 3, d = 11 + rnd() * 3, h = 9 + Math.floor(rnd() * 6) * 3.4, c = pick([15328474, 13621468, 14136474, 10467524, 11887962]);
    if (window.CITY_MODELS && window.CITY_MODELS.towers) {
      towerSpots.push({ x, z, w, h, d, face });
      solid(x, z, w, d, h);
      box2(w * 0.7, 0.3, 1.2, pick([13912123, 2858138, 14721072]), x, 2.9, z + face * (d / 2 + 0.6));
      box2(1.5, 2.3, 0.12, 3877408, x, 1.15, z + face * (d / 2 + 0.08));
      doors.push({ city: CITY_B, x, z: z + face * (d / 2 + 0.3), sx: x, sz: z + face * (BLOCK / 2 - IN - BACK) });
      return;
    }
    box2(w, h, d, c, x, h / 2, z);
    box2(w + 0.4, 0.5, d + 0.4, 5990256, x, h + 0.25, z);
    box2(2.5, 1.2, 2.5, 9082011, x + w / 5, h + 1, z - d / 5);
    solid(x, z, w, d, h);
    for (let y = 2.6; y < h - 0.8; y += 3.4) {
      box2(w + 0.1, 0.18, d - 2.4, 15127210, x, y - 0.82, z);
      box2(w - 2.4, 0.18, d + 0.1, 15127210, x, y - 0.82, z);
      for (let u = -w / 2 + 1.6; u <= w / 2 - 1.2; u += 2.5) {
        box2(1.65, 1.85, 0.12, 2446684, x + u, y, z + d / 2 + 0.07);
        box2(1.65, 1.85, 0.12, 2446684, x + u, y, z - d / 2 - 0.07);
      }
      for (let u = -d / 2 + 1.5; u <= d / 2 - 1.2; u += 2.5) {
        box2(0.12, 1.85, 1.65, 2446684, x + w / 2 + 0.07, y, z + u);
        box2(0.12, 1.85, 1.65, 2446684, x - w / 2 - 0.07, y, z + u);
      }
    }
    box2(w + 1.1, 0.35, d + 1.1, 15127210, x, h + 0.5, z);
    for (const side of [-1, 1]) box2(0.35, h * 0.72, 0.5, 16053488, x + side * (w / 2 - 0.55), h * 0.52, z + d / 2 + 0.22);
    // Slim architectural fins add depth and a more contemporary skyline silhouette.
    for (const side of [-1, 1]) {
      box2(0.42, h - 1.2, 0.5, 15198183, x + side * (w / 2 - 0.45), h / 2, z + d / 2 + 0.28);
      box2(0.42, h - 1.2, 0.5, 15198183, x + side * (w / 2 - 0.45), h / 2, z - d / 2 - 0.28);
    }
    box2(w * 0.7, 0.3, 1.2, pick([13912123, 2858138, 14721072]), x, 2.9, z + face * (d / 2 + 0.6));
    box2(1.5, 2.3, 0.12, 3877408, x, 1.15, z + face * (d / 2 + 0.08));
    doors.push({ city: CITY_B, x, z: z + face * (d / 2 + 0.3), sx: x, sz: z + face * (BLOCK / 2 - IN - BACK) });
  }
  var B = CITY_B;
  for (let i = B.i0; i < B.i1; i++) for (let j = B.j0; j < B.j1; j++) {
    const cx = B.ox + (i + 0.5) * BLOCK, cz = (j + 0.5) * BLOCK;
    const eat = FOOD_PLACES.find((p) => p.city === "new" && p.i === i && p.j === j);
    if (i === 3 && j === -2) {
      hospital(cx, cz - 28);
      sideTrees(cx, cz);
    } else if (i === 1 && j === 3) {
      station(cx, j * BLOCK + 26);
      sideTrees(cx, cz);
    } else if (eat) {
      buildFood(api, eat, nameTag, scene);
      sideTrees(cx, cz);
    } else if (i === BANK.i && j === BANK.j) {
      buildBank(api, nameTag, scene);
      sideTrees(cx, cz);
    } else if (i === SHOP.i && j === SHOP.j) {
      building(api, nameTag, scene);
      sideTrees(cx, cz);
    } else if (i === TAXI.i && j === TAXI.j) {
      taxiOffice(cx, j * BLOCK + 14);
      sideTrees(cx, cz);
    } else if (i === NEW_PUMP.i && j === NEW_PUMP.j) {
      petrolStation(cx, j * BLOCK + 13, 15328474, 13912123);
      sideTrees(cx, cz);
    } else if (i === 2 && j === 0) {
      disc(30, 7314261, cx, 0.02, cz);
      box2(7, 26, 7, 15127210, cx, 13, cz);
      solid(cx, cz, 7, 7, 26);
      for (const [ox, oz, w, d] of [[0, 3.55, 4, 0.15], [0, -3.55, 4, 0.15], [3.55, 0, 0.15, 4], [-3.55, 0, 0.15, 4]]) box2(w, 4, d, 16645621, cx + ox, 21, cz + oz);
      add(new THREE5.ConeGeometry(5.6, 7, 4).rotateY(Math.PI / 4), 2858138, cx, 29.5, cz);
      for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) if (a || b) tree(cx + a * 22, cz + b * 22);
    } else if (rnd() < 0.16 && i !== 1) parkBlock(cx, cz, 20);
    else {
      for (const u of ROW) for (const b of [-1, 1]) tower(cx + u, cz + b * BACK, b);
      sideTrees(cx, cz);
    }
  }
  var yard = (x, z0, half, depth) => ({ x0: x - half, x1: x + half, z0, z1: z0 + depth });
  var YARDS = [
    ...[[CITY_A, OLD_PUMP], [CITY_B, NEW_PUMP]].map(([c, p]) => yard(c.ox + (p.i + 0.5) * BLOCK, p.j * BLOCK + 8, 15, 29)),
    yard(TAXI.x, TAXI.j * BLOCK + 8, 14, 21),
    // تاکسیرانی
    yard((STATION.i + 0.5) * BLOCK, STATION.j * BLOCK + 8, 13, 18),
    // پارکینگ کلانتری
    yard(SHOP.x, SHOP.j * BLOCK + 8, 16, 77)
    // بنگاه ماشین
    ,
    yard(CITY_C.ox - 2.5 * BLOCK, -20 * BLOCK + 8, 15, 29),
    // پمپ بنزین شهر سوم
    yard(CITY_C.ox + 1.5 * BLOCK, -20 * BLOCK + 8, 13, 40)
    // پارکینگ کلانتری شهر سوم
  ];
  var inYard = (x, z) => YARDS.some((r) => x > r.x0 && x < r.x1 && z > r.z0 && z < r.z1);
  function offRoad(x, z) {
    const c = [...CITIES, CITY_C].find((c2) => x > c2.x0 && x < c2.x1 && z > c2.z0 && z < c2.z1);
    if (!c && (x < -530 || x < 462 && z < -1300)) return Math.max(0, W4.dist(x, z) + 0.9);
    if (!c || inYard(x, z)) return 0;
    const gap = (v) => Math.abs(v - Math.round(v / BLOCK) * BLOCK);
    return Math.min(gap(x - c.ox), gap(z)) - (ROAD / 2 - 0.9);
  }
  function kerbPoint(x, z) {
    const c = [...CITIES, CITY_C].find((c2) => x > c2.x0 && x < c2.x1 && z > c2.z0 && z < c2.z1);
    if (!c) return { x, z };
    const lx = c.ox + Math.round((x - c.ox) / BLOCK) * BLOCK, lz = Math.round(z / BLOCK) * BLOCK;
    return Math.abs(x - lx) < Math.abs(z - lz) ? { x: lx + Math.sign(x - lx) * 6, z } : { x, z: lz + Math.sign(z - lz) * 6 };
  }
  for (const c of [...CITIES, CITY_C]) for (let i = c.i0; i < c.i1; i++) for (let j = c.j0; j < c.j1; j++) {
    const x = c.ox + (i + 0.5) * BLOCK, z = (j + 0.5) * BLOCK, half = BLOCK / 2 - ROAD / 2;
    for (let k = 0; k < half * 2 / 3; k++) for (const s of [-1, 1]) {
      const u = -half + 1.5 + k * 3, color = k % 2 ? 15856108 : 3487805;
      if (!inYard(x + u, z + s * (half - 0.15))) box2(3, 0.24, 0.3, color, x + u, 0.12, z + s * (half - 0.15));
      if (!inYard(x + s * (half - 0.15), z + u)) box2(0.3, 0.24, 3, color, x + s * (half - 0.15), 0.12, z + u);
    }
  }
  for (let z = -420; z <= 420; z += 19) for (const side of [-1, 1]) if (Math.abs(z) > 20) tree(riverX(z) + side * (RIVER_HALF + 11), z);
  for (const [x, z] of [[85.4, 52], [474.6, 52]]) {
    box2(1.2, 0.9, 2.6, 9067058, x, 0.45, z);
    solid(x, z, 1.2, 2.6, 0.9);
    for (let k = -2; k <= 2; k++) box2(0.9, 0.3, 0.45, [13912123, 14721072, 7319103, 15909198, 10173802][k + 2], x, 1.02, z + k * 0.5);
    for (const k of [-1, 1]) box2(0.1, 2.3, 0.1, 3816e3, x, 1.15, z + k * 1.25);
    box2(1.8, 0.12, 3, 12597547, x - 0.2, 2.32, z);
  }
  var FARM = { x: -496, z: 48 };
  box2(10, 0.1, 14, 7031340, FARM.x, 0.05, FARM.z);
  for (let a = -4; a <= 4; a += 2) for (let b = -6; b <= 6; b += 1.5) box2(0.35, 0.5, 0.35, 6268986, FARM.x + a, 0.3, FARM.z + b);
  box2(5, 1.4, 0.5, 12157018, -72, 0.7, 106.8);
  for (let k = 0; k < 6; k++) box2(0.8, 0.3, 0.45, 10838333, -75.5 + k % 3 * 0.85, 0.15 + Math.floor(k / 3) * 0.32, 104.2);
  var KEEP = -350;
  for (let a = -1; a <= 1; a += 2) for (let b = -1; b <= 1; b += 2) {
    add(new THREE5.CylinderGeometry(4, 4.6, 18, 10), 12618328, a * 16, 9, KEEP + b * 16);
    add(new THREE5.ConeGeometry(4.6, 4, 10), 2858138, a * 16, 20, KEEP + b * 16);
    solid(a * 16, KEEP + b * 16, 8, 8, 18);
  }
  for (const [x, z, w, d] of [[0, -16, 26, 3], [-16, 0, 3, 26], [16, 0, 3, 26], [-10, 16, 6, 3], [10, 16, 6, 3]]) {
    box2(w, 9, d, 13803626, x, 4.5, KEEP + z);
    solid(x, KEEP + z, w, d, 9);
  }
  for (let i = 0; i < 1800; i++) {
    const x = 280 + (rnd() - 0.5) * 1700, z = (rnd() - 0.5) * 1700;
    if (outside(x, z) < 14 || Math.abs(x - riverX(z)) < RIVER_HALF + 14) continue;
    if (rnd() < 0.3) tree(x, z);
    else {
      const r = 0.6 + rnd() * 2.4, y = groundH(x, z);
      add(new THREE5.DodecahedronGeometry(r), 10124123, x, y + r * 0.3, z);
      solid(x, z, r * 1.5, r * 1.5, y + r);
    }
  }
  // world3.js: اتوبان جنگلی، شهر سوم، انبار و کارخانه
  {
    for (let k = 1; k < HIGHWAY.length; k++) {
      const a = HIGHWAY[k - 1], b = HIGHWAY[k], x = (a.x + b.x) / 2, z = (a.z + b.z) / 2, len = Math.hypot(b.x - a.x, b.z - a.z), yaw = Math.atan2(b.x - a.x, b.z - a.z);
      if (window.CITY_MODELS?.roads) {
        roadSegs.push({ a, b, half: ROAD / 2 });
        continue;
      }
      add(new THREE5.BoxGeometry(ROAD, 0.1, len + 5).rotateY(yaw), 4539981, x, k % 2 ? 0.01 : 0.016, z);
      add(new THREE5.BoxGeometry(0.3, 0.02, len * 0.5).rotateY(yaw), 15918768, x, 0.08, z);
    }
    const spots = [];
    for (let z = -310; z > -1780; z -= 7) for (let k = 0; k < 8; k++) {
      const x = 752 + (rnd() - 0.5) * 700, tz = z + rnd() * 6;
      if (hwDist(x, tz) > 0) spots.push([x, tz, 0.8 + rnd() * 0.7]);
    }
    const dummy = new THREE5.Object3D();
    for (let n = 0; n < 8; n++) {
      const part2 = spots.filter(([, z]) => Math.min(7, Math.floor((-310 - z + 6) / 190)) === n || n === 0 && z > -310);
      for (const [geo, color, y] of [[new THREE5.CylinderGeometry(0.35, 0.45, 3, 5), 7031340, 1.5], [new THREE5.ConeGeometry(2.4, 6, 6), 3046706, 5.5]]) {
        const m = new THREE5.InstancedMesh(geo, new THREE5.MeshLambertMaterial({ color, flatShading: true }), part2.length);
        part2.forEach(([x, z, k], i) => {
          dummy.position.set(x, groundH(x, z) + y * k, z);
          dummy.scale.setScalar(k);
          dummy.updateMatrix();
          m.setMatrixAt(i, dummy.matrix);
        });
        m.computeBoundingSphere?.();
        scene.add(m);
      }
    }
    const label = (text, x, y, z) => {
      const sign = nameTag(text);
      sign.material.depthTest = true;
      sign.scale.multiplyScalar(5);
      sign.position.set(x, y, z);
      scene.add(sign);
    };
    {
      const rand = W4.rand;
      W4.segs.forEach(({ a, b, half }, k) => {
        const len = Math.hypot(b.x - a.x, b.z - a.z), yaw = Math.atan2(b.x - a.x, b.z - a.z), x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
        if (window.CITY_MODELS?.roads && half < 30 && !W4.bridge(x, z)) return void roadSegs.push({ a, b, half });
        add(new THREE5.BoxGeometry(half * 2, 0.1, len + half).rotateY(yaw), 4539981, x, 0.01 + k % 5 * 3e-3, z);
        const sg = W4.segs[k];
        if (!(sg.grid || sg.hw) || W4.bridge(x, z)) return;
        const line = (off, l, color, along = 0) => add(new THREE5.BoxGeometry(0.25, 0.02, l).rotateY(yaw), color, x + Math.cos(yaw) * off + Math.sin(yaw) * along, 0.086, z - Math.sin(yaw) * off + Math.cos(yaw) * along);
        const l = sg.grid ? len - 30 : len + 0.3;
        for (const o of [-0.25, 0.25]) line(o, l, 15906587);
        for (const o of [-1, 1]) line(o * (half - 0.6), l, 16053486);
        if (sg.grid) {
          for (let u = -l / 2 + 3; u < l / 2; u += 8) for (const o of [-4.5, 4.5]) line(o, 3, 16053486, u);
          for (const u of [-1, 1]) for (let o = -7.5; o <= 7.5; o += 2.5) add(new THREE5.BoxGeometry(1.2, 0.02, 3).rotateY(yaw), 16053486, x + Math.sin(yaw) * u * (len / 2 - 12) + Math.cos(yaw) * o, 0.087, z + Math.cos(yaw) * u * (len / 2 - 12) - Math.sin(yaw) * o);
        }
      });
      for (const { x, z } of W4.boulders) {
        add(new THREE5.DodecahedronGeometry(1.9), 9070160, x, 1, z);
        solid(x, z, 2.8, 2.8, 3);
      }
      for (let x = 340; x <= 440; x += 10) for (const s of [-8, 8]) {
        box2(10, 1, 0.5, 13803626, x, 0.6, -2016 + s);
        solid(x, -2016 + s, 10, 0.5, 2);
      }
      box2(108, 0.6, 16, 9070160, 390, -0.25, -2016);
      for (const c of W4.stops) {
        const api = { box: box2, solid };
        buildFood(api, { x: c.x - 26, z: c.z - 12, kind: "restaurant" }, nameTag, scene);
        buildFood(api, { x: c.x + 6, z: c.z - 12, kind: "market" }, nameTag, scene);
        const hx = c.x + 33, hz = c.z - 14;
        box2(14, 4.2, 9, 16053488, hx, 2.1, hz);
        solid(hx, hz, 14, 9, 4.2);
        box2(2.4, 0.7, 0.2, 14036783, hx, 3, hz + 4.6);
        box2(0.7, 2.4, 0.2, 14036783, hx, 3, hz + 4.6);
        box2(2, 2.4, 0.2, 3104115, hx - 4, 1.2, hz + 4.6);
        const tag = nameTag("درمانگاه");
        tag.position.set(hx, 6, hz + 4);
        scene.add(tag);
        W4.clinics.push({ x: hx, z: hz + 8 });
        box2(20, 0.5, 9, 14036783, c.x, 4.6, c.z + 17);
        for (const u of [-9, 9]) box2(0.5, 4.6, 0.5, 14278112, c.x + u, 2.3, c.z + 17);
        for (const u of [-3, 3]) {
          box2(1, 1.8, 0.7, 14721072, c.x + u, 0.9, c.z + 17);
          solid(c.x + u, c.z + 17, 1, 0.7, 1.8);
        }
        pumps.push({ x: c.x, z: c.z + 17 });
        const sign = nameTag("پمپ بنزین");
        sign.position.set(c.x, 6.5, c.z + 17);
        scene.add(sign);
      }
      const big = (cx, cz, k, build) => {
        const add0 = add, solid0 = solid;
        add = (g, c, x, y, z) => add0(g.scale(k, k, k), c, cx + (x - cx) * k, y * k, cz + (z - cz) * k);
        solid = (x, z, w, d, h) => solid0(cx + (x - cx) * k, cz + (z - cz) * k, w * k, d * k, h * k);
        // مدل‌های آماده هم باید مثل بقیه‌ی ساختمان بزرگ شوند
        window.BIG = { cx, cz, k };
        build({ box: (...a) => box2(...a), solid: (...a) => solid(...a) });
        window.BIG = null;
        add = add0;
        solid = solid0;
      };
      const label = (text, x, y, z) => {
        const tag = nameTag(text);
        tag.scale.multiplyScalar(3);
        tag.position.set(x, y, z);
        scene.add(tag);
      };
      for (const c of W4.plots) {
        if (c.kind === "hospital") {
          big(c.x, c.z, 2, () => hospital(c.x, c.z));
          HOSPITALS.push({ x: c.x, z: c.z - 13 });
          label("بیمارستان", c.x, 24, c.z);
        } else if (c.kind === "police") {
          const x = c.x - 10, z = c.z + 2;
          big(x, z, 1.6, () => station(x, z));
          STATIONS.push({ x, z: z - 24, cell: { x: x + 30.4, z: z + 9.6 } });
          label("کلانتری", x, 18, z + 12);
        } else if (c.kind === "pump") {
          const n = pumps.length;
          big(c.x, c.z, 2, () => petrolStation(c.x, c.z - 12, 15328474, 13912123));
          pumps[n] = { x: c.x, z: c.z - 4 };
          label("پمپ بنزین بزرگ", c.x, 15, c.z);
        } else if (c.kind === "bank") {
          const at = { x: c.x, z: c.z };
          big(at.x, at.z, 1.5, (api) => buildBank(api, nameTag, scene, at));
          BANKS.push(at);
        } else {
          big(c.x, c.z, 1.7, (api) => buildFood(api, { x: c.x, z: c.z, kind: c.kind }, nameTag, scene));
          W4.food.push({ x: c.x, z: c.z, kind: c.kind });
          label(c.kind === "market" ? "هایپرمارکت" : "رستوران بزرگ", c.x, 11, c.z);
        }
      }
      const glass = [8362655, 10197915, 12159320, 6190983, 13086620, 7629416];
      const clear = (x, z, w, d) => {
        for (let u = 0; u <= 6; u++) for (let v = 0; v <= 6; v++) if (W4.dist(x - w / 2 + u * w / 6, z - d / 2 + v * d / 6) < 2) return false;
        return !colliders.some((c) => x + w / 2 > c.x0 && x - w / 2 < c.x1 && z + d / 2 > c.z0 && z - d / 2 < c.z1);
      };
      // پیاده‌رو و چراغ کنار هر خیابان شهر چهارم
      W4.segs.forEach(({ a, b, half }, k) => {
        if (half !== 9 || a.x > -990 || b.x > -990 || a.z > -140) return;
        const len = Math.hypot(b.x - a.x, b.z - a.z), yaw = Math.atan2(b.x - a.x, b.z - a.z), x = (a.x + b.x) / 2, z = (a.z + b.z) / 2;
        add(new THREE5.BoxGeometry(25, 0.04, len + 7).rotateY(yaw), 12172480, x, -0.012 + k % 7 * 1e-3, z);
        const lx = x + Math.cos(yaw) * 11, lz = z - Math.sin(yaw) * 11;
        if (W4.dist(lx, lz) > 1) {
          box2(0.2, 5, 0.2, 3818074, lx, 2.5, lz);
          box2(0.9, 0.3, 0.9, 16774064, lx, 5.1, lz);
        }
      });
      // ساختمان‌ها نامنظم: برج در مرکز، آپارتمان دورش، خانه‌ی کوتاه در حاشیه، و یک پارک بزرگ
      const walls = [14268037, 13215372, 11887434, 15128749, 10128784];
      for (let gx = -2130; gx < -1060; gx += 26) for (let gz = -1280; gz < -210; gz += 26) {
        const x = gx + (rand() - 0.5) * 12, z = gz + (rand() - 0.5) * 12;
        const r = Math.hypot(x + 1602, z + 752) / 600;
        if (Math.hypot(x + 1850, z + 500) < 150) {
          if (clear(x, z, 7, 7)) {
            box2(0.8, 3, 0.8, 7031340, x, 1.5, z);
            box2(5, 4, 5, 3046706, x, 5, z);
            solid(x, z, 1, 1, 6);
          }
          continue;
        }
        if (rand() < 0.08) continue;
        const tall = r < 0.45, low = r > 0.85;
        const w = (tall ? 18 : low ? 11 : 15) + rand() * (tall ? 12 : low ? 8 : 12), d = (tall ? 18 : low ? 11 : 15) + rand() * (tall ? 12 : low ? 8 : 12);
        if (!clear(x, z, w + 4, d + 4)) continue;
        const h = tall ? 35 + rand() * rand() * 110 : low ? 4 + rand() * 5 : 12 + rand() * 18;
        box2(w, h, d, low ? walls[Math.floor(rand() * walls.length)] : glass[Math.floor(rand() * glass.length)], x, h / 2, z);
        if (low) {
          add(new THREE5.ConeGeometry(Math.max(w, d) * 0.72, 3.5, 4).rotateY(Math.PI / 4), 10438196, x, h + 1.7, z);
          box2(2, 2.6, 0.2, 5388830, x, 1.3, z + d / 2 + 0.1);
        } else {
          for (let y = 5; y < h - 2; y += 5) box2(w + 0.2, 1.8, d + 0.2, 2306365, x, y, z);
          box2(w * (0.3 + rand() * 0.4), 2 + rand() * 6, d * 0.5, 9080212, x, h + 2, z);
        }
        solid(x, z, w, d, h);
      }
    }
    const C = CITY_C;
    for (let i = C.i0; i <= C.i1; i++) window.CITY_MODELS?.roads || road(C.ox + i * BLOCK, C.z0 - ROAD / 2, C.ox + i * BLOCK, C.z1 + ROAD / 2);
    for (let j = C.j0; j <= C.j1; j++) window.CITY_MODELS?.roads || road(C.x0 - ROAD / 2, j * BLOCK, C.x1 + ROAD / 2, j * BLOCK);
    for (let s = C.z0; s < C.z1; s += 7) if (Math.abs((s + 1.5 - Math.floor((s + 1.5) / BLOCK) * BLOCK) - BLOCK / 2) < BLOCK / 2 - ROAD / 2 - 2) for (let i = C.i0; i <= C.i1; i++) box2(0.3, 0.02, 3, 15918768, C.ox + i * BLOCK, 0.065, s);
    for (let s = C.x0; s < C.x1; s += 7) if (Math.abs((s + 1.5 - C.ox - Math.floor((s + 1.5 - C.ox) / BLOCK) * BLOCK) - BLOCK / 2) < BLOCK / 2 - ROAD / 2 - 2) for (let j = C.j0; j <= C.j1; j++) box2(3, 0.02, 0.3, 15918768, s, 0.07, j * BLOCK);
    for (let i = C.i0; i < C.i1; i++) for (let j = C.j0; j < C.j1; j++) {
      const cx = C.ox + (i + 0.5) * BLOCK, cz = (j + 0.5) * BLOCK, key = i + "," + j;
      {
        const half = BLOCK / 2 - ROAD / 2;
        for (const q of [-1, 1]) {
          box2(half * 2, 0.09, PAVE, 13087385, cx, 0.01, cz + q * (half - PAVE / 2));
          box2(PAVE, 0.09, (half - PAVE) * 2, 13087385, cx + q * (half - PAVE / 2), 0.01, cz);
        }
      }
      box2(BLOCK - ROAD, 0.04, BLOCK - ROAD, 12172480, cx, 0.02, cz);
      if (key === "-1,-20" || key === "0,-20") buildFood(api, FOOD_PLACES.find((p) => p.city === "third" && Math.abs(p.x - cx) < 1), nameTag, scene);
      else if (key === "-2,-20") hospital(cx, cz);
      else if (key === "1,-20") station(cx, cz);
      else if (key === "-1,-21") buildBank(api, nameTag, scene, BANKS[2]);
      else if (key === "-3,-20") petrolStation(cx, j * BLOCK + 13, 15328474, 13912123);
      else for (const u of [-16, 16]) for (const b of [-1, 1]) {
        if (window.HOUSES) HOUSES.house(api, cx + u, cz + b * 24, 12, 12, b);
        else house(cx + u, cz + b * 24, 12, 12);
      }
    }
    road(CITY_B.x1, 192, 1120, 192);
    for (const [k, z] of [80, 130].entries()) {
      box2(40, 8, 30, k ? 9082011 : 10252624, 1140, 4, z);
      solid(1140, z, 40, 30, 8);
      label("انبار", 1140, 11, z);
    }
    for (const z of [250, 305]) {
      box2(44, 11, 34, 12157018, 1140, 5.5, z);
      solid(1140, z, 44, 34, 11);
      for (const u of [-12, 0, 12]) add(new THREE5.CylinderGeometry(2, 2.6, 16, 8), 5990256, 1140 + u, 19, z);
      label("کارخانه", 1140, 30, z);
    }
  }
  // City finish pass: street lamps, crosswalks, curb ramps, benches, planters and parking bays.
  {
    const pole = 3356735, warm = 16770224, concrete = 12157018, asphaltMark = 16053486;
    const addLamp = (x, z, yaw = 0) => {
      const y = groundH(x, z);
      add(new THREE5.CylinderGeometry(0.16, 0.24, 6.8, 8), pole, x, y + 3.4, z);
      add(new THREE5.BoxGeometry(2.4, 0.16, 0.16).rotateY(yaw), pole, x + Math.sin(yaw) * 0.9, y + 6.55, z + Math.cos(yaw) * 0.9);
      add(new THREE5.BoxGeometry(0.72, 0.18, 0.42).rotateY(yaw), warm, x + Math.sin(yaw) * 1.9, y + 6.42, z + Math.cos(yaw) * 1.9);
      solid(x, z, 0.45, 0.45, y + 6.9);
    };
    const addBench = (x, z, yaw = 0) => {
      const seat = new THREE5.BoxGeometry(3.1, 0.18, 0.75).rotateY(yaw);
      const back = new THREE5.BoxGeometry(3.1, 1.0, 0.14).rotateY(yaw);
      add(seat, 5990256, x, 0.65, z);
      add(back, 9080211, x - Math.cos(yaw) * 0.28, 1.15, z + Math.sin(yaw) * 0.28);
      for (const q of [-1, 1]) add(new THREE5.BoxGeometry(0.16, 0.65, 0.16), pole, x + Math.cos(yaw) * q * 1.15, 0.34, z - Math.sin(yaw) * q * 1.15);
    };
    for (const c of CITIES) {
      for (let i = c.i0; i <= c.i1; i++) for (let j = c.j0; j <= c.j1; j++) {
        const x = c.ox + i * BLOCK, z = j * BLOCK;
        // Zebra crossings on the principal approaches to every grid intersection.
        for (const side of [-1, 1]) {
          if (!window.CITY_MODELS?.roads && i < c.i1) for (let q = -6; q <= 6; q += 2.4) box2(0.9, 0.035, 1.05, asphaltMark, x + ROAD / 2 + 1.2, 0.095, z + side * q);
          if (!window.CITY_MODELS?.roads && j < c.j1) for (let q = -6; q <= 6; q += 2.4) box2(1.05, 0.035, 0.9, asphaltMark, x + side * q, 0.095, z + ROAD / 2 + 1.2);
        }
        // One paired lamp set per block, kept on sidewalks rather than in the carriageway.
        if ((i + j) % 2 === 0) {
          addLamp(x + (i < c.i1 ? 13 : -13), z + 13, 0);
          addLamp(x - 13, z - 13, Math.PI);
        }
      }
    }
    // Small neighborhood plazas in the older city and the commercial center.
    for (const [x, z, yaw] of [[-48, -48, 0], [48, 48, Math.PI / 2], [560, -48, 0], [752, 144, Math.PI / 2]]) {
      for (const q of [-1, 1]) {
        addBench(x + q * 7, z, yaw);
        add(new THREE5.CylinderGeometry(1.05, 1.25, 0.7, 10), concrete, x + q * 3.5, 0.35, z + 4);
        add(new THREE5.SphereGeometry(0.72, 8, 6), 3575590, x + q * 3.5, 1.15, z + 4);
      }
    }
    // Painted parking bays in commercial streets.
    for (const [cx, cz] of [[896, -166], [560, 48], [240, 62], [-432, -181]]) {
      for (let q = -2; q <= 2; q++) {
        box2(0.18, 0.035, 5.2, asphaltMark, cx + q * 3.1, 0.1, cz + 17);
        box2(2.9, 0.035, 0.18, asphaltMark, cx + q * 3.1, 0.1, cz + 14.5);
      }
      box2(16, 0.04, 0.35, 16763904, cx, 0.12, cz + 11.7);
    }
  }
  var mats = /* @__PURE__ */ new Map();
  // بافت‌های ساختگی (بدون فایل عکس): آسفالت، سنگ‌فرش، چمن، برگ، آجر و نما
  var detail = (m, c) => {
    if (!Number.isInteger(c)) return;
    const r = (c >> 16 & 255) / 255, g = (c >> 8 & 255) / 255, b = (c & 255) / 255;
    const hi = Math.max(r, g, b), lo = Math.min(r, g, b), light = (hi + lo) / 2;
    const green = g === hi && g - lo > 0.08;
    const grey = hi - lo < 0.14;
    const warm = r === hi && r - b > 0.16;
    const flat = green ? "k *= 0.82 + 0.3 * noise(vW.xz * 0.35) + 0.14 * fade * (noise(vW.xz * 5.0) - 0.5);" : grey && light < 0.42 ? "k *= 0.9 + 0.14 * noise(vW.xz * 0.2) + 0.3 * fade * (noise(vW.xz * 9.0) - 0.5);" : grey ? "vec2 t = vW.xz / 1.2; vec2 e = step(vec2(0.04), fract(t)); k *= mix(1.0, (0.72 + 0.28 * e.x * e.y) * (0.92 + 0.16 * hash(floor(t))), fade);" : "k *= 0.94 + 0.12 * noise(vW.xz * 1.5);";
    const side = green ? "k *= 0.72 + 0.56 * mix(0.5, noise(vW.xz * 3.0 + vW.y * 2.3), fade);" : warm ? "vec2 t = vec2((vW.x + vW.z) / 0.7, vW.y / 0.3); t.x += 0.5 * mod(floor(t.y), 2.0); vec2 e = step(vec2(0.06, 0.14), fract(t)); k *= mix(1.0, (0.7 + 0.3 * e.x * e.y) * (0.85 + 0.3 * hash(floor(t))), fade);" : "k *= 1.0 - 0.14 * fade * step(fract(vW.y / 3.2), 0.05); k *= 0.95 + 0.1 * noise(vec2(vW.x + vW.z, vW.y) * 0.8);";
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vW;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;");
      sh.fragmentShader = sh.fragmentShader.replace("#include <common>", `#include <common>
varying vec3 vW;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + 1.0), f.x), f.y); }`).replace("#include <color_fragment>", `#include <color_fragment>
{ float k = 1.0; float fade = 1.0 - smoothstep(35.0, 120.0, length(vW - cameraPosition));
if (abs(normalize(cross(dFdx(vW), dFdy(vW))).y) > 0.8) { ${flat} } else { ${side} }
diffuseColor.rgb *= k; }`);
    };
    m.customProgramCacheKey = () => flat + side;
  };
  var mat = (c) => {
    if (!mats.has(c)) mats.set(c, new THREE5.MeshLambertMaterial({
      color: c, flatShading: true
    }));
    detail(mats.get(c), c);
    return mats.get(c);
  };
  for (const { color, list } of buckets.values()) {
    const worldMesh = new THREE5.Mesh((0, import_BufferGeometryUtils2.mergeGeometries)(list), mat(color));
    worldMesh.castShadow = true;
    worldMesh.receiveShadow = true;
    scene.add(worldMesh);
  }
  // درخت‌های آماده از models.js، با instancing تا بازی سبک بماند
  if (window.CITY_MODELS) {
    const bytes = (t) => Uint8Array.from(atob(t), (ch) => ch.charCodeAt(0));
    const load = (m) => {
      const p = new Int16Array(bytes(m.p).buffer), c = bytes(m.c), col = new Float32Array(c.length), t = new THREE5.Color();
      for (let i = 0; i < c.length; i += 3) t.setRGB(c[i] / 255, c[i + 1] / 255, c[i + 2] / 255, THREE5.SRGBColorSpace).toArray(col, i);
      const geo = new THREE5.BufferGeometry();
      geo.setAttribute("position", new THREE5.BufferAttribute(Float32Array.from(p, (v) => v / (m.k || 100)), 3));
      geo.setAttribute("color", new THREE5.BufferAttribute(col, 3));
      geo.computeVertexNormals();
      geo.computeBoundingBox();
      return geo;
    };
    const models = window.CITY_MODELS.trees.map(load);
    const treeMat = new THREE5.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    const groups = new Map();
    for (const s of treeSpots || []) {
      const n = Math.abs(Math.floor(s.x * 13 + s.z * 7)) % models.length;
      const key = n + "|" + Math.floor(s.x / 160) + "|" + Math.floor(s.z / 160);
      if (!groups.has(key)) groups.set(key, { n, list: [] });
      groups.get(key).list.push(s);
    }
    const dummy = new THREE5.Object3D();
    for (const { n, list } of groups.values()) {
      const inst = new THREE5.InstancedMesh(models[n], treeMat, list.length);
      list.forEach((s, i) => {
        const size = (5.6 + Math.abs(s.x + s.z) % 1.6) / models[n].boundingBox.max.y;
        dummy.position.set(s.x, s.y, s.z);
        dummy.rotation.y = s.x * 7 + s.z;
        dummy.scale.setScalar(size);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.castShadow = inst.receiveShadow = true;
      inst.computeBoundingSphere();
      scene.add(inst);
    }
    const towers = (window.CITY_MODELS.towers || []).map(load);
    const blocks = new Map();
    for (const s of towerSpots) {
      const n = Math.abs(Math.floor(s.x * 3 + s.z)) % towers.length;
      const key = n + "|" + Math.floor(s.x / 160) + "|" + Math.floor(s.z / 160);
      if (!blocks.has(key)) blocks.set(key, { n, list: [] });
      blocks.get(key).list.push(s);
    }
    for (const { n, list } of blocks.values()) {
      const inst = new THREE5.InstancedMesh(towers[n], treeMat, list.length);
      const size = towers[n].boundingBox.getSize(new THREE5.Vector3());
      list.forEach((s, i) => {
        dummy.position.set(s.x, 0, s.z);
        dummy.rotation.y = s.face > 0 ? 0 : Math.PI;
        dummy.scale.set(s.w / size.x, s.h / size.y, s.d / size.z);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.castShadow = inst.receiveShadow = true;
      inst.computeBoundingSphere();
      scene.add(inst);
    }
  }
  // کاشی خیابان از پک LowPoly و خانه‌ی سنگی
  if (window.CITY_MODELS) {
    const { roads, house: villa } = window.CITY_MODELS;
    const read = (m) => {
      const bytes = (t) => Uint8Array.from(atob(t), (ch) => ch.charCodeAt(0));
      const p = new Int16Array(bytes(m.p).buffer), c = bytes(m.c), col = new Float32Array(c.length), t = new THREE5.Color();
      for (let i = 0; i < c.length; i += 3) t.setRGB(c[i] / 255, c[i + 1] / 255, c[i + 2] / 255, THREE5.SRGBColorSpace).toArray(col, i);
      const geo = new THREE5.BufferGeometry();
      geo.setAttribute("position", new THREE5.BufferAttribute(Float32Array.from(p, (v) => v / m.k), 3));
      geo.setAttribute("color", new THREE5.BufferAttribute(col, 3));
      if (m.i) geo.setIndex(new THREE5.BufferAttribute(new (m.w === 4 ? Uint32Array : Uint16Array)(bytes(m.i).buffer), 1));
      geo.computeVertexNormals();
      return geo;
    };
    const material = new THREE5.MeshLambertMaterial({ vertexColors: true, flatShading: true });
    const place = (geo, list) => {
      if (!list.length) return;
      const inst = new THREE5.InstancedMesh(geo, material, list.length), dummy = new THREE5.Object3D();
      list.forEach(([x, y, z, ry, sx, sy, sz, rz = 0], i) => {
        dummy.position.set(x, y, z);
        dummy.rotation.set(0, ry, rz, "YZX");
        dummy.scale.set(sx, sy, sz);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      });
      inst.receiveShadow = true;
      inst.castShadow = geo === villaGeo;
      inst.computeBoundingSphere();
      scene.add(inst);
    };
    const villaGeo = villa && read(villa);
    if (villa) place(villaGeo, villaSpots.map((v) => [v.x, 0, v.z, 0, 1.2, 1.2, 1.2]));
    if (roads) {
      const tiles = { straight: [], crossroad: [], intersection: [], bend: [] };
      const put = (name, x, z, k, len = ROAD) => tiles[name].push([x, 0, z, k * Math.PI / 2, len, 6, ROAD]);
      const turn = (name, arms) => [0, 1, 2, 3].find((k) => roads[name].open.map((_, d) => roads[name].open[(d + k) % 4]).join() === arms.join());
      for (const c of [...CITIES, CITY_C]) for (let i = c.i0; i <= c.i1; i++) for (let j = c.j0; j <= c.j1; j++) {
        const x = c.ox + i * BLOCK, z = j * BLOCK;
        const arms = [i < c.i1 || c === CITY_A && j === 0, j < c.j1, i > c.i0 || c === CITY_B && j === 0, j > c.j0].map(Number);
        const count = arms[0] + arms[1] + arms[2] + arms[3];
        const name = count === 4 ? "crossroad" : count === 3 ? "intersection" : "bend";
        put(name, x, z, turn(name, arms) ?? 0);
        const step = (BLOCK - ROAD) / 4;
        for (let n = 0; n < 4; n++) {
          const o = ROAD / 2 + step * (n + 0.5);
          if (i < c.i1) put("straight", x + o, z, 0, step);
          if (j < c.j1) put("straight", x, z + o, 1, step);
        }
      }
      const lines = [];
      for (const c of [...CITIES, CITY_C]) {
        for (let i = c.i0; i <= c.i1; i++) lines.push({ a: { x: c.ox + i * BLOCK, z: c.z0 }, b: { x: c.ox + i * BLOCK, z: c.z1 }, half: ROAD / 2 });
        for (let j = c.j0; j <= c.j1; j++) lines.push({ a: { x: c.x0, z: j * BLOCK }, b: { x: c.x1, z: j * BLOCK }, half: ROAD / 2 });
      }
      showcase(read, material);
      roadSegs.forEach(({ a, b, half }, k) => {
        const total = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.ceil(total / 20)), yaw = Math.atan2(a.z - b.z, b.x - a.x);
        for (let q = 0; q < n; q++) {
          const at = (t) => ({ x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t });
          const p0 = at(q / n), p1 = at((q + 1) / n), m = at((q + 0.5) / n), y0 = groundH(p0.x, p0.z), y1 = groundH(p1.x, p1.z);
          tiles.straight.push([m.x, (y0 + y1) / 2 + (k % 4) * 4e-3, m.z, yaw, total / n + 0.8, 6, half * 2, Math.atan2(y1 - y0, total / n)]);
        }
      });
      decorate(lines.concat(roadSegs), read, material);
      for (const name in tiles) place(read(roads[name]), tiles[name]);
    }
    if (window.HOSPITAL_MODEL) place(read(window.HOSPITAL_MODEL), window.HOSPITAL_SPOTS || []);
    if (window.POLICE_MODEL) place(read(window.POLICE_MODEL), window.POLICE_SPOTS || []);
    const homeModels = window.CITY_MODELS.houses;
    if (homeModels) {
      const lists = homeModels.map(() => []);
      for (const s of window.HOUSE_SPOTS || []) {
        const n = Math.abs(Math.floor(s.x * 7 + s.z * 3)) % homeModels.length, [w, , d] = homeModels[n].s;
        lists[n].push([s.x, 0, s.z, s.front > 0 ? 0 : Math.PI, s.w / w, Math.min(1, (s.w / w + s.d / d) / 2 + 0.15), s.d / d]);
      }
      lists.forEach((list, n) => place(read(homeModels[n]), list));
    }
    if (!roads) {
    }
  }
  // همه‌ی مدل‌های پک LowPoly، فقط در جای خالی (دور از جاده، ساختمان و رودخانه) در هر چهار شهر
  // محله‌ی جدید جنوب شهر دوم: هر مدل پک دست‌کم یک بار، ردیف به ردیف و بدون تداخل
  function showcase(read, material) {
    const all = [...window.CITY_MODELS.all, ...window.CITY_MODELS.ground || []];
    if (!all.length) return;
    all.sort((a, b) => b.s[2] - a.s[2]);
    const X0 = 580, X1 = 1180, street = (z) => roadSegs.push({ a: { x: 556, z }, b: { x: X1, z }, half: 7 });
    let x = X0, z = 600, depth = 0;
    const dummy = new THREE5.Object3D();
    street(z - 14);
    for (const m of all) {
      const k = Math.min(1, 200 / Math.max(m.s[0], m.s[2])), w = m.s[0] * k, d = m.s[2] * k;
      // مسیر وسط (x = 752) برای رانندگی خالی می‌ماند
      if (x < 764 && x + w > 740) x = 764;
      if (x + w > X1) {
        z += depth + 22;
        street(z - 11);
        x = X0;
        depth = 0;
        if (x < 764 && x + w > 740) x = 764;
      }
      const mesh = new THREE5.InstancedMesh(read(m), material, 1);
      dummy.position.set(x + w / 2, m.s[1] < 0.6 ? 0.03 : 0, z + d / 2);
      dummy.scale.setScalar(k);
      dummy.updateMatrix();
      mesh.setMatrixAt(0, dummy.matrix);
      mesh.receiveShadow = true;
      mesh.castShadow = m.s[1] > 3;
      mesh.computeBoundingSphere();
      scene.add(mesh);
      decoMeshes.push(mesh);
      if (m.s[1] > 0.8 && Math.max(w, d) > 0.8) solid(x + w / 2, z + d / 2, w * 0.9, d * 0.9, m.s[1]);
      x += w + 4;
      depth = Math.max(depth, d);
    }
    // جاده‌ی ورودی از شهر دوم
    roadSegs.push({ a: { x: 752, z: CITY_B.z1 + ROAD / 2 }, b: { x: 752, z: z + depth }, half: ROAD / 2 });
    console.log("district models:", all.length, "ends at z =", z + depth);
  }
  function decorate(lines, read, material) {
    const models = window.CITY_MODELS.all;
    if (!models) return;
    let seed = 99;
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const cells = new Map(), CELL2 = 40;
    const each = (x0, x1, z0, z1, fn) => {
      for (let i = Math.floor(x0 / CELL2); i <= Math.floor(x1 / CELL2); i++) for (let j = Math.floor(z0 / CELL2); j <= Math.floor(z1 / CELL2); j++) fn(i + "," + j);
    };
    const block = (x0, x1, z0, z1) => each(x0, x1, z0, z1, (k) => {
      if (!cells.has(k)) cells.set(k, []);
      cells.get(k).push([x0, x1, z0, z1]);
    });
    for (const c of colliders) block(c.x0, c.x1, c.z0, c.z1);
    for (const { a, b, half } of lines) {
      const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / half) || 1;
      for (let q = 0; q <= n; q++) {
        const x = a.x + (b.x - a.x) * q / n, z = a.z + (b.z - a.z) * q / n;
        block(x - half, x + half, z - half, z + half);
      }
    }
    const free = (x0, x1, z0, z1) => {
      let ok = true;
      each(x0, x1, z0, z1, (k) => ok && (ok = !(cells.get(k) || []).some((r) => x0 < r[1] && x1 > r[0] && z0 < r[3] && z1 > r[2])));
      return ok;
    };
    const cell = (x, z) => Math.floor(x / 192) + "|" + Math.floor(z / 192);
    const order = models.map((m, i) => i).sort((a, b) => models[b].s[0] * models[b].s[2] - models[a].s[0] * models[a].s[2]);
    const spots = models.map(() => ({}));
    for (const area of [CITY_A, CITY_B, CITY_C, W4.rect]) for (const i of order) {
      const [w, h, d] = models[i].s, big = Math.max(w, d);
      let left = big > 3 ? 1 : 2;
      // بزرگ‌ها اگر داخل شهر جا نشدند، حاشیه‌ی بیرون شهر را هم امتحان می‌کنیم
      for (let t = 0; t < 900 && left; t++) {
        const pad = t < 300 ? 0 : t < 600 ? 90 : 220;
        const x = area.x0 - pad + rand() * (area.x1 - area.x0 + pad * 2), z = area.z0 - pad + rand() * (area.z1 - area.z0 + pad * 2);
        const box = [x - w / 2 - 0.5, x + w / 2 + 0.5, z - d / 2 - 0.5, z + d / 2 + 0.5];
        if (Math.abs(x - riverX(z)) < RIVER_HALF + big || !free(...box)) continue;
        const y = groundH(x, z);
        block(...box);
        (spots[i][cell(x, z)] || (spots[i][cell(x, z)] = [])).push({ x, y, z });
        if (h > 0.8 && big > 0.8) solid(x, z, w * 0.9, d * 0.9, y + h);
        left--;
      }
    }
    const dummy = new THREE5.Object3D();
    models.forEach((m, i) => {
      const groups = Object.values(spots[i]);
      if (!groups.length) return;
      const geo = read(m);
      for (const list of groups) {
      const inst = new THREE5.InstancedMesh(geo, material, list.length);
      list.forEach((p, n) => {
        dummy.position.set(p.x, p.y, p.z);
        dummy.updateMatrix();
        inst.setMatrixAt(n, dummy.matrix);
      });
      inst.castShadow = m.s[1] > 3;
        decoMeshes.push(inst);
      inst.receiveShadow = true;
      inst.computeBoundingSphere();
      scene.add(inst);
      }
    });
  }
  var lamps = {};
  {
    const parts = {};
    for (const c of CITIES) if (c.lights) for (let i = c.i0; i <= c.i1; i++) for (let j = c.j0; j <= c.j1; j++) {
      if (!litAt(c, i, j)) continue;
      const x = c.ox + i * BLOCK, z = j * BLOCK;
      const arms = [[1, 0, i < c.i1], [-1, 0, i > c.i0 || j === 0], [0, 1, j < c.j1], [0, -1, j > c.j0]].filter((a) => a[2]);
      if (arms.length < 3) continue;
      for (const [dx, dz] of arms) {
        const px = x + dx * STOP + dz * 9.8, pz = z + dz * STOP - dx * 9.8, axis = dx ? "ew" : "ns";
        const put = (g, mx, my, mz, k) => {
          g.translate(mx, my, mz);
          (parts[k] ??= []).push(g.toNonIndexed());
        };
        put(new THREE5.BoxGeometry(0.16, 3.6, 0.16), px, 1.8, pz, "pole");
        put(new THREE5.BoxGeometry(0.42, 1.2, 0.42), px, 4.1, pz, "pole");
        ["r", "y", "g"].forEach((col, n) => put(new THREE5.BoxGeometry(0.26, 0.26, 0.26), px + dx * 0.13, 4.48 - n * 0.37, pz + dz * 0.13, axis + col));
        solid(px, pz, 0.2, 0.2, 4.7);
      }
    }
    for (const [k, list] of Object.entries(parts)) {
      const m = new THREE5.MeshBasicMaterial({ color: k === "pole" ? 3356735 : 2236962 });
      scene.add(new THREE5.Mesh((0, import_BufferGeometryUtils2.mergeGeometries)(list), m));
      if (k !== "pole") lamps[k] = m;
    }
  }
  function showLights() {
    const L = lights();
    for (const [k, m] of Object.entries(lamps)) m.color.setHex(L[k.slice(0, 2)] === k[2] ? { r: 16726832, y: 16763904, g: 3530858 }[k[2]] : 2763306);
  }
  function part(w, h, d, c, x, y, z, parent) {
    const m = new THREE5.Mesh(new THREE5.BoxGeometry(w, h, d), mat(c));
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function person(shirt, pants, hair = 2236962) {
    const g = new THREE5.Group();
    part(0.7, 0.8, 0.4, shirt, 0, 1.25, 0, g);
    part(0.45, 0.45, 0.45, 14724230, 0, 1.9, 0, g);
    part(0.5, 0.18, 0.5, hair, 0, 2.18, 0, g);
    const limb = (x, y, c, len, w) => {
      const p = new THREE5.Group();
      p.position.set(x, y, 0);
      part(w, len, w, c, 0, -len / 2, 0, p);
      g.add(p);
      return p;
    };
    g.limbs = [limb(-0.18, 0.86, pants, 0.86, 0.28), limb(0.18, 0.86, pants, 0.86, 0.28), limb(-0.47, 1.6, shirt, 0.75, 0.2), limb(0.47, 1.6, shirt, 0.75, 0.2)];
    g.scale.setScalar(0.76);
    scene.add(g);
    return g;
  }
  function animate(g, t, amp) {
    if (g.rig) return animateNPC(g, t, amp);
    const s = Math.sin(t) * amp, [a, b, c, d] = g.limbs;
    a.rotation.x = s;
    b.rotation.x = -s;
    c.rotation.x = -s * 0.8;
    d.rotation.x = s * 0.8;
    if (g.knees) {
      const k = Math.cos(t) * amp;
      g.knees[0].rotation.x = Math.max(0, -k) * 1.3 + Math.max(0, s) * 0.2;
      g.knees[1].rotation.x = Math.max(0, k) * 1.3 + Math.max(0, -s) * 0.2;
      g.elbows.forEach((e) => e.rotation.x = -0.12 - amp * 0.55);
    }
  }
  var carApi = { THREE: THREE5, part, mat, toCreasedNormals: import_BufferGeometryUtils2.toCreasedNormals };
  var tyreGeo = new THREE5.CylinderGeometry(0.48, 0.48, 0.36, 18).rotateZ(Math.PI / 2);
  var hubGeo = new THREE5.CylinderGeometry(0.22, 0.22, 0.4, 10).rotateZ(Math.PI / 2);
  var SPECS = {
    peykan: { seats: 4, name: "پیکان", max: 16, boost: 20, acc: 9, cruise: 6.5 },
    pickup: { seats: 3, name: "وانت", max: 17, boost: 22, acc: 10, cruise: 7 },
    samand: { seats: 4, name: "سمند", max: 22, boost: 28, acc: 13, cruise: 8 },
    p206: { seats: 4, name: "۲۰۶", max: 24, boost: 31, acc: 15, cruise: 8.5 },
    suv: { seats: 4, name: "شاسی‌بلند", max: 23, boost: 29, acc: 12, cruise: 8 },
    sport: { seats: 2, name: "اسپرت", max: 31, boost: 41, acc: 19, cruise: 10 },
    police: { seats: 4, name: "پلیس", max: 28, boost: 33, acc: 14, cruise: 9 },
    taxi: { seats: 4, name: "تاکسی", max: 23, boost: 30, acc: 14, cruise: 8 },
    r8: { seats: 2, name: "R8", max: 33, boost: 46, acc: 21, cruise: 10 },
    porsche: { seats: 2, name: "پورشه ۹۱۱", max: 35, boost: 48, acc: 22, cruise: 10 }
  };
  var KINDS = ["samand", "peykan", "p206", "pickup", "suv", "samand", "sport", "p206", "peykan"];
  var carCount = 0;
  function makeCar(color, x, z, yaw, kind = KINDS[carCount++ % KINDS.length]) {
    const car = window.CARS ? CARS.town(carApi, color, kind) : boxCar(color);
    car.g.rotation.order = "YXZ";
    car.g.position.set(x, 0, z);
    car.g.rotation.y = yaw;
    scene.add(car.g);
    return { ...car, yaw, v: 0, kind, color, fuel: 100, spec: SPECS[kind] };
  }
  function boxCar(color) {
    const g = new THREE5.Group(), wheels = [];
    part(2, 0.7, 4.2, color, 0, 0.8, 0, g);
    part(1.8, 0.7, 2, color, 0, 1.5, -0.3, g);
    part(1.84, 0.45, 1.7, 2306365, 0, 1.52, -0.3, g);
    for (const a of [-1, 1]) {
      for (const b of [-1.4, 1.4]) {
        const pivot = new THREE5.Group(), spin = new THREE5.Group();
        pivot.position.set(a * 1.08, 0.48, b);
        spin.add(new THREE5.Mesh(tyreGeo, mat(1513244)), new THREE5.Mesh(hubGeo, mat(13225170)));
        part(0.42, 0.1, 0.5, 9080212, 0, 0, 0, spin);
        pivot.add(spin);
        g.add(pivot);
        wheels.push({ pivot, spin, front: b > 0 });
      }
      part(0.4, 0.2, 0.05, 16774064, a * 0.65, 0.85, 2.12, g);
      part(0.4, 0.2, 0.05, 13842988, a * 0.65, 0.85, -2.12, g);
    }
    return { g, wheels };
  }
  var hero = new THREE5.Group();
  var tag = null;
  scene.add(hero);
  var P = { x: 16, z: 16, y: 0, vy: 0, yaw: Math.PI, phase: 0, car: null, ride: 0, hp: 100, safe: 0, dead: 0 };
  var parked = [null, makeCar(14725434, -CURB, -60, 0), makeCar(15658734, 144, CURB, Math.PI / 2), makeCar(9318235, -144, -96 - CURB, Math.PI / 2), makeCar(3050327, CURB, -216, Math.PI)];
  parked.push(makeCar(2060210, 464 - CURB, 48, 0), makeCar(14277081, -240, 192 + CURB, Math.PI / 2));
  var cabHomes = [-8, 0, 8].map((u) => ({ x: TAXI.x + u, z: TAXI.z - 3, yaw: Math.PI }));
  var officeCabs = cabHomes.map((h) => ({ car: makeCar(YELLOW, h.x, h.z, h.yaw, "taxi"), home: h, left: 0 }));
  parked.push(...officeCabs.map((o) => o.car));
  if (window.CARS) {
    const car = CARS.player(carApi);
    car.g.rotation.order = "YXZ";
    car.g.position.set(CURB, 0, 30);
    car.g.rotation.y = Math.PI;
    scene.add(car.g);
    parked[0] = { ...car, yaw: Math.PI, v: 0, kind: "r8", color: 0, fuel: 100, spec: SPECS.r8 };
  } else parked[0] = { ...makeCar(12597547, CURB, 30, Math.PI), kind: "r8", spec: SPECS.r8 };
  var traffic = [];
  var roads = createRoads(CITIES, BLOCK);
  {
    const COLORS2 = [10181046, 1482885, 13849600, 8359053, 2899536, 12597547, 14725434, 15528177, 2719929, 2600544];
    const used = /* @__PURE__ */ new Set();
    let k = 11;
    for (let i = 0; i < 48; i++) {
      let a, b;
      do {
        k = (k * 37 + 17) % 997;
        a = roads.nodes[k % roads.nodes.length];
        b = a.next[k % a.next.length];
      } while (used.has(a) || used.has(b) || Math.hypot(a.x, a.z) < 100);
      used.add(a);
      const c = makeCar(COLORS2[i % COLORS2.length], 0, 0, 0);
      startCruise(c, a, b, c.spec.cruise);
      traffic.push(c);
    }
  }
  function pose(g, t, amp) {
    animate(g, t, amp);
    if (!g.rig && !amp) g.limbs.forEach((l) => l.rotation.x = 0);
  }
  var AXIS = new THREE5.Vector3(1, 0, 0);
  function gesture(g, t, job) {
    const swing = job === "build" ? -0.9 + Math.sin(t * 1.6) * 0.7 : job === "sweep" ? -0.55 + Math.sin(t * 1.3) * 0.3 : job === "garden" ? -0.75 + Math.sin(t * 0.6) * 0.1 : -0.5 + Math.sin(t * 0.9) * 0.45;
    if (g.rig) g.rig.upperarm_r.quaternion.setFromAxisAngle(AXIS, swing).multiply(g.arms[1].upper);
    else g.limbs[3].rotation.x = swing;
  }
  var modelAt = 0;
  function spawnNPC(i) {
    if (npcCount && i % 2 === 0) return makeNPC(modelAt++ % npcCount);
    return person(pick([3903141, 10632050, 5601862, 16032345, 15658734, 3355460]), 3816004);
  }
  var life = createLife({
    THREE: THREE5,
    scene,
    BLOCK,
    cities: CITIES,
    roads,
    doors,
    spawnNPC,
    pose,
    gesture,
    nameTag,
    mat,
    cars: { list: traffic.concat(parked), make: (color, x, z, yaw) => {
      const c = makeCar(color, x, z, yaw);
      traffic.push(c);
      return c;
    } }
  });
  function makeOfficer() {
    if (window.OFFICER_PACK) {
      const officer = makeModel(window.OFFICER_PACK);
      officer.scale.setScalar(0.95);
      return officer;
    }
    const g = person(2055224, 1519647);
    part(0.54, 0.14, 0.56, 1519647, 0, 2.24, 0.04, g);
    return g;
  }
  var mob = createMob({
    doors,
    cities: CITIES,
    nameTag,
    scene,
    spawnNPC,
    pose,
    box: (w, h, d, c, x, y, z) => {
      const m = new THREE5.Mesh(new THREE5.BoxGeometry(w, h, d), mat(c));
      m.position.set(x, y, z);
      scene.add(m);
    }
  });
  var police = createPolice({
    scene,
    roads,
    makeOfficer,
    pose,
    nameTag,
    settle,
    collide,
    groundH,
    offRoad,
    kerbPoint,
    human: () => jobs.id !== "police" && !!service.who("police"),
    makeCar: (x, z) => makeCar(16053492, x, z, 0, "police"),
    say: (t) => say(t),
    onFine,
    onArrest,
    onEscape
  });
  var taxis = createTaxis({ scene, cities: CITIES, life, traffic, makeCar, spawnNPC, pose, nameTag });
  var sync = createSync({ life, taxis, roads, traffic, parked, models: Object.keys(SPECS), makeCar, settle, pose });
  for (const c of sync.cars.values()) if (c.nid) c.fuel = 35 + c.nid * 37 % 65;
  var dealer = npcCount ? makeNPC(0) : person(2899536, 2236979);
  scene.add(dealer);
  var teller = npcCount ? makeNPC(Math.min(1, npcCount - 1)) : person(2059098, 2236979);
  scene.add(teller);
  pose(teller, 0, 0);
  var inbox = (name) => "desertcity.inbox." + name.toLowerCase();
  var readBox = (name) => {
    try {
      return JSON.parse(localStorage.getItem(inbox(name))) || [];
    } catch {
      return [];
    }
  };
  async function sendMoney2(to, n) {
    if (enabled) return sendMoney(to, n);
    if (to.toLowerCase() === user.name.toLowerCase()) return "به خودت نمی‌توانی انتقال بدهی";
    try {
      if (!JSON.parse(localStorage.getItem("desertcity.accounts"))?.["u:" + to.toLowerCase()]) return "بازیکنی با این اسم روی این دستگاه نیست";
      localStorage.setItem(inbox(to), JSON.stringify([...readBox(to), [user.name, n]]));
      return null;
    } catch {
      return "انتقال انجام نشد";
    }
  }
  async function claimMoney2() {
    if (enabled) return claimMoney();
    const list = readBox(user.name);
    try {
      localStorage.removeItem(inbox(user.name));
    } catch {
    }
    return list;
  }
  var dealerBank = teller;
  BANKS.slice(1).forEach((b, n) => {
    const g = spawnNPC(4 + n), t = nameTag("کارمند بانک");
    g.position.set(b.x, 0, b.z - 3.2);
    t.position.set(b.x, 2.15, b.z - 3.2);
    scene.add(g, t);
  });
  var bank = createBank({
    scene,
    teller,
    nameTag,
    player: () => P,
    cash: () => M2.money,
    addCash: (n) => {
      M2.money += n;
    },
    jobs: () => M2.done,
    ready: () => progress.ready,
    say: (t) => say(t),
    save: () => keepProgress(),
    send: sendMoney2,
    claim: claimMoney2,
    gate: (text, go) => service.request("banker", text, 0, go)
  });
  var shop = createShop({
    blocked: (x, z) => collide(x, z, 1, 0),
    specs: SPECS,
    scene,
    parked,
    sync,
    makeCar,
    settle,
    solid,
    dealer,
    nameTag,
    player: () => P,
    money: () => M2.money + bank.balance,
    house: () => user?.house || 0,
    ready: () => progress.ready,
    pay: (n) => {
      const c = Math.min(n, M2.money);
      M2.money -= c;
      if (n > c) bank.charge(n - c);
    },
    say: (t) => say(t),
    save: () => keepProgress()
  });
  pose(dealer, 0, 0);
  var food = createFood({
    player: () => P,
    money: () => M2.money + bank.balance,
    ready: () => progress.ready,
    say: (t) => say(t),
    save: () => keepProgress(),
    starve: () => starve(),
    ask: (j, t, price, go) => service.request(j, t, price, go),
    pay: (n) => {
      const c = Math.min(n, M2.money);
      M2.money -= c;
      if (n > c) bank.charge(n - c);
    }
  });
  var home = createInteriors({
    openFridge: () => food.openFridge(),
    THREE: THREE5,
    scene,
    mat,
    doors: homes.map((h, n) => h && { x: h.x, z: h.z - HOME_PLOTS[n][3] * 7.85, f: HOME_PLOTS[n][3] }),
    player: () => P,
    me: () => user,
    net: () => net,
    say: (t) => say(t),
    stars: () => police.state.stars,
    move: (x, y, z, yaw) => {
      P.x = x;
      P.z = z;
      P.y = y ?? groundH(x, z);
      P.vy = 0;
      P.yaw = yaw;
      camYaw = yaw;
    }
  });
  var isHost = () => !net || !document.hidden && !players().some((o) => o.target[17] && o.target[6] < myId);
  var mine = (c) => c === P.car || inUse.has(c) || c.hold > performance.now() || pound.cars.some((p) => p.c === c);
  var hosting = true;
  var lastHit = { i: 0, dead: false, until: 0 };
  function hostDuties() {
    const locks = /* @__PURE__ */ new Set();
    for (const o of players()) {
      const [hit, dead, a, b] = o.target.slice(13, 17), p = hit && life.people[hit - 1];
      if (p && !(p.down > 0) && p.state !== "inside" && p.state !== "drive") {
        p.dead = !!dead;
        p.down = dead ? 20 : 5;
        p.g.rotation.x = -Math.PI / 2;
      }
      for (const id2 of [a, b]) if (id2) locks.add(id2 - 1);
    }
    [...locks].forEach((id2, k) => {
      const c = sync.cars.get(id2);
      if (!c || c.locked) return;
      claim(c);
      c.remoteLock = { x: c.g.position.x, z: c.g.position.z, yaw: c.yaw };
      if (id2 === 0) c.remoteLock = HOME_SPOT;
      c.locked = true;
      place2(c, ...IMPOUND[k % IMPOUND.length], 0);
    });
    for (const c of parked) if (c.remoteLock && !locks.has(c.nid)) {
      const b = c.remoteLock;
      c.remoteLock = null;
      c.locked = false;
      place2(c, b.x, b.z, b.yaw);
    }
  }
  function stepWorld(dt) {
    moveOthers(dt);
    const host = isHost();
    if (host && !hosting) sync.adopt(P);
    hosting = host;
    if (host) {
      if (net) hostDuties();
      updateTraffic(dt);
      life.update(dt, P, traffic);
      taxis.drive(dt);
      returnCabs(dt);
    } else sync.follow(dt, P, mine);
    taxis.update(dt, P);
  }
  var clock = 0;
  function updateTraffic(dt) {
    clock += dt;
    const others = [];
    for (const c of traffic.concat(parked)) others.push({ x: c.g.position.x, z: c.g.position.z, car: c, still: !c.drive });
    for (const c of police.cars()) others.push({ x: c.g.position.x, z: c.g.position.z, car: c, still: false });
    for (const o of police.officers()) others.push({ x: o.position.x, z: o.position.z, still: false });
    if (!P.car && !P.ride) others.push({ x: P.x, z: P.z, still: !P.moving });
    for (const p of life.outdoors()) others.push({ x: p.g.position.x, z: p.g.position.z, still: false });
    if (net) {
      for (const o of net.others.values()) if (!o.car) others.push({ x: o.g.position.x, z: o.g.position.z, still: false });
    }
    for (const c of traffic) {
      if (c.drive) {
        driveCar(c, others, dt, clock);
        settle(c);
      }
      c.g.visible = Math.hypot(c.g.position.x - P.x, c.g.position.z - P.z) < 170;
    }
  }
  var SPOTS = [[0, 192], [-192, -48], [192, 48], [96, -144], [-288, 240], [288, -240], [0, -240], [-96, 96], [192, 240], [-240, 288], [24, 30], [-48, 0], [-288, -144], [-480, 384], [-384, -96], [-192, 480], [1040, 384], [944, -192], [464, 144], [560, -96], [656, 96], [752, 240], [848, -240], [520, 0]];
  var route2 = (ax, az, bx, bz) => ax < riverX(az) === bx < riverX(bz) ? Math.hypot(bx - ax, bz - az) : Math.hypot(Math.min(ax, bx) - BRIDGE.x0, ax < bx ? az : bz) + (BRIDGE.x1 - BRIDGE.x0) + Math.hypot(Math.max(ax, bx) - BRIDGE.x1, ax < bx ? bz : az);
  var spend = (n) => {
    const c = Math.min(n, M2.money);
    M2.money -= c;
    if (n > c) bank.charge(Math.min(n - c, bank.balance));
  };
  var service;
  var atCounter = () => jobs.id === "police" || ["banker", "market", "chef"].includes(jobs.id) && jobs.near();
  var jobs = createJobs({
    split: () => gang.split(),
    player: () => P,
    say: (t) => say(t),
    save: () => keepProgress(),
    fine: spend,
    earn: (n) => {
      M2.money += n;
      M2.done++;
    },
    places: {
      godfather: [HIDEOUT],
      get post() {
        return jobSpots("post");
      },
      get banker() {
        return jobSpots("banker");
      },
      get fruit() {
        return jobSpots("fruit");
      },
      get farmer() {
        return jobSpots("farmer");
      },
      get chef() {
        return jobSpots("chef");
      },
      get market() {
        return jobSpots("market");
      },
      taxi: [TAXI]
    }
  });
  service = createService({
    extra: (m) => {
      if (m.k !== "tribute") return gang.receive(m) || manhunt.receive(m);
      if (jobs.id === "godfather") {
        jobs.tribute(135e3);
        say(`${m.from} سهمت را آورد`);
      }
      return true;
    },
    net: () => net,
    me: () => user,
    job: () => jobs.id,
    atWork: atCounter,
    say: (t) => say(t),
    earn: (n) => {
      M2.money += n;
      jobs.done(0);
      M2.done++;
    }
  });
  var manhunt = createManhunt({
    send: (m) => service.send(m),
    isCop: () => jobs.id === "police",
    me: () => user,
    player: () => P,
    say: (t) => say(t),
    stars: () => police.state.stars,
    arrest: () => {
      const { stars, fled } = police.state, car = P.car;
      police.end();
      onArrest({ stars, fled, car });
    },
    earn: () => {
      say("خلافکار را دستگیر کردی!");
      jobs.done();
    }
  });
  // gang.js
  var HOODS = ["باغ فردوس", "بازارچه", "سرچشمه", "نخلستان", "آب‌انبار", "دروازه‌کهنه", "گلشن", "بادگیر", "کاروانسرا"];
  var STREETS_V = ["حافظ", "سعدی", "فردوسی", "خیام", "نظامی", "مولوی", "عطار", "رودکی", "سنایی", "پروین", "بهار", "نیما", "سهراب", "دهخدا", "صائب", "وحشی"];
  var STREETS_H = ["کویر", "زاینده", "انقلاب", "آزادی", "بازار", "گلستان", "بوستان", "نارنج", "انار"];
  function placeName(x, z) {
    const n = CITIES.findIndex((c) => x > c.x0 - 20 && x < c.x1 + 20 && z > c.z0 - 20 && z < c.z1 + 20);
    if (x > -2210 && x < -990 && z > -1360 && z < -140) return "شهر چهارم";
    if (n < 0 && x < 340 && W4.dist(x, z) < 20) return "جاده‌ی کوهستانی";
    if (n < 0) return z < -1815 && x > 440 && x < 1070 ? `شهر سوم، محله‌ی ${z < -2016 ? "جنگل‌بان" : "مه‌آلود"}` : hwDist(x, z) < 30 ? "اتوبان جنگل" : "بیرون شهر";
    const c = CITIES[n], lx = x - c.ox, i = Math.round(lx / BLOCK), j = Math.round(z / BLOCK);
    const hood = HOODS[(Math.floor((lx / BLOCK - c.i0) / 3) + Math.floor((z / BLOCK - c.j0) / 3) * 3 + n * 4 + 9) % 9];
    const street = Math.abs(lx - i * BLOCK) < Math.abs(z - j * BLOCK) ? STREETS_V[(i - c.i0 + n * 9) % STREETS_V.length] : STREETS_H[(j - c.j0) % STREETS_H.length];
    return `محله‌ی ${hood}، خیابان ${street}`;
  }
  function createGang() {
    const seen = /* @__PURE__ */ new Map();
    let order = null, shown = "", beat = 0, hold = 0, started = false, hidden = 0;
    const HOLD = { hood: 20, station: 30 }, RAID_COST = 2e6;
    const turfCount = () => Math.floor(mob.shops.length / 4);
    const book = {};
    const merge = (from) => {
      for (const [i, e] of Object.entries(from || {})) if (e && typeof e === "object" && e.at > (book[i]?.at || 0)) book[i] = { by: e.by, at: e.at };
    };
    try {
      merge(JSON.parse(localStorage.getItem("desert-turf")));
    } catch {
    }
    const keepBook = () => {
      try {
        localStorage.setItem("desert-turf", JSON.stringify(book));
      } catch {
      }
    };
    const owner = (i) => book[i]?.by || null;
    const claim = (i) => {
      if (jobs.id !== "godfather" || record || !(i >= 0 && i < turfCount())) return;
      book[i] = { by: user?.name, at: Date.now() };
      jobs.load({ ...jobs.save(), turf: { ...book } });
      keepBook();
      say(`محله گرفته شد: ${placeName(mob.shops[i * 4].x, mob.shops[i * 4].z)}`);
      keepProgress();
    };
    const syncBook = () => {
      merge(jobs.save().turf);
      if (jobs.id !== "godfather" || record) {
        for (const i in book) if (book[i].by === user?.name) book[i] = { by: null, at: Date.now() };
      } else jobs.load({ ...jobs.save(), turf: { ...book } });
      keepBook();
    };
    let war = null, side = null, sec = 0, cool = 0, hurt = 0, fired = false, seenAt = 0;
    const sides = new Map(), wounds = {};
    document.body.insertAdjacentHTML("beforeend", '<div id="warBar" style="display:none;position:fixed;top:64px;left:50%;transform:translateX(-50%);z-index:30;background:#000b;color:#fff;padding:8px 12px;border-radius:10px;text-align:center;direction:rtl;width:min(92vw,420px)"><div id="warText"></div><button id="warA"></button> <button id="warD"></button> <button id="warFire">🔫 شلیک (G)</button> <button id="warMore">نیرو +۲ (۱ میلیون)</button></div>');
    const ui = (id) => document.getElementById(id);
    const soldiers = Array.from({ length: 16 }, (_, n) => {
      const g = spawnNPC(n * 5 + 2), tag = nameTag(n < 8 ? "سرباز مهاجم" : "سرباز مدافع");
      tag.position.set(0, 2.3, 0);
      g.add(tag);
      g.visible = false;
      scene.add(g);
      return g;
    });
    const zone = () => mob.shops[war.idx * 4];
    const mySide = () => !war || record ? null : jobs.id === "godfather" ? user?.name === war.a ? "a" : user?.name === war.d ? "d" : null : jobs.id === "mafia" ? side : null;
    const host = () => war && war.a === user?.name;
    const pay = () => {
      const data = jobs.save();
      if (data.pot < 1e6) {
        say("خزانه کافی نیست (۱ میلیون لازم است)");
        return false;
      }
      jobs.load({ ...data, pot: data.pot - 1e6 });
      return true;
    };
    const apply = (m) => {
      if (m.k === "warhold") war[m.side === "a" ? "sa" : "sd"] += 2;
      if (m.k === "warkill") war[m.side === "a" ? "na" : "nd"] = Math.max(0, war[m.side === "a" ? "na" : "nd"] - 1);
      if (m.k === "warbuy") war.nd = Math.min(8, war.nd + 2);
    };
    const tell = (m) => host() ? apply(m) : send(m);
    const declare = (i) => {
      if (war) return say("الان یک جنگ در جریان است");
      if (!pay()) return;
      war = { a: user?.name, d: owner(i), idx: i, left: 180, sa: 0, sd: 0, na: 4, nd: 4 };
      send({ k: "war", war });
      say(`جنگ با ${war.d} شروع شد! به محله برو`);
      close();
    };
    const finish = () => {
      const winner = war.sa > war.sd ? war.a : war.d;
      say(`جنگ تمام شد؛ برنده: ${winner}`);
      if (host() && winner === war.a) claim(war.idx);
      war = side = null;
      fired = false;
      sides.clear();
      ui("warBar").style.display = "none";
      for (const g of soldiers) g.visible = false;
    };
    const warReceive = (m) => {
      if (m.k === "war") {
        if (!m.war || host() || war && m.from !== war.a || m.war.a !== m.from || !(m.war.idx >= 0 && m.war.idx < turfCount())) return true;
        if (!war && m.war.left > 0) say(`جنگ! ${m.war.a} به محله‌ی ${m.war.d} حمله کرده`);
        const had = war;
        war = m.war;
        seenAt = Date.now();
        if (war.left <= 0) {
          if (had) finish();
          else war = null;
        }
        return true;
      }
      if (!["warhold", "warkill", "warbuy", "warhit"].includes(m.k)) return false;
      if (!war) return true;
      if (m.k === "warhold") sides.set(m.from, m.side);
      if (host()) apply(m);
      if (m.k === "warhit" && m.to === user?.name && mySide() && m.side !== mySide() && !(P.dead > 0 || P.cell > 0)) wound(25);
      return true;
    };
    const wound = (n) => {
      P.hp = Math.max(0, P.hp - n);
      saveHp();
      if (P.hp > 0) say(`تیر خوردی! جان: ${Math.ceil(P.hp).toLocaleString("fa")}`);
      else faint("در جنگ مافیا زخمی شدی");
    };
    const fire = () => {
      const me = mySide();
      if (!me || cool > 0 || P.car || P.dead > 0 || P.cell > 0) return;
      cool = 0.7;
      const range = (x, z) => Math.hypot(x - P.x, z - P.z);
      let best = null, bd = 22;
      for (const o of players()) {
        const d = range(o.target[0], o.target[2]);
        if (sides.has(o.name) && sides.get(o.name) !== me && d < bd) {
          bd = d;
          best = { name: o.name, x: o.target[0], z: o.target[2] };
        }
      }
      if (!best) soldiers.forEach((g, n) => {
        const d = range(g.position.x, g.position.z);
        if (g.visible && (n < 8 ? "a" : "d") !== me && d < bd) {
          bd = d;
          best = { n, x: g.position.x, z: g.position.z };
        }
      });
      if (!best) return say("دشمنی در تیررس نیست");
      const line = new THREE5.Line(new THREE5.BufferGeometry().setFromPoints([new THREE5.Vector3(P.x, P.y + 1.3, P.z), new THREE5.Vector3(best.x, 1.2, best.z)]), new THREE5.LineBasicMaterial({ color: 16769088 }));
      scene.add(line);
      setTimeout(() => {
        scene.remove(line);
        line.geometry.dispose();
      }, 90);
      if (!fired) police.crime("war", P);
      fired = true;
      if (best.name) send({ k: "warhit", to: best.name, side: me });
      else if ((wounds[best.n] = (wounds[best.n] || 0) + 1) >= 2) {
        wounds[best.n] = 0;
        tell({ k: "warkill", side: best.n < 8 ? "a" : "d" });
      }
    };
    const warTick = (dt) => {
      cool -= dt;
      if (!war) return;
      if (!host() && Date.now() - seenAt > 8e3) {
        war.sa = war.sd = 0;
        return finish();
      }
      const me = mySide(), q = zone(), inside = Math.hypot(P.x - q.x, P.z - q.z) < 30 && !P.car && !(P.dead > 0 || P.cell > 0);
      if ((sec += dt) >= 1) {
        sec -= 1;
        if (me && inside) tell({ k: "warhold", side: me });
        if (host()) {
          war.left--;
          war.sa += war.na * 0.2;
          war.sd += war.nd * 0.2;
          send({ k: "war", war });
          if (war.left <= 0) return finish();
        }
      }
      soldiers.forEach((g, n) => {
        const a = n < 8, k = n % 8, t = Date.now() / 900 + n;
        g.visible = k < (a ? war.na : war.nd);
        g.position.set(q.x + (a ? -11 : 11) + Math.sin(t) * 1.5, 0, q.z - 7 + k * 2.2);
        g.rotation.y = a ? Math.PI / 2 : -Math.PI / 2;
      });
      if (me && inside && (hurt += dt) > 2.5) {
        hurt = 0;
        if (me === "a" ? war.nd : war.na) wound(4);
        if (!war) return;
      }
      ui("warBar").style.display = "block";
      ui("warText").textContent = `⚔ ${war.a} (${Math.floor(war.sa)}) در برابر ${war.d} (${Math.floor(war.sd)}) — ${placeName(q.x, q.z)} — ${war.left} ثانیه`;
      const pick = jobs.id === "mafia" && !record;
      ui("warA").style.display = ui("warD").style.display = pick ? "inline-block" : "none";
      ui("warA").textContent = (side === "a" ? "✓ " : "") + `کنار ${war.a}`;
      ui("warD").textContent = (side === "d" ? "✓ " : "") + `کنار ${war.d}`;
      ui("warFire").style.display = me ? "inline-block" : "none";
      ui("warMore").style.display = me && jobs.id === "godfather" ? "inline-block" : "none";
    };
    ui("warA").onclick = () => side = "a";
    ui("warD").onclick = () => side = "d";
    ui("warFire").onclick = fire;
    ui("warMore").onclick = () => {
      if (!pay()) return;
      if (host()) war.na = Math.min(8, war.na + 2);
      else send({ k: "warbuy" });
    };
    addEventListener("keydown", (e) => e.code === "KeyG" && fire());
    const sendGoons = (i) => {
      const data = jobs.save();
      if (data.pot < RAID_COST) return say(`برای فرستادن نوچه‌ها ${toman(RAID_COST)} در خزانه لازم است`);
      jobs.load({ ...data, pot: data.pot - RAID_COST });
      if (war?.idx === i) return say("سر این محله جنگ است");
      say("نوچه‌ها رفتند؛ یک دقیقه‌ی دیگر محله مال توست");
      mob.raid(mob.shops[i * 4], 60);
      setTimeout(() => claim(i), 6e4);
      close();
      keepProgress();
    };
    document.body.insertAdjacentHTML("beforeend", '<div id="place" style="position:fixed;top:4px;left:50%;transform:translateX(-50%);z-index:9;background:#0008;padding:2px 10px;border-radius:8px;font-size:13px;pointer-events:none"></div><button id="gangBtn" style="display:none;position:fixed;top:130px;right:8px;z-index:11"></button><div id="gang" style="display:none;position:fixed;inset:0;z-index:14;background:#000c;align-items:center;justify-content:center"><div id="gangBox" style="width:min(400px,92vw);max-height:90%;overflow:auto;background:#1f2a26;border-radius:14px;padding:12px;text-align:center"></div></div>');
    const el = (i) => document.getElementById(i);
    const send = (m) => user && service.send(m);
    const online2 = (job) => [...seen].filter(([, v]) => v.job === job && Date.now() - v.at < 8e3).map(([name]) => name);
    const close = () => el("gang").style.display = "none";
    const menu = (title, list, canClose = true) => {
      const all = canClose ? [...list, ["بستن", close]] : list;
      el("gangBox").replaceChildren(Object.assign(document.createElement("p"), { textContent: title }), ...all.map(([t, f]) => Object.assign(document.createElement("button"), { textContent: t, onclick: f, style: "margin:4px" })));
      el("gang").style.display = "flex";
    };
    const pickJob = (forced) => menu(forced ? "سابقه‌دار شدی؛ دیگر نمی‌توانی مافیا یا گادفادر باشی. شغل تازه انتخاب کن:" : jobs.id === "godfather" ? "اگر شغلت را عوض کنی، خزانه و محله‌هایت از دست می‌روند. شغل تازه:" : "شغل تازه را انتخاب کن:", Object.entries(JOBS).filter(([k]) => !(record && ["mafia", "godfather"].includes(k)) && k !== jobs.id).map(([k, [name]]) => [name, () => {
      jobs.load({ left: 300 });
      jobs.id = k;
      order = null;
      M2.carrying = false;
      if (k === "police") policeCar(POLICE_ID + (user.house || 0));
      if (k === "mafia") nextTarget();
      close();
      say(`شغل تو: ${name}. ${JOBS[k][1]}`);
      keepProgress();
    }]), !forced);
    const paySalaries = (bossPart) => {
      const pot = jobs.save().pot, crew = online2("mafia");
      if (pot <= 0) return say("خزانه خالی است");
      const each = crew.length ? Math.floor(pot * (1 - bossPart) / crew.length) : 0;
      for (const to of crew) send({ k: "salary", to, n: each });
      const mine = pot - each * crew.length;
      jobs.load({ ...jobs.save(), pot: 0 });
      M2.money += mine;
      say(`سهم تو ${toman(mine)}، حقوق هر نفر ${toman(each)} (${crew.length.toLocaleString("fa")} نفر)`);
      close();
      keepProgress();
    };
    const give = (type, x, z, text, turfId) => {
      send({ k: "order", type, x, z, text, turfId });
      say(`دستور دادی: ${text}`);
      close();
    };
    const office = () => menu(`خزانه: ${toman(jobs.save().pot)} — مافیای آنلاین: ${online2("mafia").join("، ") || "هیچ‌کس"}`, [
      ["حقوق بده (۳۰٪ خودم)", () => paySalaries(0.3)],
      ["حقوق بده (۵۰٪ خودم)", () => paySalaries(0.5)],
      ["حمله به کلانتری", () => give("station", nearestOf(STATIONS, P).x, nearestOf(STATIONS, P).z, "حمله به کلانتری")],
      ["دستور گرفتن محله به افراد", () => menu("کدام محله؟", Array.from({ length: turfCount() }, (_, i) => {
        const q = mob.shops[i * 4];
        return [`${placeName(q.x, q.z)} — ${owner(i) || "آزاد"}`, () => give("hood", q.x, q.z, `گرفتن ${placeName(q.x, q.z)}`, i)];
      }))],
      ["اعلان جنگ به یک گادفادر (۱ میلیون)", () => menu("سر کدام محله؟", Array.from({ length: turfCount() }, (_, i) => i).filter((i) => owner(i) && owner(i) !== user?.name).map((i) => [`${placeName(mob.shops[i * 4].x, mob.shops[i * 4].z)} — ${owner(i)}`, () => declare(i)]))],
      ["فرستادن نوچه‌ها برای محله (۲ میلیون)", () => menu("کدام محله؟", Array.from({ length: turfCount() }, (_, i) => [`${placeName(mob.shops[i * 4].x, mob.shops[i * 4].z)} — ${owner(i) || "آزاد"}`, () => sendGoons(i)]))]
    ]);
    document.body.insertAdjacentHTML("beforeend", '<button id="swapBtn" style="display:none;position:fixed;top:30px;left:50%;transform:translateX(-50%);z-index:12;font-size:13px;padding:5px 12px">تغییر شغل</button>');
    el("swapBtn").onclick = () => {
      if (police.state.stars) return say("وقتی تحت تعقیبی نمی‌توانی شغل عوض کنی");
      if (P.cell > 0 || P.dead > 0) return;
      pickJob(false);
    };
    setInterval(() => {
      if (!user || !progress.ready) return;
      el("swapBtn").style.display = P.cell > 0 || P.dead > 0 || el("gang").style.display !== "none" ? "none" : "block";
      if (beat++ % 5 === 0) {
        syncBook();
        send({ k: "gang", job: jobs.id, book, heli: !!heli?.flying });
        mob.flags((i) => owner(i));
      }
      const inside = P.y > 200;
      el("place").textContent = inside ? "" : placeName(P.x, P.z);
      const forced = record && ["mafia", "godfather"].includes(jobs.id) && !(P.cell > 0) && !(P.dead > 0);
      const open = el("gang").style.display !== "none";
      if (forced && !open) return pickJob(true);
      shown = jobs.banned && !(P.cell > 0) ? "job" : jobs.id === "godfather" && !record ? "office" : "";
      el("gangBtn").style.display = shown && !open ? "block" : "none";
      el("gangBtn").textContent = shown === "job" ? "انتخاب شغل دوباره" : "دفتر گادفادر";
    }, 1e3);
    el("gangBtn").onclick = () => shown === "job" ? pickJob(false) : office();
    return {
      jobOf: (name) => seen.get(name)?.job,
      isFlying: (name) => !!seen.get(name)?.heli && Date.now() - seen.get(name).at < 8e3,
      shoot: (name) => send({ k: "helishot", to: name }),
      announce: () => send({ k: "gang", job: jobs.id, book, heli: !!heli?.flying }),
      count: (job) => online2(job).length + (jobs.id === job ? 1 : 0),
      // گادفادرها روی نقشه‌ی پلیس دیده نمی‌شوند
      visible: (name, at) => {
        const job = seen.get(name)?.job;
        return !(jobs.id === "police" && (job === "godfather" || job === "mafia" && at && Math.hypot(at[0] - HIDEOUT.x, at[2] - HIDEOUT.z) < 40));
      },
      // پول باج: اگر گادفادر آنلاین باشد به خزانه‌ی یکی از آنها می‌رود
      split() {
        const bosses = online2("godfather");
        if (!bosses.length) return false;
        send({ k: "loot", to: bosses[Math.floor(Math.random() * bosses.length)], n: 45e4 });
        return true;
      },
      crime: (kind) => kind,
      war: () => war,
      busy: () => !!order,
      // هر دقیقه: محله‌ی خودت ۸۰ هزار، محله‌ی آزاد ۸ هزار، محله‌ی رقیب هیچ
      income() {
        let n = mob.take(user?.name);
        for (let i = 0; i < turfCount(); i++) if (!owner(i)) n += 8e3;
        return n;
      },
      tick(dt) {
        warTick(dt);
        const crew = ["mafia", "godfather"].includes(jobs.id) && !record;
        if (crew && police.state.stars && !police.state.pinned && Math.hypot(P.x - HIDEOUT.x, P.z - HIDEOUT.z) < 14) {
          if ((hidden += dt) > 5) {
            police.end();
            hidden = 0;
            say("در مخفیگاه پنهان شدی؛ پلیس ردت را گم کرد");
          }
        } else hidden = 0;
        if (!order) return;
        if (jobs.id !== "mafia" || record || P.cell > 0 || P.dead > 0 || jobs.banned) {
          order = null;
          mob.raid(null);
          return say("دستور رئیس شکست خورد");
        }
        marker.position.set(order.x, groundH(order.x, order.z), order.z);
        const inside = Math.hypot(P.x - order.x, P.z - order.z) < (order.type === "station" ? 30 : 18);
        if (!inside) {
          hold = 0;
          return;
        }
        if (!started) {
          started = true;
          police.crime(order.type === "station" ? "raid" : "extort", P);
          mob.raid(order, 90);
          if (order.type === "station") send({ k: "alarm", x: order.x, z: order.z });
        }
        const left = Math.ceil(HOLD[order.type] - (hold += dt));
        if (left > 0) {
          if (Math.ceil(HOLD[order.type] - hold + dt) !== left && left % 5 === 0) say(`مقاومت کن: ${left.toLocaleString("fa")} ثانیه`);
          return;
        }
        if (order.type === "station") {
          M2.money += 1e6;
          send({ k: "loot", to: order.from, n: 3e6 });
          say("حمله موفق بود! صندوق کلانتری خالی شد");
        } else {
          send({ k: "took", to: order.from, turfId: order.turfId });
          say("محله گرفته شد");
        }
        order = null;
        mob.raid(null);
        nextTarget();
        keepProgress();
      },
      receive(m) {
        if (warReceive(m)) return true;
        if (m.k === "helishot") {
          if (m.to === user?.name && police.state.stars && seen.get(m.from)?.job === "police") heliHit();
          return true;
        }
        if (m.k === "gang") {
          seen.set(m.from, { job: m.job, heli: m.heli, at: Date.now() });
          merge(m.book);
          return true;
        }
        if (m.k === "alarm") {
          if (jobs.id === "police") {
            say("کلانتری مورد حمله است!");
            marker.position.set(m.x, groundH(m.x, m.z), m.z);
            mob.raid(m, 30);
          }
          return true;
        }
        if (m.k === "took") {
          if (m.to === user?.name) claim(m.turfId);
          return true;
        }
        if (!["loot", "salary", "order"].includes(m.k)) return false;
        if (m.k === "order") {
          if (jobs.id === "mafia" && !record && seen.get(m.from)?.job === "godfather") {
            order = m;
            hold = 0;
            started = false;
            marker.position.set(m.x, groundH(m.x, m.z), m.z);
            say(`دستور رئیس (${m.from}): ${m.text}`);
          }
        } else if (m.to === user?.name) {
          const n = Math.max(0, Number(m.n) || 0);
          if (m.k === "loot" && jobs.id === "godfather") {
            jobs.tribute(n);
            say(`${m.from} ${toman(n)} باج آورد`);
          }
          if (m.k === "salary" && jobs.id === "mafia") {
            M2.money += n;
            say(`حقوق از رئیس: ${toman(n)}`);
          }
          keepProgress();
        }
        return true;
      }
    };
  }
  var gang = createGang();
  // crowd.js: عابر و ترافیک دور بازیکن؛ شب کم و روز زیاد. محلی است و همگام‌سازی نمی‌شود
  function createCrowd() {
    const nodes = new Map(), edges = [];
    const node = (q) => {
      const k = Math.round(q.x) + "," + Math.round(q.z);
      if (!nodes.has(k)) nodes.set(k, { x: q.x, z: q.z, next: [] });
      return nodes.get(k);
    };
    const link = (p, q, walk, weight = 1) => {
      const a = node(p), b = node(q);
      if (a === b || a.next.some((e) => e.to === b)) return;
      for (const [from, to] of [[a, b], [b, a]]) {
        const e = { from, to, walk, len: Math.hypot(to.x - from.x, to.z - from.z), weight };
        from.next.push(e);
        edges.push(e);
      }
    };
    for (const a of roads.nodes) for (const b of a.next) link(a, b, 10.6);
    const C = CITY_C, at = (i, j) => ({ x: C.ox + i * BLOCK, z: j * BLOCK });
    for (let i = C.i0; i <= C.i1; i++) for (let j = C.j0; j <= C.j1; j++) {
      if (i < C.i1) link(at(i, j), at(i + 1, j), 10.6);
      if (j < C.j1) link(at(i, j), at(i, j + 1), 10.6);
    }
    for (let k = 1; k < HIGHWAY.length; k++) link(HIGHWAY[k - 1], HIGHWAY[k], 0, 2);
    const inCity4 = (q) => q.x > -2210 && q.x < -990 && q.z > -1360 && q.z < -140;
    for (const { a, b, half, main } of W4.segs) if (main || half === 6 || half === 9 && inCity4(a) && inCity4(b)) link(a, b, inCity4(a) ? half + 1 : 0);
    const KIND = ["samand", "peykan", "p206", "pickup", "suv", "taxi", "sport"];
    const PAINT = [2976991, 15921906, 2238513, 11680328, 4165471, 14719789, 8085159, 9214629];
    const cars = Array.from({ length: 28 }, (_, n) => ({ g: makeCar(PAINT[n % 8], 0, 0, 0, KIND[n % 7]).g, car: true, speed: 7 + n % 5 }));
    const people = Array.from({ length: 44 }, (_, n) => {
      const g = person([3903141, 10632050, 5601862, 16032345, 15658734, 3355460][n % 6], 3816004);
      scene.add(g);
      return { g, speed: 1.1 + n % 4 * 0.2, t: n };
    });
    const all = cars.concat(people);
    for (const m of all) m.g.visible = false;
    let near = [], walkable = [], scan = 0, slow = 0;
    const pick2 = (list) => {
      let r = Math.random() * list.reduce((v, e) => v + e.len * e.weight, 0);
      return list.find((e) => (r -= e.len * e.weight) <= 0);
    };
    const aim = (m) => {
      const e = m.edge, ux = (e.to.x - e.from.x) / e.len, uz = (e.to.z - e.from.z) / e.len, side = m.car ? 2.8 : e.walk, short = e.len > side * 2 + 2 ? side : 0;
      m.tx = e.to.x - ux * short - uz * side;
      m.tz = e.to.z - uz * short + ux * side;
    };
    const place3 = (m) => {
      m.g.position.set(m.x, groundH(m.x, m.z), m.z);
      m.g.rotation.y = m.yaw;
    };
    return {
      update(dt) {
        const day = Math.max(0, Math.min(1, Math.cos(((Date.now() / 24e4 + 0.1) % 1 - 0.15) * Math.PI * 2) * 1.5 + 0.5));
        slow += (Math.min(dt, 0.1) - slow) * 0.02;
        const amount = (0.35 + 0.65 * day) * (slow > 0.045 ? 0.65 : 1);
        if ((scan -= dt) <= 0) {
          scan = 1;
          near = edges.filter((e) => Math.hypot(e.from.x - P.x, e.from.z - P.z) < 210);
          walkable = near.filter((e) => e.walk);
        }
        const room = near.reduce((v, e) => v + e.len * e.weight, 0) / 2, walkRoom = walkable.reduce((v, e) => v + e.len, 0) / 2;
        const limit = [Math.min(cars.length * amount, room / 18), Math.min(people.length * amount, walkRoom / 12)];
        let born = 0;
        for (const [group, list] of [cars, people].entries()) list.forEach((m, n) => {
          const far = m.edge && Math.hypot(m.x - P.x, m.z - P.z) > 240;
          if (far || n >= limit[group]) {
            m.edge = null;
            m.g.visible = false;
          }
          if (n >= limit[group]) return;
          if (!m.edge) {
            const e = born < 3 && pick2(group ? walkable : near);
            if (!e) return;
            const d = Math.random() * e.len, x = e.from.x + (e.to.x - e.from.x) * d / e.len, z = e.from.z + (e.to.z - e.from.z) * d / e.len;
            if (Math.hypot(x - P.x, z - P.z) < 35 || list.some((o) => o.edge && Math.hypot(o.x - x, o.z - z) < 8)) return;
            born++;
            m.edge = e;
            m.stuck = 0;
            aim(m);
            const ux = (e.to.x - e.from.x) / e.len, uz = (e.to.z - e.from.z) / e.len, side = m.car ? 2.8 : e.walk;
            m.x = x - uz * side;
            m.z = z + ux * side;
            m.yaw = Math.atan2(m.tx - m.x, m.tz - m.z);
            place3(m);
            m.g.visible = true;
          }
          const fx = Math.sin(m.yaw), fz = Math.cos(m.yaw);
          const ahead = (x, z) => {
            const f = (x - m.x) * fx + (z - m.z) * fz;
            return f > 0 && f < 9 && Math.abs((x - m.x) * fz - (z - m.z) * fx) < 2.2;
          };
          let go = m.speed;
          if (m.car) {
            if (ahead(P.x, P.z) || traffic.some((c) => c.drive && ahead(c.g.position.x, c.g.position.z)) || cars.some((o) => o !== m && o.edge && Math.cos(o.yaw - m.yaw) > 0.5 && ahead(o.x, o.z))) go = 0;
            const along = (P.x - m.x) * fx + (P.z - m.z) * fz, lateral = Math.abs((P.x - m.x) * fz - (P.z - m.z) * fx);
            if (P.car && along > -1 && along < 4.4 && lateral < 1.9) {
              go = 0;
              P.car.v *= 0.5;
            }
          }
          m.stuck = go ? 0 : m.stuck + dt;
          if (m.stuck > 8 && Math.hypot(P.x - m.x, P.z - m.z) > 20) {
            m.edge = null;
            m.g.visible = false;
            return;
          }
          let step2 = go * dt;
          for (let hop = 0; hop < 4 && step2 > 0; hop++) {
            const dx = m.tx - m.x, dz = m.tz - m.z, left = Math.hypot(dx, dz), part = Math.min(step2, left);
            if (left > 0.01) {
              m.x += dx / left * part;
              m.z += dz / left * part;
              const turn = Math.atan2(dx, dz) - m.yaw;
              m.yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * Math.min(1, dt * 8);
            }
            step2 -= part;
            if (left - part < 0.05) {
              const e = m.edge, on = e.to.next.filter((q) => q.to !== e.from && (m.car || q.walk));
              m.edge = on.length ? on[Math.random() * on.length | 0] : e.to.next.find((q) => q.to === e.from);
              aim(m);
            }
          }
          place3(m);
          if (!m.car) pose(m.g, m.t += dt * 6, 0.6);
        });
      },
      count: () => [cars.filter((m) => m.g.visible).length, people.filter((m) => m.g.visible).length]
    };
  }
  var crowd = createCrowd();
  // branches.js: میز اصلی + میز دوم، و دو شعبه‌ی دو نفره در هر شهر (۶ جا برای هر شغل)
  var openSpots = {};
  var shopsOf = (kind) => FOOD_PLACES.filter((f) => f.kind === kind).map((f) => ({ x: f.x, z: f.z - 3.4 }));
  var mainSpots = (job) => job === "banker" ? BANKS.map((b) => ({ x: b.x, z: b.z - 3.2 })) : job === "market" ? shopsOf("market") : job === "chef" ? shopsOf("restaurant") : job === "fruit" ? [{ x: 83.5, z: 52 }, { x: 472.7, z: 52 }] : job === "post" ? [POST] : [FARM];
  var cityOf = (q) => q.x < -990 ? "۴" : q.z < -1500 ? "۳" : q.x > 376 ? "۲" : "۱";
  var jobSpots = (job) => {
    const all = [...mainSpots(job), ...openSpots[job] || []];
    if (job !== jobs.id || !all.length) return all;
    jobs.home ||= cityOf(nearestOf(all, P));
    const mine = all.filter((q) => cityOf(q) === jobs.home);
    return mine.length ? mine : all;
  };
  var bankSpots = () => [...BANKS, ...(openSpots.banker || []).map((q2) => ({ x: q2.x, z: q2.z + 3.2 }))];
  var openShops = () => [["market", "market"], ["chef", "restaurant"]].flatMap(([job, kind]) => (openSpots[job] || []).map((q2) => ({ kind, x: q2.x, z: q2.z + 3.4 })));
  {
    const make = (job, level, x, z, build) => {
      const g = new THREE5.Group(), boxes = [];
      build((w, h, d, c, px, y, pz, hard) => {
        const m = new THREE5.Mesh(new THREE5.BoxGeometry(w, h, d), mat(c));
        m.position.set(px, y, pz);
        g.add(m);
        if (hard) boxes.push({ x0: px - w / 2, x1: px + w / 2, z0: pz - d / 2, z1: pz + d / 2, h });
      }, g);
      return { job, level, g, boxes, spot: x === null ? null : { x, z }, on: false };
    };
    const sign = (g, text, x, y, z, k) => {
      const t = nameTag(text);
      t.material.depthTest = true;
      t.scale.multiplyScalar(k);
      t.position.set(x, y, z);
      g.add(t);
    };
    const desk = (job, level, x, w) => make(job, level, x, w, (part2, g) => {
      part2(3, 1.1, 0.9, 8014376, x, 0.55, w + 1.2, true);
      part2(0.9, 0.55, 0.08, 1842980, x + 0.6, 1.45, w + 1.2);
      part2(0.9, 0.12, 0.9, 2059098, x, 0.55, w - 1.1);
      part2(0.9, 1, 0.12, 2059098, x, 1.05, w - 1.5);
    });
    const SLOTS = { banker: [0, 0, "بانک"], market: [-16, 0, "سوپرمارکت"], chef: [16, 0, "رستوران"], fruit: [-16, 1, "میوه‌فروشی"], post: [0, 1, "پست"], farmer: [16, 1, "کشاورزی"] };
    const all = [];
    for (const [job, [dx, row, title]] of Object.entries(SLOTS)) {
      for (const q2 of mainSpots(job)) all.push(desk(job, 2, job === "banker" ? q2.x + 9 : job === "farmer" ? q2.x + 8 : job === "post" ? q2.x + 6 : job === "fruit" ? q2.x + 1.5 : q2.x + 4, job === "fruit" ? q2.z + 5 : q2.z));
      for (const f of FOOD_PLACES) {
        const level = f.kind === "market" ? 3 : 5, x = f.x + dx, w = f.z - 37 - row * 12;
        all.push(make(job, level, null, 0, (part2, g) => {
          part2(10, 3.4, 0.4, 15127210, x, 1.7, w - 2.2, true);
          for (const u of [-5, 5]) part2(0.4, 3.4, 4, 15127210, x + u, 1.7, w - 0.2, true);
          part2(10.6, 0.3, 4.6, 2059098, x, 3.55, w - 0.2);
          sign(g, `شعبه‌ی ${title}`, x, 4.8, w + 2, 3);
        }));
        all.push(desk(job, level, x - 2.3, w), desk(job, level + 1, x + 2.3, w));
      }
    }
    setInterval(() => {
      if (!user || !progress.ready) return;
      let changed = false;
      for (const d of all) {
        if (gang.count(d.job) >= d.level === d.on) continue;
        d.on = !d.on;
        changed = true;
        if (d.on) {
          scene.add(d.g);
          colliders.push(...d.boxes);
        } else {
          scene.remove(d.g);
          for (const b of d.boxes) colliders.splice(colliders.indexOf(b), 1);
        }
      }
      if (!changed) return;
      openSpots = {};
      for (const d of all) if (d.on && d.spot) (openSpots[d.job] ||= []).push(d.spot);
    }, 1e3);
  }
  var HIDEOUT = { x: -496, z: -80 };
  box2(8, 3.5, 6, 2829619, HIDEOUT.x, 1.75, HIDEOUT.z - 6);
  solid(HIDEOUT.x, HIDEOUT.z - 6, 8, 6, 3.5);
  box2(0.9, 0.55, 0.08, 1842980, BANK.x + 1, 1.55, BANK.z - 2.2);
  box2(0.12, 0.25, 0.12, 1842980, BANK.x + 1, 1.18, BANK.z - 2.2);
  var marker = new THREE5.Group();
  var beam = new THREE5.Mesh(new THREE5.CylinderGeometry(2.2, 2.2, 40, 16, 1, true), new THREE5.MeshBasicMaterial({ color: 16765503, transparent: true, opacity: 0.35, side: THREE5.DoubleSide, depthWrite: false }));
  beam.position.y = 20;
  marker.add(beam);
  scene.add(marker);
  var M2 = { money: 2e6, done: 0, carrying: false, time: 0, spot: -1 };
  function nextTarget() {
    if (jobs?.id === "mafia") {
      const s = mob.shops[Math.floor(Math.random() * mob.shops.length)];
      return marker.position.set(s.x, groundH(s.x, s.z), s.z);
    }
    let i;
    do
      i = Math.floor(Math.random() * SPOTS.length);
    while (i === M2.spot || Math.hypot(SPOTS[i][0] - P.x, SPOTS[i][1] - P.z) < 60);
    M2.spot = i;
    marker.position.set(SPOTS[i][0], groundH(...SPOTS[i]), SPOTS[i][1]);
  }
  var msgTimer = 0;
  var say = (t) => {
    $("msg").textContent = t;
    $("msg").style.opacity = 1;
    msgTimer = 3;
  };
  nextTarget();
  var keys = {};
  var camYaw = Math.PI;
  var camPitch = 0.28;
  var camDist = 6.5;
  var started = false;
  var paused = true;
  var idle = 9;
  addEventListener("keydown", (e) => {
    if (e.target.tagName === "INPUT") return;
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) e.preventDefault();
    keys[e.code] = true;
    if (e.repeat || paused && e.code !== "KeyP") return;
    if (e.code === "KeyF") useCar();
    if (e.code === "KeyG" && !e.repeat) toggleJob();
    if (e.code === "KeyP") togglePause();
  });
  addEventListener("keyup", (e) => keys[e.code] = false);
  addEventListener("blur", () => {
    for (const k in keys) keys[k] = false;
  });
  var look = (dx, dy) => {
    camYaw -= dx * 5e-3;
    camPitch = Math.max(home.inside ? -0.7 : -0.05, Math.min(home.inside ? 0.9 : 1.2, camPitch + dy * 4e-3));
    idle = 0;
  };
  var cv = renderer.domElement;
  var pointers = /* @__PURE__ */ new Map();
  cv.addEventListener("pointerdown", (e) => {
    pointers.set(e.pointerId, [e.clientX, e.clientY]);
    cv.setPointerCapture(e.pointerId);
  });
  cv.addEventListener("pointermove", (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    look(e.clientX - p[0], e.clientY - p[1]);
    p[0] = e.clientX;
    p[1] = e.clientY;
  });
  for (const n of ["pointerup", "pointercancel"]) cv.addEventListener(n, (e) => pointers.delete(e.pointerId));
  cv.addEventListener("wheel", (e) => camDist = Math.max(5, Math.min(18, camDist + Math.sign(e.deltaY))), { passive: true });
  document.querySelectorAll("[data-k]").forEach((b) => {
    const set = (v) => (e) => {
      e.preventDefault();
      keys[b.dataset.k] = v;
    };
    b.addEventListener("pointerdown", set(true));
    for (const n of ["pointerup", "pointercancel", "pointerleave"]) b.addEventListener(n, set(false));
  });
  $("car").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    useCar();
  });
  $("job").addEventListener("pointerdown", (e) => {
    e.preventDefault();
    toggleJob();
  });
  var J = { x: 0, y: 0, id: null };
  var stick = $("stick");
  var knob = $("knob");
  function moveStick(e) {
    if (e.pointerId !== J.id) return;
    const r = stick.getBoundingClientRect(), R = r.width * 0.36;
    let dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
    const l = Math.hypot(dx, dy);
    if (l > R) {
      dx *= R / l;
      dy *= R / l;
    }
    J.x = dx / R;
    J.y = -dy / R;
    knob.style.transform = `translate(${dx}px,${dy}px)`;
  }
  stick.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    J.id = e.pointerId;
    stick.setPointerCapture(e.pointerId);
    moveStick(e);
  });
  stick.addEventListener("pointermove", moveStick);
  for (const n of ["pointerup", "pointercancel", "lostpointercapture"]) stick.addEventListener(n, (e) => {
    if (e.pointerId !== J.id) return;
    J.id = null;
    J.x = J.y = 0;
    knob.style.transform = "";
  });
  var I = { x: 0, y: 0 };
  function togglePause() {
    if (!started) return;
    paused = !paused;
    if (paused) sound(false);
    $("menu").style.display = paused ? "flex" : "none";
    $("start").textContent = "ادامه";
  }
  var user = null;
  var net = null;
  var busy = false;
  var myHome = null;
  var signs = /* @__PURE__ */ new Map();
  function addSign(name, house2) {
    if (Number.isInteger(house2) && homes.length) home.owner(name, house2);
    if (signs.has(name) || !homes.length || !Number.isInteger(house2)) return;
    const h = homes[house2 % homes.length], sign = nameTag("خانه‌ی " + name);
    sign.material.depthTest = true;
    sign.scale.multiplyScalar(3);
    sign.position.set(h.x, h.sign, h.z);
    scene.add(sign);
    signs.set(name, sign);
  }
  async function showHomes() {
    addSign(user.name, user.house || 0);
    for (const p of await homeList2()) addSign(p.name, p.house);
  }
  var screen = (id2) => {
    $("intro").style.display = id2 === "intro" ? "contents" : "none";
    for (const k of ["account", "jobs", "select"]) $(k).style.display = id2 === k ? "flex" : "none";
  };
  var showAccount = () => {
    $("who").textContent = user ? "وارد شده‌ای: " + user.name : "";
    $("logout").style.display = user ? "" : "none";
  };
  var inUse = /* @__PURE__ */ new Set();
  var MODELS2 = Object.keys(SPECS);
  var myId = Math.floor(Date.now() / 100) % 1e10 * 10 + Math.floor(Math.random() * 10);
  var players = () => net ? [...net.others.values()] : [];
  var driver = (id2) => players().find((o) => o.target[6] === id2 && o.car);
  var riders = (id2) => players().filter((o) => o.target[7] === id2);
  var seated = (id2) => 1 + riders(id2).length + (P.ride === id2 ? 1 : 0);
  function getOut(c, at2) {
    for (const side of [2.2, -2.2, 3.4, -3.4]) {
      const x = at2.x + Math.cos(c?.yaw || 0) * side, z = at2.z - Math.sin(c?.yaw || 0) * side, y = groundH(x, z);
      if (!collide(x, z, 0.45, y)) {
        P.x = x;
        P.z = z;
        P.y = y;
        break;
      }
    }
    P.vy = 0;
    P.ride = 0;
    hero.visible = true;
  }
  function ride(dt) {
    const o = driver(P.ride);
    if (!o) {
      getOut(null, P);
      return say("راننده پیاده شد");
    }
    const lower = riders(P.ride).filter((r) => r.target[6] < myId).length;
    if (lower + 2 > o.car.spec.seats) {
      getOut(o.car, o.car.g.position);
      return say("ماشین پر شد");
    }
    const at2 = o.car.g.position;
    P.x = at2.x;
    P.y = at2.y;
    P.z = at2.z;
    P.yaw = o.car.yaw;
    hero.visible = false;
    P.moving = false;
    if (idle > 1.2 && o.target[5] > 2) camYaw += Math.atan2(Math.sin(o.car.yaw - camYaw), Math.cos(o.car.yaw - camYaw)) * Math.min(1, dt * 2.5);
  }
  var world = {
    state() {
      const c = P.car;
      const me = c ? [c.g.position.x, c.g.position.y, c.g.position.z, c.yaw, c.nid, Math.abs(c.v)] : [P.x, P.y, P.z, P.yaw, -1, P.moving ? 1 : 0];
      const hit = performance.now() < lastHit.until;
      me.push(
        myId,
        P.ride || 0,
        c ? MODELS2.indexOf(c.kind) : 0,
        c ? c.fuel : 0,
        ...taxis.passenger(),
        hit ? lastHit.i + 1 : 0,
        hit && lastHit.dead ? 1 : 0,
        ...[0, 1].map((k) => pound.cars[k] ? pound.cars[k].c.nid + 1 : 0),
        document.hidden ? 0 : 1
      );
      return me.concat(police.encode()).map((v, n) => n === 6 || n === 7 ? v : Math.round(v * 100) / 100);
    },
    snapshot: () => net?.others.size && isHost() ? sync.snapshot() : null,
    world: (w) => {
      if (!isHost()) sync.receive(w);
    },
    add(name, id2, s) {
      const ch = CHARACTERS.find((c) => c.id === id2);
      if (!ch) return null;
      const o = { name, ch, g: ch.make(), tag: nameTag(name), car: null, phase: 0, target: s };
      o.g.scale.setScalar(0.95);
      o.g.position.set(s[0], s[1], s[2]);
      scene.add(o.g, o.tag);
      o.fare = null;
      return o;
    },
    remove(o) {
      police.hide(o);
      scene.remove(o.g, o.tag);
      if (o.fare) scene.remove(o.fare);
      inUse.delete(o.car);
    },
    message: say,
    door: (m) => m.t === "svc" ? service.receive(m) : home.receive(m)
  };
  function moveOthers(dt) {
    inUse.clear();
    if (!net) return;
    const k = Math.min(1, dt * 12), now = performance.now();
    for (const o of net.others.values()) {
      const [x, y, z, yaw, id2, moving, , seat, , fuel, rx, rz, rshow] = o.target, law = o.target.slice(18);
      o.car = id2 < 0 ? null : sync.cars.get(id2) || (id2 === PORSCHE_ID ? porscheCar() : id2 >= POLICE_ID ? policeCar(id2) : shop.remote(id2, MODELS2[o.target[8]]));
      if (o.car && o.car !== P.car) {
        claim(o.car);
        o.car.fuel = fuel;
        o.car.hold = performance.now() + 1200;
        o.car.g.visible = true;
      }
      if (rshow) {
        if (!o.fare) {
          o.fare = spawnNPC(0);
          scene.add(o.fare);
          o.fare.position.set(rx, 0, rz);
        }
        const dx = rx - o.fare.position.x, dz = rz - o.fare.position.z, far = Math.hypot(dx, dz);
        o.fare.visible = true;
        o.fare.position.x += dx * (far > 8 ? 1 : k);
        o.fare.position.z += dz * (far > 8 ? 1 : k);
        if (far > 0.2 && far < 8) o.fare.rotation.y = Math.atan2(dx, dz);
        o.phase += dt * 6;
        pose(o.fare, o.phase, far > 0.2 ? 0.6 : 0);
      } else if (o.fare) o.fare.visible = false;
      const cop = isUniform(gang.jobOf(o.name));
      if (cop !== !!o.g.userData.cop) o.g = dress(o.g, o.ch, cop);
      const body = o.car ? o.car.g : o.g;
      o.g.visible = !o.car && !seat;
      if (o.car && o.car !== P.car) {
        inUse.add(o.car);
        o.car.yaw = yaw;
      }
      if (o.car !== P.car || !o.car) {
        body.position.x += (x - body.position.x) * k;
        body.position.y += (y - body.position.y) * k;
        body.position.z += (z - body.position.z) * k;
        body.rotation.y += Math.atan2(Math.sin(yaw - body.rotation.y), Math.cos(yaw - body.rotation.y)) * k;
      } else if (Math.hypot(x - body.position.x, z - body.position.z) > 30) body.position.set(x, y, z);
      if (o.car) o.g.position.copy(body.position);
      else if (!seat) {
        o.phase += dt * 9;
        animate(o.g, o.phase, moving ? 0.8 : 0);
      }
      o.tag.position.set(body.position.x, body.position.y + (o.car ? 2.3 : 2.15), body.position.z);
      police.show(o, law, k, dt, o.tag.position);
    }
    for (const o of net.others.values()) {
      const seat = o.target[7];
      if (!seat) continue;
      const car = seat === myId ? P.car : driver(seat)?.car;
      if (!car) continue;
      const n = 1 + riders(seat).filter((r) => r.target[6] < o.target[6]).length + (P.ride === seat && myId < o.target[6] ? 1 : 0);
      const at2 = car.g.position;
      o.g.position.copy(at2);
      o.tag.position.set(at2.x, at2.y + 2.3 + n * 0.36, at2.z);
    }
  }
  // لباس پلیس: تا وقتی شغل بازیکن پلیس است با این مدل دیده می‌شود
  var myCharacter = null;
  var makeLook = (character, cop) => cop ? makeModel(window.COP_PACK) : character.make();
  var isUniform = (job) => job === "police" && !!window.COP_PACK;
  function dress(old, character, cop) {
    const g = makeLook(character, cop);
    g.position.copy(old.position);
    g.rotation.copy(old.rotation);
    g.scale.copy(old.scale);
    g.visible = old.visible;
    g.userData.cop = cop;
    scene.remove(old);
    scene.add(g);
    return g;
  }
  function play(character) {
    myCharacter = character;
    scene.remove(hero);
    hero = makeLook(character, isUniform(jobs.id));
    hero.userData.cop = isUniform(jobs.id);
    hero.scale.setScalar(0.95);
    scene.add(hero);
    tag = nameTag(user.name);
    scene.add(tag);
    myHome = homes.length ? homes[(user.house || 0) % homes.length] : null;
    showHomes();
    if (online) setInterval(showHomes, 3e4);
    if (online) {
      P.x += Math.random() * 6 - 3;
      P.z += Math.random() * 6 - 3;
      net = enabled ? connect(world, user) : connect2(getToken(), world);
    }
    document.body.classList.add("playing");
    screen("intro");
    started = true;
    paused = true;
    togglePause();
    say(`شغل تو: ${JOBS[jobs.id][0]}. ${JOBS[jobs.id][1]}`);
    if (jobs.id === "police") policeCar(POLICE_ID + (user.house || 0));
    if (ownsPorsche()) porscheCar();
    restore();
  }
  var AUDI_OWNER = "reza";
  var ownsAudi = () => user?.name?.trim().toLowerCase() === AUDI_OWNER;
  var POLICE_ID = 2e5;
  // پورشه‌ی اختصاصی و رایگان؛ فقط صاحبش سوار می‌شود
  var PORSCHE_OWNER = "abolllllllllish";
  var PORSCHE_ID = 3e5;
  var ownsPorsche = () => user?.name?.trim().toLowerCase() === PORSCHE_OWNER;
  function porscheCar() {
    let c = sync.cars.get(PORSCHE_ID);
    if (!c) {
      c = makeCar(15921906, CURB, 38, Math.PI, "porsche");
      sync.register(c, PORSCHE_ID);
      parked.push(c);
      settle(c);
    }
    return c;
  }
  function policeCar(id2) {
    let c = sync.cars.get(id2);
    if (!c) {
      c = makeCar(16053492, (STATION.i + 0.5) * BLOCK + ((id2 - POLICE_ID) % 8 - 4) * 7, STATION.j * BLOCK + CURB, Math.PI / 2, "police");
      sync.register(c, id2);
      parked.push(c);
      settle(c);
    }
    return c;
  }
  var CELL_AT = { x: (STATION.i + 0.5) * BLOCK + 19, z: STATION.j * BLOCK + 32 };
  var PER_STAR = 30;
  function toCell() {
    P.car = null;
    P.ride = 0;
    hero.visible = true;
    P.x = jail.cell.x;
    P.z = jail.cell.z;
    P.y = groundH(P.x, P.z);
    P.vy = 0;
  }
  function updateCell(dt) {
    if (!(P.cell > 0) || P.dead > 0) return;
    if (Math.hypot(P.x - jail.cell.x, P.z - jail.cell.z) > 4.5) toCell();
    if ((P.cell -= dt) > 0) return;
    P.cell = 0;
    P.x = jail.x;
    P.z = jail.z;
    P.y = groundH(P.x, P.z);
    say("آزاد شدی");
  }
  var progress = { ready: false, last: "", busy: false };
  var record = false;
  var barred = () => record && ["mafia", "godfather"].includes(jobs.id);
  var snapshot = () => ({
    v: 2,
    record,
    jail: Math.ceil(P.cell || 0),
    jailAt: STATIONS.indexOf(jail),
    job: barred() ? null : jobs.id,
    work: jobs.save(),
    money: M2.money,
    done: M2.done,
    carrying: M2.carrying,
    time: Math.round(M2.time),
    spot: M2.spot,
    hp: Math.ceil(P.hp),
    fuel: Math.round(parked[0].fuel ?? 100),
    pound: Math.ceil(pound.left),
    bank: bank.save(),
    ...food.save(),
    cars: shop.save((c) => pound.cars.find((p) => p.c === c)?.back)
  });
  var num = (v, min, max, other) => Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : other;
  async function restore() {
    const r = await loadState2(user.name);
    if (r.error) return say("پیشرفتت خوانده نشد و ذخیره نمی‌شود (state.sql را اجرا کن)");
    let s = r.data;
    if (!s) {
      let hp = 0, left2 = 0;
      try {
        hp = Number(localStorage.getItem(hpKey()));
        left2 = Number(localStorage.getItem(poundKey()));
      } catch {
      }
      s = { v: 2, money: 2e6, hp: hp || 100, pound: left2 || 0 };
    }
    if (s.v !== 2) {
      s.money = (s.money || 0) * COIN;
      if (s.bank) {
        for (const k of ["bal", "sav", "debt"]) if (Number.isFinite(s.bank[k])) s.bank[k] *= COIN;
        if (Array.isArray(s.bank.log)) s.bank.log = s.bank.log.map((e) => [e[0], e[1] * COIN]);
      }
    }
    M2.money = num(s.money, 0, 1e13, 0);
    M2.done = num(s.done, 0, 1e9, 0);
    P.hp = num(s.hp, 0, 100, 100) || 100;
    if (SPOTS[s.spot]) {
      M2.spot = s.spot;
      marker.position.set(SPOTS[M2.spot][0], groundH(...SPOTS[M2.spot]), SPOTS[M2.spot][1]);
      M2.carrying = !!s.carrying && s.job === "post";
      M2.time = num(s.time, 0, 3600, 0);
    }
    jobs.load(s.work);
    record = !!s.record;
    P.cell = num(s.jail, 0, 600, 0);
    jail = STATIONS[s.jailAt] || STATIONS[0];
    if (jobs.id === "mafia") nextTarget();
    food.load(s);
    bank.load(s.bank);
    shop.load(s.cars);
    const left = num(s.pound, 0, 3600, 0);
    if (left > 0) {
      if (ownsAudi()) lock(parked[0], HOME_SPOT);
      pound.left = left;
    }
    const fuel = () => {
      if (!net?.others.size) parked[0].fuel = num(s.fuel, 0, 100, 100);
      progress.ready = true;
    };
    online ? setTimeout(fuel, 5e3) : fuel();
  }
  async function keepProgress() {
    if (!progress.ready || progress.busy) return;
    const s = snapshot(), text = JSON.stringify(s);
    if (text === progress.last) return;
    progress.busy = true;
    if (await saveState2(user.name, s)) progress.last = text;
    progress.busy = false;
  }
  setInterval(keepProgress, 5e3);
  addEventListener("visibilitychange", () => {
    if (document.hidden) keepProgress();
  });
  var refreshCards;
  function chooseJob(data) {
    screen("jobs");
    let picked = null;
    const buttons = Object.entries(JOBS).filter(([key]) => !(data?.record && ["mafia", "godfather"].includes(key))).map(([key, [name, about]]) => Object.assign(document.createElement("button"), { textContent: name, onclick: () => {
      picked = key;
      $("jobAbout").textContent = `${name}: ${about}. هر ۵ دقیقه حداقل ۲ کار، وگرنه جریمه.`;
      $("jobGo").disabled = false;
    } }));
    $("jobList").replaceChildren(...buttons);
    $("jobGo").disabled = true;
    $("jobGo").onclick = async () => {
      $("jobGo").disabled = true;
      const ok = await saveState2(user.name, { ...data || { v: 2, money: 2e6, hp: 100 }, job: picked });
      if (!ok) {
        $("jobAbout").textContent = "ذخیره نشد؛ دوباره بزن";
        $("jobGo").disabled = false;
        return;
      }
      enter();
    };
  }
  async function enter() {
    const r = await loadState2(user.name);
    if (r.error) return void ($("err").textContent = "اطلاعات حساب خوانده نشد؛ دوباره امتحان کن");
    if (!JOBS[r.data?.job]) return chooseJob(r.data);
    jobs.id = r.data.job;
    const saved = CHARACTERS.find((c) => c.id === user.character);
    if (saved) return play(saved);
    refreshCards();
    screen("select");
  }
  var session2 = currentUser2().then((u) => {
    user ??= u;
    showAccount();
  });
  function landscape() {
    if (!matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.requestFullscreen?.().then(() => screen_.orientation.lock("landscape")).catch(() => {
    });
  }
  var screen_ = window.screen;
  $("start").onclick = async () => {
    try {
      audio ??= new AudioContext();
      audio.resume();
    } catch {
    }
    landscape();
    if (started) return togglePause();
    await session2;
    if (!started) user ? enter() : screen("account");
  };
  refreshCards = setupSelect(async (character) => {
    if (busy) return;
    busy = true;
    const r = await setCharacter2(user.name, character.id);
    busy = false;
    if (r.error) {
      say(r.error);
      return refreshCards();
    }
    user = r.user;
    play(CHARACTERS.find((c) => c.id === user.character));
  });
  async function submit(action) {
    if (busy) return;
    busy = true;
    const r = await action($("uname").value, $("upass").value);
    busy = false;
    $("err").textContent = r.error || "";
    if (r.user) {
      user = r.user;
      $("upass").value = "";
      showAccount();
      enter();
    }
  }
  $("register").onclick = () => submit(register2);
  $("login").onclick = () => submit(login2);
  $("upass").onkeydown = (e) => {
    if (e.key === "Enter") submit(login2);
  };
  $("logout").onclick = async () => {
    await keepProgress();
    net?.close();
    await logout2();
    location.reload();
  };
  showAccount();
  $("pause").onclick = togglePause;
  $("low").onclick = () => {
    quality = quality === 1 ? 0.65 : 1;
    applyQuality();
    sun.castShadow = quality === 1;
    $("low").textContent = quality === 1 ? "گرافیک: عادی" : "گرافیک: سبک";
  };
  function collide(x, z, r, y) {
    for (const c of colliders) {
      if (y >= c.h) continue;
      const nx = Math.max(c.x0, Math.min(x, c.x1)), nz = Math.max(c.z0, Math.min(z, c.z1));
      if ((x - nx) ** 2 + (z - nz) ** 2 < r * r) return true;
    }
    const dry = x > CITY_C.x0 - 16 && z > CITY_C.z0 - 16 && z < CITY_C.z1 + 16;
    if (!dry && Math.abs(x - riverX(z)) < RIVER_HALF && !onBridge(x, z) && !W4.bridge(x, z)) return true;
    return Math.abs(x) > LIMIT || Math.abs(z) > LIMIT;
  }
  // دو ماشین (نصف عرض ۰٫۹۵، نصف طول ۲٫۱) روی هم افتاده‌اند؟
  function carsOverlap(ax, az, ayaw, bx, bz, byaw) {
    const W = 0.82, L = 2, dx = bx - ax, dz = bz - az;
    const axes = [ayaw, byaw].map((y) => [[Math.sin(y), Math.cos(y)], [Math.cos(y), -Math.sin(y)]]);
    return axes.flat().every(([ux, uz]) => {
      const reach = axes.reduce((sum, [f, r]) => sum + L * Math.abs(f[0] * ux + f[1] * uz) + W * Math.abs(r[0] * ux + r[1] * uz), 0);
      return Math.abs(dx * ux + dz * uz) < reach;
    });
  }
  function carBlocked(car, x, z, yaw) {
    const fx = Math.sin(yaw) * 1.1, fz = Math.cos(yaw) * 1.1;
    for (const s of [1, -1]) {
      const px = x + fx * s, pz = z + fz * s;
      if (collide(px, pz, 1.05, groundH(px, pz) + 0.3)) return true;
      const off = offRoad(px, pz);
      if (off > 0 && off > offRoad(car.g.position.x + fx * s, car.g.position.z + fz * s) + 1e-6) return true;
    }
    const at = car.g.position;
    for (const o of parked.concat(traffic, police.cars())) {
      if (o === car) continue;
      const q = o.g.position;
      if (!carsOverlap(x, z, yaw, q.x, q.z, o.g.rotation.y)) continue;
      // اگر از قبل توی هم هستند، فقط نزدیک‌تر شدن ممنوع است تا بشود بیرون آمد
      if (!carsOverlap(at.x, at.z, car.yaw, q.x, q.z, o.g.rotation.y) || Math.hypot(q.x - x, q.z - z) < Math.hypot(q.x - at.x, q.z - at.z)) return true;
    }
    return false;
  }
  function settle(c) {
    const { x, z } = c.g.position, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
    const f = groundH(x + fx * 1.4, z + fz * 1.4), b = groundH(x - fx * 1.4, z - fz * 1.4);
    const r = groundH(x + fz, z - fx), l = groundH(x - fz, z + fx);
    c.g.position.y = Math.max(groundH(x, z), (f + b) / 2);
    c.g.rotation.set(Math.atan2(b - f, 2.8), c.yaw, Math.atan2(r - l, 2));
  }
  var hpKey = () => "desertcity.hp." + (user?.name || "");
  var saveHp = () => {
    try {
      localStorage.setItem(hpKey(), Math.ceil(P.hp));
    } catch {
    }
  };
  function damage(n) {
    P.hp = Math.max(0, P.hp - n);
    P.safe = 1.5;
    saveHp();
    if (P.hp > 0) return say(`ماشین بهت زد! ${n.toLocaleString("fa")}- جان`);
    faint("آسیب شدیدی دیدی");
  }
  function faint(why) {
    if (police.state.stars) police.end();
    if (P.car) {
      P.car.v = 0;
      P.car = null;
    }
    P.ride = 0;
    P.dead = 3.5;
    hero.rotation.x = -Math.PI / 2;
    hero.visible = true;
    $("dead").className = "";
    $("dead").innerHTML = why + "<br>در حال رساندنت به بیمارستان...";
    $("dead").style.display = "flex";
    if (M2.carrying) {
      M2.carrying = false;
      nextTarget();
    }
  }
  function starve() {
    if (P.dead > 0) return;
    P.hp = Math.max(0, P.hp - 1);
    saveHp();
    if (P.hp > 0) return say("گرسنه‌ای! ۱٪ از جانت کم شد");
    home.drop();
    faint("از گرسنگی بی‌حال شدی");
  }
  function revive() {
    P.dead = 0;
    P.hp = 100;
    P.safe = 3;
    saveHp();
    food.feed(30);
    const h = nearestOf([...HOSPITALS, ...W4.clinics], P);
    P.x = h.x;
    P.z = h.z;
    P.y = groundH(P.x, P.z);
    P.vy = 0;
    P.yaw = Math.PI;
    camYaw = Math.PI;
    hero.rotation.x = 0;
    $("dead").style.display = "none";
    say("در بیمارستان درمان شدی");
  }
  function updateHealth(dt) {
    P.safe -= dt;
    if (P.dead > 0) return;
    if (!P.car && P.hp < 100 && [...HOSPITALS, ...W4.clinics].some((h) => Math.hypot(P.x - h.x, P.z - h.z) < 6)) {
      P.hp = Math.min(100, P.hp + 25 * dt);
      saveHp();
    }
    if (P.car || P.ride || P.safe > 0) return;
    const moving = traffic.map((c) => [c, c.drive ? c.drive.v : hosting ? 0 : c.v]);
    if (net) {
      for (const o of net.others.values()) if (o.car) moving.push([o.car, o.target[5]]);
    }
    for (const [c, v] of moving) {
      if (v < 2 || Math.abs(c.g.position.y - P.y) > 1.6) continue;
      const dx = P.x - c.g.position.x, dz = P.z - c.g.position.z, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      const ahead = dx * fx + dz * fz, side = dx * fz - dz * fx;
      if (Math.abs(ahead) > 2.6 || Math.abs(side) > 1.3) continue;
      const push = side < 0 ? -1.6 : 1.6, x = P.x + fz * push, z = P.z - fx * push;
      if (!collide(x, z, 0.45, P.y)) {
        P.x = x;
        P.z = z;
      }
      return damage(Math.min(100, Math.round(v * 4)));
    }
  }
  var DAY_LEN = 240;
  var HOME_SPOT = { x: CURB, z: 30, yaw: Math.PI };
  var pound = { left: 0, cars: [], saved: 0 };
  var poundKey = () => "desertcity.pound." + (user?.name || "");
  var savePound = () => {
    try {
      localStorage.setItem(poundKey(), Math.ceil(pound.left));
    } catch {
    }
  };
  var fa5 = (n) => Math.round(n).toLocaleString("fa");
  function place2(c, x, z, yaw) {
    c.yaw = yaw;
    c.v = 0;
    c.g.position.set(x, 0, z);
    settle(c);
  }
  function lock(c, back2) {
    if (pound.cars.some((p) => p.c === c)) return;
    const [x, z] = IMPOUND[pound.cars.length % IMPOUND.length];
    c.locked = true;
    pound.cars.push({ c, back: back2 });
    place2(c, x, z, 0);
  }
  function impound(car) {
    if (P.car) {
      P.car = null;
      hero.visible = true;
      P.x = car ? car.g.position.x + 2.4 : P.x;
      P.y = groundH(P.x, P.z);
    }
    if (car && car !== parked[0]) lock(car, { x: car.g.position.x, z: car.g.position.z, yaw: car.yaw });
    if (ownsAudi()) lock(parked[0], HOME_SPOT);
    pound.left = DAY_LEN * 2;
    savePound();
  }
  function updatePound(dt) {
    if (pound.left <= 0) return;
    if ((pound.saved += dt) > 5) {
      pound.saved = 0;
      savePound();
    }
    if ((pound.left -= dt) > 0) return;
    for (const { c, back: back2 } of pound.cars) {
      c.locked = false;
      if (!inUse.has(c)) place2(c, back2.x, back2.z, back2.yaw);
    }
    pound.cars = [];
    pound.left = 0;
    savePound();
    say("توقیف تمام شد؛ ماشینت سر جایش است");
  }
  var payFine = (n) => {
    M2.money = Math.max(0, M2.money - n);
  };
  function onFine() {
    payFine(4e5);
    say(`پلیس جریمه‌ات کرد: ${toman(4e5)}. حالا می‌توانی بروی`);
  }
  var onEscape = () => say("از دست پلیس در رفتی");
  function onArrest({ stars, fled, car }) {
    const fine = stars * 3e6;
    payFine(fine);
    if (fled && car) impound(car);
    if (P.car) {
      P.car.v = 0;
      P.car = null;
    }
    P.ride = 0;
    if (M2.carrying) {
      M2.carrying = false;
      nextTarget();
    }
    jail = nearestOf(STATIONS, P);
    P.cell = stars * PER_STAR;
    record = true;
    P.dead = 4;
    P.jail = true;
    hero.visible = true;
    $("dead").className = "jail";
    $("dead").style.display = "flex";
    $("dead").innerHTML = `بازداشت شدی<br>جریمه: ${toman(fine)}` + (fled && car ? "<br>ماشینت ۲ روز توقیف شد" : "");
  }
  function release_() {
    P.dead = 0;
    P.jail = false;
    P.safe = 3;
    P.x = STATION.x;
    P.z = STATION.z;
    P.y = groundH(P.x, P.z);
    P.vy = 0;
    P.yaw = Math.PI;
    camYaw = Math.PI;
    $("dead").style.display = "none";
    toCell();
    say("تا تمام شدن زمان در بازداشتگاه می‌مانی");
    if (barred()) {
      say("از مافیا اخراج شدی؛ شغل تازه انتخاب کن");
      saveState2(user.name, snapshot()).then((ok) => ok && setTimeout(() => location.reload(), 2500));
    } else keepProgress();
  }
  var audio = null;
  var siren = null;
  var sirenGain = null;
  function sound(on) {
    if (!audio) return;
    if (!siren) {
      siren = audio.createOscillator();
      siren.type = "triangle";
      sirenGain = audio.createGain();
      sirenGain.gain.value = 0;
      siren.connect(sirenGain).connect(audio.destination);
      siren.start();
    }
    siren.frequency.value = Math.floor(performance.now() / 500) % 2 ? 660 : 880;
    sirenGain.gain.value = on ? 0.04 : 0;
  }
  var GREEN_BEAM = 3530858;
  function markJob() {
    const s = taxis.job.spot;
    marker.position.set(s.x, groundH(s.x, s.z), s.z);
  }
  function endShift(why) {
    if (!taxis.job.on) return;
    const { count, earned } = taxis.job;
    taxis.stop();
    beam.material.color.set(16765503);
    nextTarget();
    say(`${why || "مأموریت تمام شد"} — ${fa5(count)} مسافر، ${toman(earned * WAGE)}`);
  }
  function toggleJob() {
    if (paused || P.dead > 0) return;
    if (taxis.job.on) return endShift();
    if (P.car?.kind !== "taxi") return;
    if (jobs.id !== "taxi") return say("شغل تو راننده تاکسی نیست");
    if (jobs.banned) return say("از کار تعلیق هستی");
    if (M2.carrying) return say("اول بسته را تحویل بده");
    if (police.state.stars) return say("تا پلیس دنبالت است مأموریت نمی‌دهند");
    if (!taxis.start(P)) return say("فعلاً مسافری نیست");
    beam.material.color.set(GREEN_BEAM);
    markJob();
    say("برو به ستون سبز، کنار خیابان بایست و مسافر را سوار کن");
  }
  function updateJob(dt) {
    if (!taxis.job.on) return;
    if (!P.car || P.car.kind !== "taxi") return endShift("از تاکسی پیاده شدی");
    const r = taxis.work(P, dt);
    if (r === "picked") {
      markJob();
      say("مسافر سوار شد. او را به ستون سبز برسان");
    } else if (r) {
      M2.money += r * WAGE;
      jobs.done(0);
      M2.done++;
      markJob();
      say(`رسیدیم! کرایه: ${toman(r * WAGE)}. مسافر بعدی منتظر است`);
    }
  }
  function returnCabs(dt) {
    for (const o of officeCabs) {
      const c = o.car, at2 = c.g.position;
      const near = (p) => [P, ...players().map((q2) => ({ x: q2.target[0], z: q2.target[2] }))].some((q2) => Math.hypot(p.x - q2.x, p.z - q2.z) < 90);
      const idle2 = c !== P.car && !c.locked && !inUse.has(c) && Math.hypot(at2.x - o.home.x, at2.z - o.home.z) > 4 && !near(at2);
      if (!idle2) {
        o.left = 0;
        continue;
      }
      if ((o.left += dt) > 60 && !near(o.home)) {
        place2(c, o.home.x, o.home.z, o.home.yaw);
        o.left = 0;
      }
    }
  }
  function claim(c) {
    if (!traffic.includes(c)) return;
    release(c);
    const p = c.owner;
    if (p) {
      if (p.state === "drive") {
        const b = life.beside(c);
        p.g.position.set(b.x, 0, b.z);
        p.state = "idle";
        p.timer = 2;
        p.way = [];
      }
      p.car = null;
      c.owner = null;
    }
    c.drive = null;
    traffic.splice(traffic.indexOf(c), 1);
    parked.push(c);
  }
  var TANK = 7e3;
  var tank = { paid: 0, told: 0 };
  function burn(c, dt) {
    const before = c.fuel;
    c.fuel = Math.max(0, c.fuel - (Math.abs(c.v) * 100 / TANK + 0.02) * dt);
    if (before > 15 && c.fuel <= 15) say("بنزین کم است؛ به پمپ بنزین برو");
    if (before > 0 && c.fuel <= 0) say("بنزین تمام شد!");
  }
  var FUEL_STEP = 7500;
  function refuel(dt) {
    const c = P.car;
    tank.told -= dt;
    if (!c || Math.abs(c.v) > 1 || c.fuel >= 99.9 || !pumps.some((p) => Math.hypot(p.x - c.g.position.x, p.z - c.g.position.z) < 9)) return;
    if (tank.paid <= 0) {
      if (M2.money < FUEL_STEP) {
        if (tank.told <= 0) {
          say("پول نقد نداری؛ بنزین نمی‌دهند");
          tank.told = 6;
        }
        return;
      }
      M2.money -= FUEL_STEP;
      tank.paid += 5;
    }
    const add2 = Math.min(100 - c.fuel, 25 * dt, tank.paid);
    c.fuel += add2;
    tank.paid -= add2;
    if (c.fuel >= 99.9) say("باک پر شد");
    else if (tank.told <= 0) {
      say("در حال بنزین زدن...");
      tank.told = 2;
    }
  }
  function wreck(c, n) {
    if (!n || c.kind === "police") return;
    const before = c.dmg || 0;
    c.dmg = Math.min(100, before + n);
    if (c.dmg >= 100 && before < 100) say("ماشینت از کار افتاد! پیاده شو");
  }
  var hitWait = 0;
  function updateDamage(dt) {
    const c = P.car;
    hitWait -= dt;
    if (!c) return;
    const at2 = c.g.position;
    if (hitWait <= 0 && players().some((o) => o.car?.kind === "police" && o.target[5] > 5 && Math.hypot(o.car.g.position.x - at2.x, o.car.g.position.z - at2.z) < 4.5)) {
      hitWait = 1;
      wreck(c, 12);
    }
    if (c.dmg > 0 && Math.abs(c.v) < 1 && M2.money >= 5e5 && pumps.some((p) => Math.hypot(p.x - at2.x, p.z - at2.z) < 9)) {
      c.dmg = 0;
      M2.money -= 5e5;
      say("ماشین تعمیر شد: ۵۰۰ هزار تومان");
    }
  }
  function useCar() {
    if (paused || shop.open || bank.open || food.open || jobs.open || P.dead > 0 || police.state.pinned) return;
    if (P.ride) {
      const o = driver(P.ride);
      if (o && o.target[5] > 4) return say("صبر کن راننده سرعت را کم کند");
      return getOut(o?.car, o ? o.car.g.position : P);
    }
    if (P.car) {
      const c = P.car;
      if (Math.abs(c.v) > 4) return say("اول سرعت را کم کن");
      for (const side of [2.2, -2.2]) {
        const x = c.g.position.x + Math.cos(c.yaw) * side, z = c.g.position.z - Math.sin(c.yaw) * side;
        const y = groundH(x, z);
        if (!collide(x, z, 0.45, y)) {
          P.y = y;
          P.vy = 0;
          P.x = x;
          P.z = z;
          P.car = null;
          c.v = 0;
          hero.visible = true;
          return;
        }
      }
      return say("اینجا جای پیاده شدن نیست");
    }
    let best = null, bd = 4.5;
    let host = null, hd = 4.5;
    for (const o of players()) if (o.car) {
      const d = Math.hypot(o.car.g.position.x - P.x, o.car.g.position.z - P.z);
      if (d < hd) {
        hd = d;
        host = o;
      }
    }
    if (host) {
      if (police.state.stars) return say("تا پلیس دنبالت است نمی‌توانی سوار ماشین کسی شوی");
      if (host.target[5] > 3) return say("صبر کن ماشین بایستد");
      if (host.car.nid === PORSCHE_ID && !ownsPorsche()) return say("این پورشه فقط جای صاحبش است");
      if (seated(host.target[6]) >= host.car.spec.seats) return say(`ماشین پر است (${host.car.spec.seats.toLocaleString("fa")} نفره)`);
      P.ride = host.target[6];
      hero.visible = false;
      P.vy = 0;
      return say("سوار شدی");
    }
    for (const c of parked.concat(traffic)) {
      const d = Math.hypot(c.g.position.x - P.x, c.g.position.z - P.z);
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    if (!best) return say("ماشینی نزدیکت نیست");
    if (inUse.has(best)) return say("این ماشین دست بازیکن دیگری است");
    if (best.locked) return say("این ماشین توقیف است");
    if (best === parked[0] && !ownsAudi()) return say("این آئودی مال رضا است");
    if (best.nid === PORSCHE_ID && !ownsPorsche()) return say("این پورشه مال abolllllllllish است");
    if (best.nid !== PORSCHE_ID && (best.nid >= POLICE_ID ? best.nid !== POLICE_ID + (user.house || 0) : shop.foreign(best))) return say("این ماشین مال بازیکن دیگری است");
    if (traffic.includes(best) || jobs.id !== "taxi" && officeCabs.some((o) => o.car === best)) police.crime("theft", P);
    claim(best);
    P.car = best;
    best.v = 0;
    hero.visible = false;
    P.vy = 0;
  }
  function update(dt) {
    let tx = (keys.KeyD || keys.ArrowRight ? 1 : 0) - (keys.KeyA || keys.ArrowLeft ? 1 : 0);
    let ty = (keys.KeyW || keys.ArrowUp ? 1 : 0) - (keys.KeyS || keys.ArrowDown ? 1 : 0);
    const len = Math.hypot(tx, ty);
    if (len > 1) {
      tx /= len;
      ty /= len;
    }
    if (J.id !== null) {
      tx = J.x;
      ty = J.y;
    }
    const driving = !!P.car && !P.ride, flying = !!heli?.flying;
    for (const [sel, show] of [['[data-k="Gas"]', driving], ['[data-k="Brake"]', driving], ['[data-k="ShiftLeft"]', !driving && !flying], ['[data-k="Space"]', !flying]]) { const btn = document.querySelector(sel); if (btn) btn.style.display = show ? "" : "none"; }
    if (driving && keys.Gas) ty = 1;
    if (driving && keys.Brake) ty = -1;
    if (shop.open || bank.open || food.open) tx = ty = 0;
    bank.tick(dt);
    food.tick(dt);
    const ease = 1 - Math.exp(-10 * dt);
    I.x += (tx - I.x) * ease;
    I.y += (ty - I.y) * ease;
    if (!tx && Math.abs(I.x) < 0.05) I.x = 0;
    if (!ty && Math.abs(I.y) < 0.05) I.y = 0;
    const held = police.state.pinned;
    const fwd = held ? 0 : I.y, side = held ? 0 : I.x;
    idle += dt;
    if (P.dead > 0) {
      if ((P.dead -= dt) <= 0) P.jail ? release_() : revive();
    } else if (heli?.flying) {
      heli.fly(dt, P, fwd, side, keys);
      if (idle > 1.2) camYaw += Math.atan2(Math.sin(P.yaw - camYaw), Math.cos(P.yaw - camYaw)) * Math.min(1, dt * 2.5);
    }
    else if (P.ride) ride(dt);
    else if (P.car) {
      const c = P.car, spec = c.spec || SPECS.samand, max = (keys.ShiftLeft || keys.ShiftRight || keys.Gas ? spec.boost : spec.max) * ((c.dmg || 0) >= 100 ? 0 : 1 - (c.dmg || 0) / 150);
      const dry = c.fuel <= 0, braking = fwd * c.v < 0;
      if (!dry || braking) c.v += fwd * (braking ? 34 : spec.acc) * dt;
      if (dry) c.v *= Math.pow(0.6, dt);
      burn(c, dt);
      if (!fwd) c.v *= Math.pow(0.4, dt);
      if (keys.Space) c.v *= Math.pow(0.04, dt);
      if (held) c.v = 0;
      c.v = Math.max(-8, Math.min(max, c.v));
      const yaw = c.yaw - side * 2.1 * dt * Math.max(-1, Math.min(1, c.v / 9));
      const x = c.g.position.x + Math.sin(yaw) * c.v * dt, z = c.g.position.z + Math.cos(yaw) * c.v * dt;
      const at = c.g.position, hit = carBlocked(c, x, z, yaw);
      // کشیده شدن به بغل: به جای ایستادن، در یک راستا سُر بخور
      const slide = hit && [[x, at.z], [at.x, z]].sort((a, b) => Math.hypot(b[0] - at.x, b[1] - at.z) - Math.hypot(a[0] - at.x, a[1] - at.z)).find(([sx, sz]) => Math.hypot(sx - at.x, sz - at.z) > Math.abs(c.v) * dt * 0.7 && !carBlocked(c, sx, sz, c.yaw));
      if (slide) {
        at.x = slide[0];
        at.z = slide[1];
        c.v *= 0.98;
      } else if (hit) {
        if (Math.abs(c.v) > 6 && police.cars().some((o) => Math.hypot(o.g.position.x - x, o.g.position.z - z) < 4.5)) police.crime("ram", P);
        wreck(c, Math.abs(c.v) > 4 ? Math.abs(c.v) * 1.2 : 0);
        c.v *= -0.25;
      } else {
        c.yaw = yaw;
        c.g.position.x = x;
        c.g.position.z = z;
      }
      settle(c);
      for (const w of c.wheels) {
        w.spin.rotation.x += c.v * dt / (c.radius || 0.48);
        if (w.front) w.pivot.rotation.y = -side * 0.45;
      }
      P.x = c.g.position.x;
      P.z = c.g.position.z;
      P.y = c.g.position.y;
      P.yaw = c.yaw;
      if (idle > 1.2 && Math.abs(c.v) > 2) {
        const d = Math.atan2(Math.sin(c.yaw - camYaw), Math.cos(c.yaw - camYaw));
        camYaw += d * Math.min(1, dt * 2.5);
      }
    } else {
      let moving = 0;
      const push = Math.min(1, Math.hypot(fwd, side));
      if (home.inside) {
        camYaw -= side * 2.2 * dt;
        P.yaw = camYaw;
        if (Math.abs(fwd) > 0.08) {
          const sp = 3 * fwd * dt, x = P.x + Math.sin(camYaw) * sp, z = P.z + Math.cos(camYaw) * sp;
          if (!home.blocked(x, P.z)) P.x = x;
          if (!home.blocked(P.x, z)) P.z = z;
          moving = Math.abs(sp / dt);
        }
      } else if (push > 0.08) {
        const a = camYaw + Math.atan2(-side, fwd), sp = (food.energy <= 0 ? 3.8 : keys.ShiftLeft || keys.ShiftRight ? 11 : 5.5) * push * dt;
        const x = P.x + Math.sin(a) * sp, z = P.z + Math.cos(a) * sp;
        const stop = (a2, b) => collide(a2, b, 0.45, P.y);
        if (!stop(x, P.z)) P.x = x;
        if (!stop(P.x, z)) P.z = z;
        P.yaw += Math.atan2(Math.sin(a - P.yaw), Math.cos(a - P.yaw)) * Math.min(1, dt * 12);
        if (idle > 0.6) camYaw -= side * 1.6 * dt;
        moving = sp / dt;
      }
      const ground = home.inside ? home.floor : groundH(P.x, P.z);
      let floor = ground;
      if (Math.abs(P.x - FOOT.x) < FOOT.half && Math.abs(P.z) < FOOT.end && P.y >= footH(P.z) - 0.7) floor = Math.max(floor, footH(P.z));
      for (const c of colliders) if (P.x > c.x0 - 0.45 && P.x < c.x1 + 0.45 && P.z > c.z0 - 0.45 && P.z < c.z1 + 0.45 && P.y >= c.h) floor = Math.max(floor, c.h);
      const grounded = P.y <= floor + 0.4 && P.vy <= 0;
      if (grounded) P.y = floor;
      if (keys.Space && grounded && !held && !shop.open && !bank.open && !food.open) P.vy = 8;
      P.vy -= 22 * dt;
      P.y += P.vy * dt;
      if (P.y < floor) {
        P.y = floor;
        P.vy = 0;
      }
      P.phase += dt * moving * 1.6;
      animate(hero, P.phase, moving ? 0.8 : 0);
      P.moving = !!moving;
    }
    if (myCharacter && isUniform(jobs.id) !== !!hero.userData.cop) hero = dress(hero, myCharacter, isUniform(jobs.id));
    hero.position.set(P.x, P.y, P.z);
    hero.rotation.y = P.yaw;
    if (tag) tag.position.set(P.x, P.y + (P.car ? 2.3 : 2.15), P.z);
    stepWorld(dt);
    updateHeli(dt);
    updateHealth(dt);
    for (const n of life.outdoors()) {
      if (n.down > 0 || !P.car || Math.abs(P.car.v) <= 4 || Math.hypot(n.g.position.x - P.x, n.g.position.z - P.z) >= 2.3) continue;
      n.dead = Math.abs(P.car.v) > 9;
      n.down = n.dead ? 20 : 5;
      n.g.rotation.x = -Math.PI / 2;
      police.crime(n.dead ? "kill" : "injure", P);
      Object.assign(lastHit, { i: life.people.indexOf(n), dead: n.dead, until: performance.now() + 1500 });
      n.hitUntil = performance.now() + 1500;
    }
    if (P.car && Math.abs(P.car.v) > 4) police.runOver(P);
    if (P.dead <= 0) police.update(dt, P);
    updatePound(dt);
    updateJob(dt);
    refuel(dt);
    updateDamage(dt);
    mob.update(dt);
    crowd.update(dt);
    gang.tick(dt);
    sound(police.cars().some((c) => Math.hypot(c.g.position.x - P.x, c.g.position.z - P.z) < 90));
    if (P.dead > 0) return;
    updateCell(dt);
    const chase = manhunt.near();
    if (progress.ready && !(P.cell > 0) && jobs.tick(dt, chase || gang.busy() ? { x: 1e9, z: 1e9 } : marker.position)) {
      const crime = { thief: "rob", killer: "murder", mafia: "extort" }[jobs.id];
      if (crime) police.crime(gang.crime(crime), P);
            nextTarget();
    }
    if (chase) marker.position.set(chase.x, groundH(chase.x, chase.z), chase.z);
    if (M2.carrying) {
      M2.time -= dt;
      if (M2.time <= 0) {
        M2.carrying = false;
        say("وقت تمام شد! یک بسته‌ی دیگر از اداره‌ی پست بردار");
      } else if (Math.hypot(P.x - marker.position.x, P.z - marker.position.z) < 3.5 && P.y - marker.position.y < 3) {
        M2.carrying = false;
        jobs.done(25e4 + Math.round(M2.time) * 2e3);
      }
    } else if (jobs.id === "post" && !jobs.banned && !P.car && jobs.near()) {
      M2.carrying = true;
      nextTarget();
      M2.time = 20 + route2(P.x, P.z, marker.position.x, marker.position.z) / 5;
      say("بسته را برداشتی. قبل از تمام شدن وقت برسانش");
    }
    if (!M2.carrying && !taxis.job.on && jobs.id !== "police") {
      const q2 = jobs.nearest();
      if (q2) marker.position.set(q2.x, groundH(q2.x, q2.z), q2.z);
    }
    if (msgTimer > 0 && (msgTimer -= dt) <= 0) $("msg").style.opacity = 0;
  }
  var heli = null;
  function heliHit() {
    if (P.dead > 0 || P.cell > 0 || P.safe > 0 || P.y > 200) return;
    if (P.car) {
      wreck(P.car, 15);
      return;
    }
    P.hp = Math.max(0, P.hp - 12);
    saveHp();
    if (P.hp > 0) say(`از هلیکوپتر تیر خوردی! جان: ${Math.ceil(P.hp).toLocaleString("fa")}`);
    else faint("با تیر پلیس کشته شدی");
  }
  function updateHeli(dt) {
    heli ||= window.createHeli({ THREE: THREE5, scene, groundH, colliders, say, announce: () => gang.announce(),
      pads: [[-24, 4], [-28, 14], [28, -4], [-28, -6], [0, -30]].map(([x, z]) => ({ x: STATION.x + x, z: STATION.z + 15 + z })),
      crash: () => faint("هلیکوپتر سقوط کرد و کشته شدی"), hit: heliHit, shoot: (name) => gang.shoot(name) });
    if (heli.flying && (jobs.id !== "police" || P.dead > 0 || P.cell > 0 || P.car || P.ride)) heli.leave();
    const wanted = [], pilots = [];
    if (police.state.stars >= 4 && !(P.dead > 0) && !(P.cell > 0) && P.y < 200) wanted.push({ key: "me", x: P.x, y: P.y, z: P.z });
    for (const o of net?.others.values() || []) {
      const p = (o.car ? o.car.g : o.g).position;
      if (o.target[18] >= 4) wanted.push({ key: o.name, x: p.x, y: p.y, z: p.z });
      const flying = gang.isFlying(o.name);
      if (flying) pilots.push({ x: p.x, y: p.y, z: p.z, yaw: o.g.rotation.y });
      if (flying) o.g.visible = false;
    }
    heli.update(dt, P, jobs.id === "police", wanted, pilots);
    if (heli.flying) hero.visible = false;
    else if (heli.wasFlying) hero.visible = true;
    heli.wasFlying = heli.flying;
  }
  var sky = new THREE5.Color();
  var DAY2 = new THREE5.Color(9422830);
  var DUSK = new THREE5.Color(15241818);
  var NIGHT = new THREE5.Color(1317944);
  var clockT = 0.1;
  var indoors = false;
  function view(dt) {
    clockT = (Date.now() / 24e4 + 0.1) % 1;
    const e = Math.cos((clockT - 0.15) * Math.PI * 2), day = THREE5.MathUtils.clamp(e * 1.5 + 0.5, 0, 1);
    // برای سبک ماندن، وسایل دور از بازیکن رسم نمی‌شوند
    for (const m of decoMeshes) m.visible = m.boundingSphere.center.distanceTo(camera.position) - m.boundingSphere.radius < (m.geometry.attributes.position.count > 9000 ? 90 : 160);
    sky.copy(NIGHT).lerp(DAY2, day).lerp(DUSK, Math.max(0, 1 - Math.abs(e + 0.1) * 2.5) * 0.8);
    scene.background.copy(sky);
    scene.fog.color.copy(sky);
    hemi.intensity = 0.7 + day * 0.45;
    sun.intensity = 0.2 + day * 2.4;
    $("map").style.display = home.inside ? "none" : "";
    if (!!home.inside !== indoors) {
      indoors = !!home.inside;
      hero.visible = !indoors;
      if (tag) tag.visible = !indoors;
      camera.fov = indoors ? 72 : 65;
      camera.near = indoors ? 0.1 : 0.3;
      camera.updateProjectionMatrix();
      camPitch = indoors ? 0.3 : 0.28;
    }
    if (indoors) {
      hemi.intensity = 1.6;
      sun.intensity = 0.7;
      const p = camPitch - 0.18, y = P.y + 1.65;
      camera.position.set(P.x, y, P.z);
      return camera.lookAt(P.x + Math.sin(camYaw) * Math.cos(p), y - Math.sin(p), P.z + Math.cos(camYaw) * Math.cos(p));
    }
    const ty = P.y + (P.car ? 2 : 1.6), cp = Math.cos(camPitch);
    let d = camDist + (P.car ? 2 : heli?.flying ? 8 : 0);
    for (let s = 1.5; s <= d; s += 0.5) {
      const x = P.x - Math.sin(camYaw) * cp * s, z = P.z - Math.cos(camYaw) * cp * s;
      if (collide(x, z, 0.3, ty + Math.sin(camPitch) * s)) {
        d = Math.max(1.5, s - 0.5);
        break;
      }
    }
    const cx = P.x - Math.sin(camYaw) * cp * d, cz = P.z - Math.cos(camYaw) * cp * d;
    camera.position.set(cx, Math.max(groundH(cx, cz) + 0.8, ty + Math.sin(camPitch) * d), cz);
    camera.lookAt(P.x, ty, P.z);
  }
  var wayPin = new THREE5.Mesh(new THREE5.CylinderGeometry(1, 1, 40, 12, 1, true), new THREE5.MeshBasicMaterial({ color: 12868863, transparent: true, opacity: 0.4, side: THREE5.DoubleSide, depthWrite: false }));
  wayPin.visible = false;
  scene.add(wayPin);
  var bigMap = createBigMap({
    others: () => players().filter((o) => gang.visible(o.name, o.target)).map((o) => ({ name: o.name, x: o.target[0], z: o.target[2] })),
    cities: CITIES,
    BLOCK,
    riverX,
    player: () => P,
    mark: (p) => {
      wayPin.visible = !!p;
      if (p) wayPin.position.set(p.x, groundH(p.x, p.z) + 20, p.z);
    },
    places: () => [
      ["بانک", BANK],
      ["بیمارستان", HOSPITAL],
      ["کلانتری", STATION],
      ["تاکسیرانی", TAXI],
      ["پست", POST],
      ["بنگاه", SHOP],
      ["شهر سوم", { x: 752, z: -2016 }],
      ["شهر چهارم", { x: -1600, z: -750 }],
      ...W4.stops.map((c) => ["ایستگاه و درمانگاه", c]),
      ...W4.food.map((f) => [f.kind === "market" ? "هایپرمارکت" : "رستوران", f]),
      ...W4.plots.filter((q) => q.kind === "pump").map((q) => ["پمپ بنزین", q]),
      ...[["بانک", BANKS], ["بیمارستان", HOSPITALS], ["کلانتری", STATIONS]].flatMap(([t, l]) => l.slice(1).map((q2) => [t, q2])),
      ["انبار", { x: 1140, z: 105 }],
      ["کارخانه", { x: 1140, z: 280 }],
      ...myHome ? [["خانه‌ی تو", myHome]] : [],
      ...FOOD_PLACES.map((f) => [f.kind === "market" ? "سوپرمارکت" : "رستوران", f])
    ]
  });
  var mapT = 0;
  var map = $("map").getContext("2d");
  var MS = 0.45;
  var touch = matchMedia("(pointer:coarse)").matches;
  function hud() {
    jobs.hud(paused);
    manhunt.hud(paused);
    bigMap.tick((performance.now() - mapT) / 1e3 > 0.5 ? (mapT = performance.now(), 0.5) : 0);
    if (dealerBank) dealerBank.visible = dealerBank.userData.tag.visible = !(jobs.id === "banker" && Math.hypot(P.x - BANK.x, P.z - BANK.z + 3.2) < 2) && !service.who("banker");
    shop.hud(paused);
    bank.hud(paused);
    home.hud(paused);
    food.hud(paused);
    const near = P.car || P.ride || players().some((o) => o.car && Math.hypot(o.car.g.position.x - P.x, o.car.g.position.z - P.z) < 4.5) || parked.concat(traffic).some((c) => Math.hypot(c.g.position.x - P.x, c.g.position.z - P.z) < 4.5);
    $("car").style.display = near && !paused ? "block" : "none";
    const label = (P.car || P.ride ? "پیاده شو" : "سوار شو") + (touch ? "" : " (F)");
    if ($("car").textContent !== label) $("car").textContent = label;
    const hp = Math.ceil(P.hp);
    $("hpText").textContent = hp.toLocaleString("fa");
    $("hp").style.width = hp + "%";
    $("hp").style.background = hp > 50 ? "#4cd964" : hp > 25 ? "#ffcc00" : "#ff3b30";
    $("money").textContent = toman(M2.money);
    $("done").textContent = M2.done.toLocaleString("fa");
    const dist = Math.round(Math.hypot(marker.position.x - P.x, marker.position.z - P.z)).toLocaleString("fa");
    const J2 = taxis.job;
    const jobLabel = J2.on ? "پایان مأموریت" : "دریافت مأموریت", canJob = !paused && (J2.on || P.car?.kind === "taxi");
    $("job").style.display = canJob ? "block" : "none";
    if (canJob) {
      const t = jobLabel + (touch ? "" : " (G)");
      if ($("job").textContent !== t) $("job").textContent = t;
    }
    $("task").textContent = J2.on ? (J2.phase === "pickup" ? `سوار کردن مسافر: ${dist} متر` : `مقصد مسافر: ${dist} متر`) + ` — درآمد: ${fa5(J2.earned)}` : `${manhunt.near() ? "خلافکار" : jobs.id === "police" ? "گزارش" : ["thief", "killer", "mafia"].includes(jobs.id) ? "هدف" : "محل کار"}: ${dist} متر`;
    if (M2.carrying) $("task").textContent = `تحویل: ${dist} متر — ${Math.ceil(M2.time).toLocaleString("fa")} ثانیه`;
    $("task").textContent += " | " + jobs.status();
    if (P.cell > 0) $("task").textContent = `بازداشتگاه: ${fa5(Math.ceil(P.cell))} ثانیه مانده`;
    const S = police.state;
    $("stars").style.display = S.stars ? "block" : "none";
    $("stars").textContent = "★".repeat(S.stars) + "☆".repeat(MAX_STARS - S.stars);
    $("stars").style.opacity = S.lost > 0 && Math.floor(performance.now() / 300) % 2 ? 0.35 : 1;
    $("law").textContent = !S.stars ? "" : S.lost > 2 ? `پلیس گمت کرده: ${fa5(Math.ceil(police.LOSE_AFTER - S.lost))} ثانیه` : S.fled ? "تحت تعقیب!" : (S.stars === 1 ? "بزن کنار و صبر کن: " : "تسلیم شو: ") + fa5(Math.ceil(S.grace));
    const left = Math.ceil(pound.left);
    $("pound").textContent = left > 0 ? `توقیف ماشین: ${fa5(Math.ceil(left / DAY_LEN))} روز (${fa5(Math.floor(left / 60))}:${String(left % 60).padStart(2, "0").replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d])})` : "";
    const inside = P.car || (P.ride ? driver(P.ride)?.car : null);
    $("fuelRow").style.display = inside ? "block" : "none";
    if (inside) {
      const f = Math.ceil(inside.fuel);
      $("fuelText").textContent = fa5(f) + "٪" + (inside.dmg ? ` — تخریب: ${fa5(Math.ceil(inside.dmg))}٪` : "");
      $("fuel").style.width = f + "%";
      $("fuel").style.background = f > 40 ? "#ffb020" : f > 15 ? "#ff7a1a" : "#ff3b30";
    }
    $("carName").textContent = !inside?.spec ? "" : `${inside.spec.name} — ${fa5(seated(P.ride || myId))} از ${fa5(inside.spec.seats)} نفر` + (P.car ? ` — حداکثر ${fa5(inside.spec.boost * 3.6)}` : "");
    $("speed").textContent = P.car ? Math.round(Math.abs(P.car.v) * 3.6).toLocaleString("fa") + " km/h" : "";
    map.save();
    map.clearRect(0, 0, 160, 160);
    map.translate(80, 80);
    map.rotate(camYaw - Math.PI);
    map.translate(-P.x * MS, -P.z * MS);
    map.scale(MS, MS);
    map.strokeStyle = "#999";
    map.lineWidth = ROAD;
    map.beginPath();
    for (const c of CITIES) {
      for (let i = c.i0; i <= c.i1; i++) {
        map.moveTo(c.ox + i * BLOCK, c.z0);
        map.lineTo(c.ox + i * BLOCK, c.z1);
      }
      for (let j = c.j0; j <= c.j1; j++) {
        map.moveTo(c.x0, j * BLOCK);
        map.lineTo(c.x1, j * BLOCK);
      }
    }
    map.stroke();
    map.strokeStyle = "#3aa0d0";
    map.lineWidth = RIVER_HALF * 2;
    map.beginPath();
    for (let z = P.z - 260; z <= P.z + 260; z += 20) map.lineTo(riverX(z), z);
    map.stroke();
    map.strokeStyle = "#d2a06a";
    map.lineWidth = ROAD;
    map.beginPath();
    map.moveTo(CITY_A.x1, 0);
    map.lineTo(CITY_B.x0, 0);
    HIGHWAY.forEach((p, i) => i ? map.lineTo(p.x, p.z) : map.moveTo(p.x, p.z));
    for (let i = CITY_C.i0; i <= CITY_C.i1; i++) {
      map.moveTo(CITY_C.ox + i * BLOCK, CITY_C.z0);
      map.lineTo(CITY_C.ox + i * BLOCK, CITY_C.z1);
    }
    for (let j = CITY_C.j0; j <= CITY_C.j1; j++) {
      map.moveTo(CITY_C.x0, j * BLOCK);
      map.lineTo(CITY_C.x1, j * BLOCK);
    }
    map.stroke();
    for (const s of W4.segs) if (Math.hypot(s.a.x - P.x, s.a.z - P.z) < 300) {
      map.lineWidth = s.half * 2;
      map.beginPath();
      map.moveTo(s.a.x, s.a.z);
      map.lineTo(s.b.x, s.b.z);
      map.stroke();
    }
    bigMap.overlay(map);
    for (const o of players().filter((o) => gang.visible(o.name, o.target))) {
      map.fillStyle = "#39e6ff";
      map.beginPath();
      map.arc(o.target[0], o.target[2], 5 / MS, 0, 7);
      map.fill();
    }
    const dot = (x, z, c, r) => {
      map.fillStyle = c;
      map.beginPath();
      map.arc(x, z, r * 0.8 / MS, 0, 7);
      map.fill();
    };
    for (const c of parked) dot(c.g.position.x, c.g.position.z, "#4aa3ff", 4);
    if (myHome) dot(myHome.x, myHome.z, "#5fe08a", 6);
    dot(HOSPITAL.x, HOSPITAL.z, "#fff", 7);
    map.fillStyle = "#d62f2f";
    map.fillRect(HOSPITAL.x - 5, HOSPITAL.z - 1.5, 10, 3);
    map.fillRect(HOSPITAL.x - 1.5, HOSPITAL.z - 5, 3, 10);
    map.fillStyle = "#17643a";
    map.fillRect(STATION.x - 6, STATION.z + 7, 12, 12);
    map.fillStyle = "#ff5a36";
    for (const p of pumps) map.fillRect(p.x - 7, p.z - 7, 14, 14);
    for (const p of FOOD_PLACES) {
      map.fillStyle = p.kind === "market" ? "#ff6fa5" : "#ff9d2e";
      map.fillRect(p.x - 9, p.z - 9, 18, 18);
    }
    map.fillStyle = "#1fbf8f";
    map.fillRect(BANK.x - 9, BANK.z - 9, 18, 18);
    for (const [x, z] of ATMS) map.fillRect(x - 4, z - 4, 8, 8);
    map.fillStyle = "#b06ae0";
    map.fillRect(SHOP.x - 9, SHOP.z - 8, 18, 18);
    map.fillStyle = "#f6c21c";
    map.fillRect(TAXI.x - 8, TAXI.z + 2, 16, 16);
    const blink = Math.floor(performance.now() / 250) % 2 ? "#ff3b30" : "#3b7bff";
    for (const c of police.cars()) dot(c.g.position.x, c.g.position.z, blink, 5);
    map.restore();
    const a = camYaw - Math.PI, dx = (marker.position.x - P.x) * MS, dz = (marker.position.z - P.z) * MS;
    let mx = dx * Math.cos(a) - dz * Math.sin(a), my = dx * Math.sin(a) + dz * Math.cos(a);
    const l = Math.hypot(mx, my);
    if (l > 70) {
      mx *= 70 / l;
      my *= 70 / l;
    }
    const flat2 = (x, y, c, r) => {
      map.fillStyle = c;
      map.beginPath();
      map.arc(x, y, r, 0, 7);
      map.fill();
    };
    flat2(80 + mx, 80 + my, taxis.job.on ? "#35e06a" : "#ffd23f", 6);
    flat2(80, 80, "#ff4d4d", 5);
  }
  var last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1e3);
    last = now;
    if (!paused) {
      const steps = dt > 0.025 ? 2 : 1;
      for (let i = 0; i < steps; i++) update(dt / steps);
    } else if (net) stepWorld(dt);
    beam.rotation.y += dt;
    // سایه هر دو فریم یک بار به‌روز می‌شود
    if (++frameNo % 2 === 0) {
      sun.position.set(P.x - 180, 260, P.z + 120);
      sun.target.position.set(P.x, 0, P.z);
      sun.target.updateMatrixWorld();
      renderer.shadowMap.needsUpdate = true;
    }
    view(paused ? 0 : dt);
    if (frameNo % 3 === 0) hud();
    showLights();
    renderer.render(scene, camera);
  });
  window.__game = { food, keepProgress, police, pound, traffic, damage, get net() {
    return net;
  }, people: life.people, camera, scene, get hero() {
    return hero;
  }, P, M: M2, keys, useCar, renderer, parked, groundH };
})();
