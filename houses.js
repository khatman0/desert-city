// شکل خانه‌ها. این فایل کنار desert-city.html بماند؛ بدون آن، بازی خانه‌های ساده‌ی قبلی را می‌سازد.
window.HOUSES = (() => {
  const WALLS = [0xd9b98a, 0xc99d6b, 0xe6d2aa, 0xb9805a, 0xdcc7a0];
  const TRIM = 0xf1e4c6, BRICK = 0x9c7150, WOOD = 0x6b4128, GLASS = 0x2f5d73, TILE = 0x2b9c9a, GOLD = 0xd9a441;

  function kit({ THREE, add, box }, x, z, w, d) {
    // flat rectangle with a round arch on top, origin at the bottom centre
    function arch(width, height) {
      const r = width / 2, s = new THREE.Shape();
      s.moveTo(-r, 0); s.lineTo(r, 0); s.lineTo(r, height - r); s.absarc(0, height - r, r, 0, Math.PI, false); s.lineTo(-r, 0);
      return new THREE.ShapeGeometry(s, 5);
    }
    // put a shape on a wall: side is 0 (+z), PI (-z) or ±PI/2; u runs along the wall
    function wall(side, u, y, off, geo, color) {
      const s = Math.round(Math.sin(side)), c = Math.round(Math.cos(side)), depth = (s ? w : d) / 2 + off;
      geo.rotateY(side);
      add(geo, color, x + s * depth + c * u, y, z + c * depth - s * u);
    }
    function window_(side, u, y) {
      wall(side, u, y - 0.12, 0.03, arch(1.35, 1.95), TRIM);
      wall(side, u, y, 0.05, arch(1.05, 1.7), GLASS);
      wall(side, u, y + 0.75, 0.07, new THREE.PlaneGeometry(0.08, 1.7 - 0.3), WOOD);
      wall(side, u, y + 0.85, 0.08, new THREE.PlaneGeometry(1.05, 0.08), WOOD);
      wall(side, u, y - 0.18, 0.09, new THREE.BoxGeometry(1.55, 0.14, 0.18), BRICK);
    }
    function door(side, u) {
      wall(side, u, 0, 0.04, arch(2.6, 3.5), TILE);
      wall(side, u, 0, 0.06, arch(2.1, 3.2), TRIM);
      wall(side, u, 0, 0.08, arch(1.7, 2.9), WOOD);
      wall(side, u, 1.4, 0.1, new THREE.PlaneGeometry(0.07, 2.8), BRICK);
      for (const k of [-0.25, 0.25]) wall(side, u + k, 1.3, 0.12, new THREE.CircleGeometry(0.09, 8), GOLD);
      wall(side, u, 0.08, 0.35, new THREE.BoxGeometry(2.8, 0.16, 0.7), 0xd8d0c0);
    }
    function roof(h, color) {
      box(w + 0.5, 0.25, d + 0.5, BRICK, x, h + 0.1, z);
      for (const k of [-1, 1]) {                    // parapet around the roof
        box(w + 0.2, 0.6, 0.25, color, x, h + 0.5, z + k * d / 2);
        box(0.25, 0.6, d + 0.2, color, x + k * w / 2, h + 0.5, z);
        box(w + 0.4, 0.12, 0.4, TRIM, x, h + 0.86, z + k * d / 2);
        box(0.4, 0.12, d + 0.4, TRIM, x + k * w / 2, h + 0.86, z);
      }
      for (const a of [-1, 1]) for (const b of [-1, 1]) box(0.55, h + 1.1, 0.55, color, x + a * w / 2, (h + 1.1) / 2, z + b * d / 2);
    }
    return { arch, wall, window_, door, roof };
  }

  // an ordinary town house; `front` is +1 or -1: the z side that faces the street
  function house(api, x, z, w, d, front) {
    const { box, add, solid, rnd, pick, THREE } = api;
    const floors = 1 + Math.floor(rnd() * 3), h = 1 + floors * 3, color = pick(WALLS), k = kit(api, x, z, w, d);
    if (window.CITY_MODELS?.houses) {
      rnd(); // ترتیب عددهای تصادفی مثل قبل بماند
      (window.HOUSE_SPOTS ||= []).push({ x, z, w, d, front });
      k.door(front > 0 ? 0 : Math.PI, 0);
      solid(x, z, w + 0.2, d + 0.2, 7);
      return;
    }
    box(w, h, d, color, x, h / 2, z);
    box(w + 0.2, 0.7, d + 0.2, BRICK, x, 0.35, z);
    for (let f = 1; f < floors; f++) box(w + 0.16, 0.18, d + 0.16, TRIM, x, 0.75 + f * 3, z);
    const street = front > 0 ? 0 : Math.PI;
    for (const side of [0, Math.PI, Math.PI / 2, -Math.PI / 2]) {
      const len = Math.abs(Math.sin(side)) > 0.5 ? d : w, n = Math.max(1, Math.floor((len - 2) / 2.8));
      for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) {
        const u = (i - (n - 1) / 2) * 2.8;
        if (side === street && f === 0 && Math.abs(u) < 2) continue;      // room for the door
        k.window_(side, u, 1.3 + f * 3);
      }
    }
    k.door(street, 0);
    k.roof(h, color);
    solid(x, z, w + 0.2, d + 0.2, h);
    const r = rnd();
    if (r < 0.3) {
      const R = Math.min(w, d) * 0.26;
      add(new THREE.CylinderGeometry(R, R, 0.9, 12), color, x, h + 0.65, z);
      add(new THREE.SphereGeometry(R * 1.05, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), TILE, x, h + 1.1, z);
      add(new THREE.ConeGeometry(0.14, 0.9, 6), GOLD, x, h + 1.5 + R, z);
    } else if (r < 0.55) {                          // windcatcher
      box(2.2, 4.6, 2.2, color, x, h + 2.4, z);
      for (const o of [-0.55, 0, 0.55]) { box(0.28, 2.4, 2.3, WOOD, x + o, h + 3.3, z); box(2.3, 2.4, 0.28, WOOD, x, h + 3.3, z + o); }
      box(2.6, 0.3, 2.6, BRICK, x, h + 4.85, z);
    }
  }

  // خانه‌ی هر بازیکن: حیاط دیواردار با دروازه، حوض و درخت؛ خانه ته حیاط است
  function home(api, x, z, front, index) {
    const { box, add, solid, disc, THREE } = api;
    const color = [0xf0dfb8, 0xe8c9a0, 0xd8e0d0, 0xe9c4b2][index % 4], L = 6.6;
    const at = d => z + front * d;                    // d > 0 goes towards the street
    if (window.CITY_MODELS?.houses) {
      const bz = at(-2.5);
      (window.HOUSE_SPOTS ||= []).push({ x, z: bz, w: 11, d: 8, front });
      kit(api, x, bz, 11, 8).door(front > 0 ? 0 : Math.PI, 0);
      solid(x, bz, 11.2, 8.2, 7);
      return { x, z: at(L + 0.45), sign: 3.9 };
    }
    const wall = (cx, cz, w, d) => {
      box(w, 2.1, d, color, cx, 1.05, cz); box(w + 0.15, 0.22, d + 0.15, BRICK, cx, 2.2, cz); solid(cx, cz, w, d, 2.3);
    };
    wall(x, at(-L), L * 2, 0.35);
    wall(x - L, z, 0.35, L * 2); wall(x + L, z, 0.35, L * 2);
    for (const k of [-1, 1]) {                        // front wall leaves a 3.2 m gateway
      wall(x + k * (L + 1.6) / 2, at(L), L - 1.6, 0.35);
      box(0.7, 3, 0.7, BRICK, x + k * 1.9, 1.5, at(L)); box(0.9, 0.2, 0.9, TILE, x + k * 1.9, 3.1, at(L));
      box(0.12, 1.9, 1.4, WOOD, x + k * 1.62, 0.95, at(L - 0.8));     // the gate stands open
      for (const u of [2.2, 4.6]) { box(0.5, 1.2, 0.5, WOOD, x + k * 4.8, 0.6, at(u)); add(new THREE.ConeGeometry(1, 2.6, 8), 0x3f7a3a, x + k * 4.8, 2.4, at(u)); }
      solid(x + k * 4.8, at(2.2), 0.6, 0.6, 3); solid(x + k * 4.8, at(4.6), 0.6, 0.6, 3);
      box(1.6, 0.14, 4, 0x6f9b55, x + k * 3, 0.12, at(3.6));
    }
    box(3, 0.05, 6.6, 0xd8d0c0, x, 0.06, at(3.4));
    disc(1.2, 0xd8d0c0, x, 0.11, at(3)); disc(0.95, 0x4bb3d6, x, 0.14, at(3));
    // the house itself
    const w = 10.4, d = 5.4, h = 6.6, bz = at(-3.5), k = kit(api, x, bz, w, d), street = front > 0 ? 0 : Math.PI;
    box(w, h, d, color, x, h / 2, bz);
    box(w + 0.2, 0.7, d + 0.2, BRICK, x, 0.35, bz);
    box(w + 0.16, 0.25, d + 0.16, TILE, x, 3.7, bz);
    for (const u of [-3.4, 3.4]) k.window_(street, u, 1.2);
    for (const u of [-3.4, -1.1, 1.1, 3.4]) k.window_(street, u, 4.3);
    for (const side of [Math.PI / 2, -Math.PI / 2]) for (const u of [-1.2, 1.2]) k.window_(side, u, 4.3);
    k.door(street, 0);
    k.roof(h, color);
    solid(x, bz, w + 0.2, d + 0.2, h);
    add(new THREE.CylinderGeometry(1.6, 1.6, 1, 14), color, x, h + 0.7, bz);
    add(new THREE.SphereGeometry(1.72, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), TILE, x, h + 1.2, bz);
    add(new THREE.ConeGeometry(0.16, 1, 8), GOLD, x, h + 3.3, bz);
    return { x, z: at(L + 0.45), sign: 3.9 };          // the name hangs over the gate
  }
  return { house, home };
})();
