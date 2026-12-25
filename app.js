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
      const mix = (col, t2) => {
        if (t2 > 0) c = c.map((v, k) => v + (col[k] - v) * Math.min(1, t2));
      };
      mix([196, 128, 100], 0.35 * g2(X2 - 0.05, y - 0.115, 0.022, 0.022) * face);
      mix([170, 115, 90], 0.45 * g2(X2 - 0.036, y - 0.167, 0.022, 0.012) * face);
      const top = 0.068 + 0.075 * sm(0.55, 1.35, A) + 0.045 * sm(1.3, 1.55, A);
      const beard = (1 - sm(top - 0.012, top + 6e-3, y)) * (1 - sm(1.55, 1.7, A));
      const tash = g2(X2 - 0.014, y - 0.089, 0.02, 65e-4) * face;
      const grain = 0.82 + rnd2() * 0.3;
      mix(BEARD, beard * 0.82 * grain);
      mix(BEARD, tash * 0.9 * grain);
      const lip = 1 - sm(0.7, 1.15, Math.hypot(x / 0.027, (y - 0.072) / 95e-4));
      mix(LIP, lip * face);
      mix([95, 52, 45], (1 - sm(0.6, 1.4, Math.abs(y - 0.0725 + 2 * x * x) / 16e-4)) * (1 - sm(0.022, 0.029, X2)) * face);
      if (face > 0.5) {
        mix([120, 75, 58], 0.7 * g2(X2 - 9e-3, y - 0.104, 4e-3, 3e-3));
        const ex = X2 - 0.036, ey = y - 0.162;
        const eye = Math.hypot(ex / 0.017, ey / (72e-4 - 1e-3 * Math.sign(ey)));
        mix([232, 226, 220], 1 - sm(0.85, 1.05, eye));
        if (eye < 1) {
          const r = Math.hypot(ex + 1e-3, ey);
          mix([70, 42, 28], 1 - sm(58e-4, 72e-4, r));
          mix([15, 10, 8], 1 - sm(26e-4, 35e-4, r));
        }
        if (Math.hypot(ex + 3e-3, ey - 25e-4) < 17e-4) c = [250, 250, 250];
        mix([55, 32, 24], (1 - sm(0.6, 1.6, Math.abs(eye - 1.05) / 0.12)) * (ey > 0 ? 1 : 0.3));
        const brow = 0.188 + 7e-3 * Math.sin(sm(0.012, 0.064, X2) * 2.6) - 4e-3 * sm(0.045, 0.064, X2);
        mix(HAIR, (1 - sm(0.6, 1.3, Math.abs(y - brow) / 52e-4)) * sm(0.01, 0.018, X2) * (1 - sm(0.056, 0.066, X2)));
      }
      mix(HAIR, sm(-4e-3, 4e-3, y - hairline(A)));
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
    const at = (n) => new THREE3.Vector3(...d.bones.find((b) => b.n === n).at);
    g.arms = ["l", "r"].map((side) => {
      const shoulder = at("upperarm_" + side), elbow = at("lowerarm_" + side), hand = at("hand_" + side);
      const out = Math.sign(hand.x - shoulder.x);
      const turn = (from, to) => new THREE3.Quaternion().setFromUnitVectors(from.normalize(), to.normalize());
      const upper = turn(elbow.clone().sub(shoulder), new THREE3.Vector3(out * 0.14, -1, 0));
      const lower = turn(hand.clone().sub(elbow), new THREE3.Vector3(out * 0.04, -1, 0.1));
      return { upper, lower, inv: upper.clone().invert() };
    });
    g.legs = ["l", "r"].map((side) => {
      if (!d.stance) return 0;
      const hip = at("thigh_" + side), foot = at("foot_" + side), x = foot.x - hip.x;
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
      if (!p || !Array.isArray(p.s) || p.s.length !== 6 || !p.s.every(Number.isFinite) || typeof p.n !== "string") return;
      let o = others.get(p.id);
      if (!o) {
        o = world2.add(p.n.slice(0, 16), p.c, p.s);
        if (!o) return;
        others.set(p.id, o);
        fresh = true;
      }
      o.target = p.s;
      o.seen = Date.now();
    }).on("broadcast", { event: "bye" }, ({ payload }) => {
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
    return { others, close: () => {
      clearInterval(timer);
      channel.send({ type: "broadcast", event: "bye", payload: { id: id2 } });
      db.removeChannel(channel);
    } };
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
  async function call(path, body) {
    try {
      const r = await fetch("/api/" + path, { method: "POST", headers: token ? { authorization: "Bearer " + token } : {}, body: JSON.stringify(body || {}) });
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
        timer = setInterval(() => ws.send(JSON.stringify({ s: world2.state() })), 100);
      };
      ws.onmessage = (e) => {
        const list = JSON.parse(e.data), seen = /* @__PURE__ */ new Set();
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

  // game.js
  var import_BufferGeometryUtils = __toESM(require_BufferGeometryUtils());
  var $ = (id2) => document.getElementById(id2);
  var renderer = new THREE5.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  var quality = 1;
  var applyQuality = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25) * quality);
    renderer.setSize(innerWidth, innerHeight);
  };
  applyQuality();
  document.body.appendChild(renderer.domElement);
  var scene = new THREE5.Scene();
  scene.background = new THREE5.Color(9422830);
  scene.fog = new THREE5.Fog(9422830, 90, 330);
  var camera = new THREE5.PerspectiveCamera(65, innerWidth / innerHeight, 0.3, 500);
  addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    applyQuality();
  });
  var hemi = new THREE5.HemisphereLight(14478591, 9071173, 1.6);
  scene.add(hemi);
  var sun = new THREE5.DirectionalLight(16773328, 1.8);
  sun.position.set(60, 100, 30);
  scene.add(sun);
  var seed = 7;
  var rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  var pick = (a) => a[Math.floor(rnd() * a.length)];
  var buckets = /* @__PURE__ */ new Map();
  var colliders = [];
  function add(geo, color, x, y, z) {
    geo.translate(x, y, z);
    const g = geo.index ? geo.toNonIndexed() : geo;
    g.deleteAttribute("uv");
    const key = color + "|" + Math.floor(x / 120) + "|" + Math.floor(z / 120);
    if (!buckets.has(key)) buckets.set(key, { color, list: [] });
    buckets.get(key).list.push(g);
  }
  var box2 = (w, h, d, c, x, y, z) => add(new THREE5.BoxGeometry(w, h, d), c, x, y, z);
  var solid = (x, z, w, d, h) => colliders.push({ x0: x - w / 2, x1: x + w / 2, z0: z - d / 2, z1: z + d / 2, h });
  var disc = (r, c, x, y, z) => add(new THREE5.CylinderGeometry(r, r, 0.04, 24), c, x, y, z);
  var BLOCK = 44;
  var ROAD = 12;
  var N = 3;
  var EDGE = N * BLOCK;
  var LIMIT = 760;
  var SIZE = 1600;
  var SEG = 200;
  var CELL = SIZE / SEG;
  var H2 = new Float32Array((SEG + 1) ** 2);
  var smooth = (a, b, v) => {
    const t = Math.max(0, Math.min(1, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  for (let j = 0; j <= SEG; j++) for (let i = 0; i <= SEG; i++) {
    const x = i * CELL - SIZE / 2, z = j * CELL - SIZE / 2;
    const out = Math.max(Math.abs(x), Math.abs(z + 30) - 30);
    const dunes = 7 + 5 * Math.sin(x * 0.028 + Math.sin(z * 0.017) * 2) + 4 * Math.sin(z * 0.041 + x * 0.013);
    const peaks = 45 + 30 * Math.sin(x * 0.019) * Math.cos(z * 0.023) + 18 * Math.sin((x + z) * 0.037);
    H2[j * (SEG + 1) + i] = dunes * smooth(150, 230, out) + peaks * smooth(330, 520, Math.hypot(x, z));
  }
  function groundH(x, z) {
    const u = Math.max(0, Math.min(SEG - 1e-4, (x + SIZE / 2) / CELL)), v = Math.max(0, Math.min(SEG - 1e-4, (z + SIZE / 2) / CELL));
    const i = Math.floor(u), j = Math.floor(v), a = u - i, b = v - j, k = j * (SEG + 1) + i;
    const h00 = H2[k], h10 = H2[k + 1], h01 = H2[k + SEG + 1], h11 = H2[k + SEG + 2];
    return a + b <= 1 ? h00 + (h10 - h00) * a + (h01 - h00) * b : h11 + (h01 - h11) * (1 - a) + (h10 - h11) * (1 - b);
  }
  {
    const groundMat = new THREE5.MeshLambertMaterial({ vertexColors: true });
    const all = new THREE5.PlaneGeometry(SIZE, SIZE, SEG, SEG);
    all.rotateX(-Math.PI / 2);
    const p = all.attributes.position, col = [], sand = new THREE5.Color(13215339), rock = new THREE5.Color(9070160), c = new THREE5.Color();
    for (let n = 0; n < p.count; n++) {
      p.setY(n, H2[n]);
      c.copy(sand).lerp(rock, smooth(18, 55, H2[n]));
      col.push(c.r, c.g, c.b);
    }
    all.setAttribute("color", new THREE5.Float32BufferAttribute(col, 3));
    all.computeVertexNormals();
    const idx = all.index.array, T = 25;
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
      scene.add(new THREE5.Mesh(g, groundMat));
    }
  }
  for (let k = -N; k <= N; k++) {
    box2(ROAD, 0.1, EDGE * 2 + ROAD, 4539981, k * BLOCK, 0, 0);
    box2(EDGE * 2 + ROAD, 0.1, ROAD, 4539981, 0, 5e-3, k * BLOCK);
    for (let s = -EDGE; s < EDGE; s += 7) {
      if (Math.abs(((s + 1.5) % BLOCK + BLOCK) % BLOCK - BLOCK / 2) > BLOCK / 2 - ROAD / 2 - 2) continue;
      box2(0.3, 0.02, 3, 15918768, k * BLOCK, 0.065, s);
      box2(3, 0.02, 0.3, 15918768, s, 0.07, k * BLOCK);
    }
  }
  var WALLS = [14268810, 13213035, 15127210, 12157018, 14469024];
  function tree(x, z) {
    const y = groundH(x, z);
    add(new THREE5.CylinderGeometry(0.25, 0.35, 2.8, 6), 7031339, x, y + 1.1, z);
    add(new THREE5.ConeGeometry(1.5, 5, 8), 4160058, x, y + 4.6, z);
    solid(x, z, 0.7, 0.7, y + 6);
  }
  function house(x, z, w, d) {
    const h = 4 + Math.floor(rnd() * 3) * 3, c = pick(WALLS);
    box2(w, h, d, c, x, h / 2, z);
    box2(w + 0.6, 0.5, d + 0.6, 10252624, x, h + 0.2, z);
    solid(x, z, w, d, h);
    for (let y = 2.2; y < h - 0.5; y += 3)
      for (let o = -w / 2 + 1.8; o <= w / 2 - 1.6; o += 2.8) {
        box2(1.1, 1.5, 0.15, 3104115, x + o, y, z + d / 2 + 0.02);
        box2(1.1, 1.5, 0.15, 3104115, x + o, y, z - d / 2 - 0.02);
      }
    const r = rnd();
    if (r < 0.3) add(new THREE5.SphereGeometry(Math.min(w, d) * 0.28, 10, 5, 0, Math.PI * 2, 0, Math.PI / 2), 2858138, x, h + 0.4, z);
    else if (r < 0.55) {
      box2(2.4, 5, 2.4, c, x, h + 2.5, z);
      for (const o of [-0.6, 0, 0.6]) {
        box2(0.3, 2.6, 2.5, 7162933, x + o, h + 3.4, z);
      }
      box2(2.8, 0.4, 2.8, 10252624, x, h + 5.2, z);
    }
  }
  var HOME_BLOCKS = [[0, -1], [-1, 0], [1, 0], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
  var HOME_PLOTS = [[-1, 1], [1, 1], [-1, -1], [1, -1]].flatMap(([a, b]) => HOME_BLOCKS.map(([i, j]) => [i, j, a, b]));
  var api = { THREE: THREE5, add, box: box2, solid, disc, rnd, pick };
  var homes = [];
  for (let i = -N; i < N; i++) for (let j = -N; j < N; j++) {
    const cx = (i + 0.5) * BLOCK, cz = (j + 0.5) * BLOCK, s = BLOCK - ROAD;
    if (i === 0 && j === 0) {
      disc(15, 7314261, cx, 0.02, cz);
      add(new THREE5.CylinderGeometry(5, 5.4, 0.8, 16), 14209216, cx, 0.4, cz);
      add(new THREE5.CylinderGeometry(4.4, 4.4, 0.1, 16), 4961238, cx, 0.82, cz);
      add(new THREE5.CylinderGeometry(0.4, 0.7, 3, 8), 14209216, cx, 2, cz);
      solid(cx, cz, 9, 9, 0.9);
      for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) tree(cx + a * 11, cz + b * 11);
    } else if (rnd() < 0.14 && !HOME_PLOTS.some((p) => p[0] === i && p[1] === j)) {
      disc(15, 7314261, cx, 0.02, cz);
      for (let t = 0; t < 9; t++) tree(cx + (rnd() - 0.5) * (s - 8), cz + (rnd() - 0.5) * (s - 8));
    } else for (const a of [-1, 1]) for (const b of [-1, 1]) {
      const x = cx + a * 7.8, z = cz + b * 7.8, w = 9 + rnd() * 3, d = 9 + rnd() * 3;
      const n = HOME_PLOTS.findIndex((p) => p[0] === i && p[1] === j && p[2] === a && p[3] === b);
      if (!window.HOUSES) house(x, z, w, d);
      else if (n >= 0) homes[n] = HOUSES.home(api, x, z, b, n);
      else HOUSES.house(api, x, z, w, d, b);
    }
  }
  for (let a = -1; a <= 1; a += 2) for (let b = -1; b <= 1; b += 2) {
    add(new THREE5.CylinderGeometry(4, 4.6, 18, 10), 12618328, a * 16, 9, -180 + b * 16);
    add(new THREE5.ConeGeometry(4.6, 4, 10), 2858138, a * 16, 20, -180 + b * 16);
    solid(a * 16, -180 + b * 16, 8, 8, 18);
  }
  for (const [x, z, w, d] of [[0, -196, 26, 3], [-16, -180, 3, 26], [16, -180, 3, 26], [-10, -164, 6, 3], [10, -164, 6, 3]]) {
    box2(w, 9, d, 13803626, x, 4.5, z);
    solid(x, z, w, d, 9);
  }
  for (let i = 0; i < 700; i++) {
    const x = (rnd() - 0.5) * 900, z = (rnd() - 0.5) * 900;
    if (Math.abs(x) < EDGE + 12 && Math.abs(z) < EDGE + 12) continue;
    if (Math.abs(x) < 30 && z < -145) continue;
    if (rnd() < 0.3) tree(x, z);
    else {
      const r = 0.6 + rnd() * 2.4, y = groundH(x, z);
      add(new THREE5.DodecahedronGeometry(r), 10124123, x, y + r * 0.3, z);
      solid(x, z, r * 1.5, r * 1.5, y + r);
    }
  }
  var mats = /* @__PURE__ */ new Map();
  var mat = (c) => {
    if (!mats.has(c)) mats.set(c, new THREE5.MeshLambertMaterial({ color: c, flatShading: true }));
    return mats.get(c);
  };
  for (const { color, list } of buckets.values()) scene.add(new THREE5.Mesh((0, import_BufferGeometryUtils.mergeGeometries)(list), mat(color)));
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
    g.scale.setScalar(0.82);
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
  var carApi = { THREE: THREE5, part, mat, toCreasedNormals: import_BufferGeometryUtils.toCreasedNormals };
  var tyreGeo = new THREE5.CylinderGeometry(0.48, 0.48, 0.36, 18).rotateZ(Math.PI / 2);
  var hubGeo = new THREE5.CylinderGeometry(0.22, 0.22, 0.4, 10).rotateZ(Math.PI / 2);
  function makeCar(color, x, z, yaw) {
    const car = window.CARS ? CARS.town(carApi, color) : boxCar(color);
    car.g.rotation.order = "YXZ";
    car.g.position.set(x, 0, z);
    car.g.rotation.y = yaw;
    scene.add(car.g);
    return { ...car, yaw, v: 0 };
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
  var P = { x: 16, z: 16, y: 0, vy: 0, yaw: Math.PI, phase: 0, car: null };
  var parked = [null, makeCar(14725434, -4, -30, Math.PI), makeCar(15658734, 70, 4, Math.PI / 2), makeCar(9318235, -90, -48, Math.PI / 2), makeCar(3050327, 4, -140, Math.PI)];
  if (window.CARS) {
    const car = CARS.player(carApi);
    car.g.rotation.order = "YXZ";
    car.g.position.set(4, 0, 24);
    scene.add(car.g);
    parked[0] = { ...car, yaw: 0, v: 0 };
  } else parked[0] = makeCar(12597547, 4, 24, 0);
  var traffic = [];
  function loop(x0, z0, x1, z1) {
    const o = 3;
    return [[x0 - o, z0 - o], [x0 - o, z1 + o], [x1 + o, z1 + o], [x1 + o, z0 - o]];
  }
  [[-3, -3, 3, 3], [-2, -2, 0, 0], [0, 0, 2, 2], [-2, 0, 0, 2], [0, -2, 2, 0]].forEach((r, i) => {
    const path = loop(...r.map((k) => k * BLOCK));
    const c = makeCar([10181046, 1482885, 13849600, 8359053, 2899536][i], path[0][0], path[0][1], 0);
    c.path = path;
    c.n = 1;
    traffic.push(c);
  });
  var people = [];
  var npcOffset = Math.floor(Math.random() * npcCount) || 0;
  for (let i = 0; i < 24; i++) {
    const bx = Math.floor(rnd() * N * 2) - N, bz = Math.floor(rnd() * N * 2) - N, o = ROAD / 2 + 1;
    const x0 = bx * BLOCK + o, x1 = (bx + 1) * BLOCK - o, z0 = bz * BLOCK + o, z1 = (bz + 1) * BLOCK - o;
    let g;
    if (i < Math.max(12, npcCount) && npcCount) {
      g = makeNPC((i + npcOffset) % npcCount);
      scene.add(g);
    } else g = person(pick([3903141, 10632050, 5601862, 16032345, 15658734, 3355460]), 3816004);
    const path = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], k = Math.floor(Math.random() * 4), f = Math.random();
    const from = path[k], to = path[(k + 1) % 4];
    g.position.set(from[0] + (to[0] - from[0]) * f, 0, from[1] + (to[1] - from[1]) * f);
    people.push({ g, path, n: (k + 1) % 4, speed: g.rig ? 1.1 + rnd() * 0.5 : 1.4 + rnd(), t: rnd() * 6, down: 0 });
  }
  function follow(o, speed, dt) {
    const [tx, tz] = o.path[o.n], dx = tx - o.g.position.x, dz = tz - o.g.position.z, d = Math.hypot(dx, dz);
    if (d < speed * dt + 0.05) {
      o.n = (o.n + 1) % o.path.length;
      return;
    }
    o.g.position.x += dx / d * speed * dt;
    o.g.position.z += dz / d * speed * dt;
    o.yaw = Math.atan2(dx, dz);
    o.g.rotation.y = o.yaw;
  }
  var SPOTS = [[0, 88], [-88, -40], [88, 20], [44, -90], [-132, 132], [132, -132], [0, -150], [-44, 90], [180, 60], [-190, -20], [22, 22], [110, 44]];
  var marker = new THREE5.Group();
  var beam = new THREE5.Mesh(new THREE5.CylinderGeometry(2.2, 2.2, 40, 16, 1, true), new THREE5.MeshBasicMaterial({ color: 16765503, transparent: true, opacity: 0.35, side: THREE5.DoubleSide, depthWrite: false }));
  beam.position.y = 20;
  marker.add(beam);
  scene.add(marker);
  var M2 = { money: 0, done: 0, carrying: false, time: 0, spot: -1 };
  function nextTarget() {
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
    if (e.code === "KeyP") togglePause();
  });
  addEventListener("keyup", (e) => keys[e.code] = false);
  addEventListener("blur", () => {
    for (const k in keys) keys[k] = false;
  });
  var look = (dx, dy) => {
    camYaw -= dx * 5e-3;
    camPitch = Math.max(-0.05, Math.min(1.2, camPitch + dy * 4e-3));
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
    $("menu").style.display = paused ? "flex" : "none";
    $("start").textContent = "ادامه";
  }
  var user = null;
  var net = null;
  var busy = false;
  var myHome = null;
  var signs = /* @__PURE__ */ new Map();
  function addSign(name, house2) {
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
    for (const k of ["account", "select"]) $(k).style.display = id2 === k ? "flex" : "none";
  };
  var showAccount = () => {
    $("who").textContent = user ? "وارد شده‌ای: " + user.name : "";
    $("logout").style.display = user ? "" : "none";
  };
  var inUse = /* @__PURE__ */ new Set();
  var world = {
    state() {
      const c = P.car, i = c ? parked.indexOf(c) : -1;
      return c ? [c.g.position.x, c.g.position.y, c.g.position.z, c.yaw, i < 5 ? i : 9, Math.abs(c.v)] : [P.x, P.y, P.z, P.yaw, -1, P.moving ? 1 : 0];
    },
    add(name, id2, s) {
      const ch = CHARACTERS.find((c) => c.id === id2);
      if (!ch) return null;
      const o = { g: ch.make(), tag: nameTag(name), car: null, phase: 0, target: s };
      o.g.position.set(s[0], s[1], s[2]);
      scene.add(o.g, o.tag);
      return o;
    },
    remove(o) {
      scene.remove(o.g, o.tag);
      if (o.own) scene.remove(o.own.g);
      inUse.delete(o.car);
    },
    message: say
  };
  function moveOthers(dt) {
    inUse.clear();
    if (!net) return;
    const k = Math.min(1, dt * 12);
    for (const o of net.others.values()) {
      const [x, y, z, yaw, i, moving] = o.target;
      o.car = i < 0 ? null : parked[i] && i < 5 ? parked[i] : o.own ??= makeCar(3895249, x, z, yaw);
      if (o.own) o.own.g.visible = o.car === o.own;
      const body = o.car ? o.car.g : o.g;
      o.g.visible = !o.car;
      if (o.car && o.car !== P.car) {
        inUse.add(o.car);
        o.car.yaw = yaw;
      }
      if (o.car !== P.car || !o.car) {
        body.position.x += (x - body.position.x) * k;
        body.position.y += (y - body.position.y) * k;
        body.position.z += (z - body.position.z) * k;
        body.rotation.y += Math.atan2(Math.sin(yaw - body.rotation.y), Math.cos(yaw - body.rotation.y)) * k;
      }
      if (o.car) o.g.position.copy(body.position);
      else {
        o.phase += dt * 9;
        animate(o.g, o.phase, moving ? 0.8 : 0);
      }
      o.tag.position.set(body.position.x, body.position.y + (o.car ? 2.3 : 2.15), body.position.z);
    }
  }
  function play(character) {
    scene.remove(hero);
    hero = character.make();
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
    say("برو به ستون نور زرد و بسته را بردار");
  }
  var refreshCards;
  function enter() {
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
    net?.close();
    await logout2();
    location.reload();
  };
  showAccount();
  $("pause").onclick = togglePause;
  $("low").onclick = () => {
    quality = quality === 1 ? 0.65 : 1;
    applyQuality();
    $("low").textContent = quality === 1 ? "گرافیک: عادی" : "گرافیک: سبک";
  };
  function collide(x, z, r, y) {
    for (const c of colliders) {
      if (y >= c.h) continue;
      const nx = Math.max(c.x0, Math.min(x, c.x1)), nz = Math.max(c.z0, Math.min(z, c.z1));
      if ((x - nx) ** 2 + (z - nz) ** 2 < r * r) return true;
    }
    return Math.abs(x) > LIMIT || Math.abs(z) > LIMIT;
  }
  function carBlocked(car, x, z, yaw) {
    const fx = Math.sin(yaw) * 1.1, fz = Math.cos(yaw) * 1.1;
    for (const s of [1, -1]) {
      const px = x + fx * s, pz = z + fz * s;
      if (collide(px, pz, 1.05, groundH(px, pz) + 0.3)) return true;
      for (const o of parked.concat(traffic)) {
        if (o === car) continue;
        const d = Math.hypot(o.g.position.x - px, o.g.position.z - pz);
        if (d < 2.2 && d < Math.hypot(o.g.position.x - car.g.position.x - fx * s, o.g.position.z - car.g.position.z - fz * s)) return true;
      }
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
  function useCar() {
    if (paused) return;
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
    for (const c of parked.concat(traffic)) {
      const d = Math.hypot(c.g.position.x - P.x, c.g.position.z - P.z);
      if (d < bd) {
        bd = d;
        best = c;
      }
    }
    if (!best) return say("ماشینی نزدیکت نیست");
    if (inUse.has(best)) return say("این ماشین دست بازیکن دیگری است");
    if (best.path) {
      traffic.splice(traffic.indexOf(best), 1);
      delete best.path;
      parked.push(best);
    }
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
    const ease = 1 - Math.exp(-10 * dt);
    I.x += (tx - I.x) * ease;
    I.y += (ty - I.y) * ease;
    if (!tx && Math.abs(I.x) < 0.05) I.x = 0;
    if (!ty && Math.abs(I.y) < 0.05) I.y = 0;
    const fwd = I.y, side = I.x;
    idle += dt;
    if (P.car) {
      const c = P.car, max = keys.ShiftLeft || keys.ShiftRight ? 34 : 24;
      c.v += fwd * (fwd * c.v < 0 ? 34 : 14) * dt;
      if (!fwd) c.v *= Math.pow(0.4, dt);
      if (keys.Space) c.v *= Math.pow(0.04, dt);
      c.v = Math.max(-8, Math.min(max, c.v));
      const yaw = c.yaw - side * 2.1 * dt * Math.max(-1, Math.min(1, c.v / 9));
      const x = c.g.position.x + Math.sin(yaw) * c.v * dt, z = c.g.position.z + Math.cos(yaw) * c.v * dt;
      if (carBlocked(c, x, z, yaw)) c.v *= -0.25;
      else {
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
      if (push > 0.08) {
        const a = camYaw + Math.atan2(-side, fwd), sp = (keys.ShiftLeft || keys.ShiftRight ? 11 : 5.5) * push * dt;
        const x = P.x + Math.sin(a) * sp, z = P.z + Math.cos(a) * sp;
        if (!collide(x, P.z, 0.45, P.y)) P.x = x;
        if (!collide(P.x, z, 0.45, P.y)) P.z = z;
        P.yaw += Math.atan2(Math.sin(a - P.yaw), Math.cos(a - P.yaw)) * Math.min(1, dt * 12);
        if (idle > 0.6) camYaw -= side * 1.6 * dt;
        moving = sp / dt;
      }
      const ground = groundH(P.x, P.z);
      let floor = ground;
      for (const c of colliders) if (P.x > c.x0 - 0.45 && P.x < c.x1 + 0.45 && P.z > c.z0 - 0.45 && P.z < c.z1 + 0.45 && P.y >= c.h) floor = Math.max(floor, c.h);
      const grounded = P.y <= floor + 0.4 && P.vy <= 0;
      if (grounded) P.y = floor;
      if (keys.Space && grounded) P.vy = 8;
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
    hero.position.set(P.x, P.y, P.z);
    hero.rotation.y = P.yaw;
    if (tag) tag.position.set(P.x, P.y + (P.car ? 2.3 : 2.15), P.z);
    moveOthers(dt);
    for (const c of traffic) {
      const p = c.g.position, fx = Math.sin(c.yaw), fz = Math.cos(c.yaw);
      const ahead = (x, z) => {
        const dx = x - p.x, dz = z - p.z, f = dx * fx + dz * fz;
        return f > 0 && f < 7 && Math.abs(dx * fz - dz * fx) < 2;
      };
      if (!ahead(P.x, P.z) && !parked.some((o) => ahead(o.g.position.x, o.g.position.z))) {
        follow(c, 9, dt);
        for (const w of c.wheels) w.spin.rotation.x += 9 * dt / 0.48;
      }
    }
    for (const n of people) {
      if (n.down > 0) {
        n.down -= dt;
        if (n.down <= 0) n.g.rotation.x = 0;
        continue;
      }
      if (P.car && Math.abs(P.car.v) > 5 && Math.hypot(n.g.position.x - P.x, n.g.position.z - P.z) < 2.3) {
        n.down = 4;
        n.g.rotation.x = -Math.PI / 2;
        M2.money = Math.max(0, M2.money - 50);
        say("مراقب عابرها باش! ۵۰- سکه");
        continue;
      }
      follow(n, n.speed, dt);
      const d = Math.hypot(n.g.position.x - P.x, n.g.position.z - P.z);
      n.g.visible = d < 110;
      if (n.g.rig) {
        n.t += dt * n.speed * 3.8;
        if (d < 60) animateNPC(n.g, n.t, 0.65);
      } else {
        n.t += dt * n.speed * 3.5;
        if (d < 110) animate(n.g, n.t, 0.6);
      }
    }
    if (M2.carrying) {
      M2.time -= dt;
      if (M2.time <= 0) {
        M2.carrying = false;
        say("وقت تمام شد! یک بسته‌ی دیگر بردار");
        nextTarget();
      }
    }
    if (Math.hypot(P.x - marker.position.x, P.z - marker.position.z) < 3.5 && P.y - marker.position.y < 3) {
      if (!M2.carrying) {
        M2.carrying = true;
        nextTarget();
        M2.time = 20 + Math.hypot(marker.position.x - P.x, marker.position.z - P.z) / 5;
        say("بسته را برداشتی. قبل از تمام شدن وقت برسانش");
      } else {
        const pay = 100 + Math.round(M2.time) * 5;
        M2.money += pay;
        M2.done++;
        M2.carrying = false;
        say(`تحویل شد! ${pay.toLocaleString("fa")} سکه`);
        nextTarget();
      }
    }
    if (msgTimer > 0 && (msgTimer -= dt) <= 0) $("msg").style.opacity = 0;
  }
  var sky = new THREE5.Color();
  var DAY = new THREE5.Color(9422830);
  var DUSK = new THREE5.Color(15241818);
  var NIGHT = new THREE5.Color(1317944);
  var clockT = 0.1;
  function view(dt) {
    clockT = (clockT + dt / 240) % 1;
    const e = Math.cos((clockT - 0.15) * Math.PI * 2), day = THREE5.MathUtils.clamp(e * 1.5 + 0.5, 0, 1);
    sky.copy(NIGHT).lerp(DAY, day).lerp(DUSK, Math.max(0, 1 - Math.abs(e + 0.1) * 2.5) * 0.8);
    scene.background.copy(sky);
    scene.fog.color.copy(sky);
    hemi.intensity = 0.7 + day * 0.9;
    sun.intensity = 0.2 + day * 1.6;
    const ty = P.y + (P.car ? 2 : 1.6), cp = Math.cos(camPitch);
    let d = camDist + (P.car ? 2 : 0);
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
  var map = $("map").getContext("2d");
  var touch = matchMedia("(pointer:coarse)").matches;
  function hud() {
    const near = P.car || parked.concat(traffic).some((c) => Math.hypot(c.g.position.x - P.x, c.g.position.z - P.z) < 4.5);
    $("car").style.display = near && !paused ? "block" : "none";
    const label = (P.car ? "پیاده شو" : "سوار شو") + (touch ? "" : " (F)");
    if ($("car").textContent !== label) $("car").textContent = label;
    $("money").textContent = M2.money.toLocaleString("fa");
    $("done").textContent = M2.done.toLocaleString("fa");
    const dist = Math.round(Math.hypot(marker.position.x - P.x, marker.position.z - P.z)).toLocaleString("fa");
    $("task").textContent = M2.carrying ? `تحویل: ${dist} متر — ${Math.ceil(M2.time).toLocaleString("fa")} ثانیه` : `برداشتن بسته: ${dist} متر`;
    $("speed").textContent = P.car ? Math.round(Math.abs(P.car.v) * 3.6).toLocaleString("fa") + " km/h" : "";
    map.save();
    map.clearRect(0, 0, 160, 160);
    map.translate(80, 80);
    map.rotate(camYaw - Math.PI);
    map.translate(-P.x * 0.8, -P.z * 0.8);
    map.scale(0.8, 0.8);
    map.strokeStyle = "#999";
    map.lineWidth = ROAD;
    map.beginPath();
    for (let k = -N; k <= N; k++) {
      map.moveTo(k * BLOCK, -EDGE);
      map.lineTo(k * BLOCK, EDGE);
      map.moveTo(-EDGE, k * BLOCK);
      map.lineTo(EDGE, k * BLOCK);
    }
    map.stroke();
    const dot = (x, z, c, r) => {
      map.fillStyle = c;
      map.beginPath();
      map.arc(x, z, r, 0, 7);
      map.fill();
    };
    for (const c of parked) dot(c.g.position.x, c.g.position.z, "#4aa3ff", 4);
    if (myHome) dot(myHome.x, myHome.z, "#5fe08a", 6);
    map.restore();
    const a = camYaw - Math.PI, dx = (marker.position.x - P.x) * 0.8, dz = (marker.position.z - P.z) * 0.8;
    let mx = dx * Math.cos(a) - dz * Math.sin(a), my = dx * Math.sin(a) + dz * Math.cos(a);
    const l = Math.hypot(mx, my);
    if (l > 70) {
      mx *= 70 / l;
      my *= 70 / l;
    }
    dot(80 + mx, 80 + my, "#ffd23f", 6);
    dot(80, 80, "#ff4d4d", 5);
  }
  var last = performance.now();
  renderer.setAnimationLoop((now) => {
    const dt = Math.min(0.05, (now - last) / 1e3);
    last = now;
    if (!paused) {
      for (let i = 0; i < 2; i++) update(dt / 2);
    }
    beam.rotation.y += dt;
    view(paused ? 0 : dt);
    hud();
    renderer.render(scene, camera);
  });
  window.__game = { get net() {
    return net;
  }, people, camera, scene, get hero() {
    return hero;
  }, P, M: M2, keys, useCar, renderer, parked, groundH };
})();
