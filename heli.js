// هلیکوپتر پلیس: تعقیب مجرم ۴ و ۵ ستاره، و هلیکوپتر کلانتری برای بازیکن پلیس
// شکل هلیکوپتر در heli-model.js است.
window.createHeli = ({ THREE, scene, groundH, colliders, pads, say, announce, crash, hit, shoot }) => {
  const M = window.HELI_MODEL;
  const bytes = (t) => Uint8Array.from(atob(t), (c) => c.charCodeAt(0)).buffer;
  const mats = M.tex.map((src) => {
    const map = new THREE.TextureLoader().load(src);
    map.flipY = false; map.colorSpace = THREE.SRGBColorSpace;
    return new THREE.MeshLambertMaterial({ map, side: THREE.DoubleSide });
  });
  const glass = new THREE.MeshLambertMaterial({ color: 0x14212c, side: THREE.DoubleSide });
  const parts = M.parts.map((p) => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(Float32Array.from(new Int16Array(bytes(p.p)), (v) => v / 1e3), 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(new Uint16Array(bytes(p.u)), 2, true));
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(p.i)), 1));
    geo.computeVertexNormals();
    return { geo, mat: p.t < 0 ? glass : mats[p.t], at: p.at, spin: p.spin };
  });
  function model() {
    const g = new THREE.Group();
    for (const p of parts) {
      const m = new THREE.Mesh(p.geo, p.mat);
      m.position.set(...p.at);
      if (p.spin) g.userData[p.spin === "main" ? "rotor" : "tail"] = m;
      g.add(m);
    }
    scene.add(g); return g;
  }
  const spin = (h, dt) => { h.userData.rotor.rotation.y += dt * 25; h.userData.tail.rotation.x += dt * 40; };
  const park = model(), chasers = new Map(), effects = [];
  const touches = (x, z, r, y) => colliders.some((c) => c.h >= 2 && y < c.h && x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r);
  // اولین نقطه‌ای که دورش دیوار و ساختمان نیست
  const pad = pads.find((p) => !touches(p.x, p.z, 7.5, 1e-3)) || pads[0];
  let broken = 0, cool = 0;
  const effect = (obj, life, grow) => { scene.add(obj); effects.push({ obj, life, grow }); };
  const tracer = (a, b) => effect(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a, b]), new THREE.LineBasicMaterial({ color: 0xffdd55 })), 0.12, 0);
  const boom = (x, y, z) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(1.5, 12, 8), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.85 }));
    m.position.set(x, y + 1.5, z); effect(m, 1, 5);
  };
  park.position.set(pad.x, groundH(pad.x, pad.z), pad.z);
  const btn = (text, css) => {
    const b = document.createElement("button");
    b.textContent = text; b.style.cssText = "display:none;position:fixed;z-index:12;padding:10px 14px;touch-action:none;" + css;
    document.body.appendChild(b); return b;
  };
  const use = btn("", "bottom:150px;right:12px"), up = btn("▲ بالا", "bottom:78px;right:12px;min-width:90px"), down = btn("▼ پایین", "bottom:20px;right:12px;min-width:90px"), gun = btn("شلیک (F)", "bottom:20px;right:118px;min-width:90px;height:100px;background:#a32020");
  let lift = 0, me = null, can = false;
  const hold = (b, v) => { b.onpointerdown = () => lift = v; b.onpointerup = b.onpointercancel = b.onpointerleave = () => lift = 0; };
  hold(up, 1); hold(down, -1);
  let targets = [];
  const fire = () => {
    if (!api.flying || cool > 0) return;
    cool = 0.4;
    const from = new THREE.Vector3(me.x, me.y + 1, me.z), fx = Math.sin(me.yaw), fz = Math.cos(me.yaw);
    let best = null, far = 70;
    for (const w of targets) {
      const dx = w.x - me.x, dz = w.z - me.z, d = Math.hypot(dx, dz);
      if (d < far && (d < 8 || (dx * fx + dz * fz) / d > 0.5)) { best = w; far = d; }
    }
    tracer(from, best ? new THREE.Vector3(best.x, best.y + 1, best.z) : new THREE.Vector3(me.x + fx * 50, groundH(me.x + fx * 50, me.z + fz * 50), me.z + fz * 50));
    if (best) { shoot(best.key); say("تیرت به مجرم خورد"); }
  };
  gun.onpointerdown = (e) => { e.preventDefault(); fire(); };
  addEventListener("keydown", (e) => e.code === "KeyF" && fire());
  const api = {
    flying: false,
    leave() {
      if (!api.flying) return;
      api.flying = false; lift = 0; announce();
    },
    toggle() {
      if (!api.flying) {
        if (!can) return;
        api.flying = true; me.x = park.position.x; me.z = park.position.z; me.y = park.position.y; me.yaw = park.rotation.y; me.vy = 0;
        announce(); say("با ▲ و ▼ (یا Space و Shift) ارتفاع بگیر. برای پیاده شدن فرود بیا");
      } else if (me.y - groundH(me.x, me.z) < 1) api.leave();
      else say("اول فرود بیا");
    },
    fly(dt, P, fwd, side, keys) {
      P.yaw -= side * 1.6 * dt;
      const climb = lift || (keys.Space ? 1 : keys.ShiftLeft || keys.ShiftRight ? -1 : 0);
      const floor = groundH(P.x, P.z), air = P.y - floor > 0.5;
      if (air) { P.x += Math.sin(P.yaw) * fwd * 69.45 * dt; P.z += Math.cos(P.yaw) * fwd * 69.45 * dt; }
      P.y = Math.max(groundH(P.x, P.z), Math.min(90, P.y + climb * 10 * dt));
      P.vy = 0;
      // برخورد ملخ یا بدنه با ساختمان و دیوار
      if (touches(P.x, P.z, 4, P.y)) {
        boom(P.x, P.y, P.z);
        api.leave();
        broken = 30;
        P.y = groundH(P.x, P.z);
        crash();
      }
    },
    // wanted: [{ key, x, y, z }] مجرم‌ها ، pilots: [{ x, y, z, yaw }] بازیکن‌های دیگرِ در حال پرواز
    update(dt, P, police, wanted, pilots) {
      me = P;
      cool -= dt; broken -= dt; targets = wanted.filter((w) => w.key !== "me");
      park.visible = broken <= 0 || pilots.length > 0;
      for (let i = effects.length - 1; i >= 0; i--) {
        const f = effects[i];
        f.obj.scale.addScalar(f.grow * dt);
        if ((f.life -= dt) <= 0) { scene.remove(f.obj); effects.splice(i, 1); }
      }
      const t = performance.now() / 1000;
      const near = Math.hypot(P.x - park.position.x, P.z - park.position.z) < 8 && Math.abs(P.y - park.position.y) < 3;
      can = police && !api.flying && !P.car && !P.ride && !pilots.length && near && broken <= 0;
      use.style.display = can || api.flying ? "block" : "none";
      use.textContent = api.flying ? "پیاده شو (H)" : "سوار هلیکوپتر (H)";
      gun.style.display = up.style.display = down.style.display = api.flying ? "block" : "none";
      const other = pilots[0], at = api.flying ? P : other;
      if (at) { park.position.set(at.x, at.y, at.z); park.rotation.y = at.yaw; }
      else { park.position.set(pad.x, groundH(pad.x, pad.z), pad.z); park.rotation.y = 0; }
      if (at) spin(park, dt);
      const seen = new Set();
      for (const w of wanted) {
        seen.add(w.key);
        let h = chasers.get(w.key);
        if (!h) { h = model(); h.position.set(w.x + 80, w.y + 45, w.z + 80); chasers.set(w.key, h); }
        // بالای سر مجرم حرکت می‌کند و از همان‌جا شلیک می‌کند
        const to = new THREE.Vector3(w.x, w.y + 18, w.z), d = to.sub(h.position), far = d.length();
        if (far) h.position.addScaledVector(d, Math.min(1, 40 * dt / far));
        if (Math.hypot(d.x, d.z) > 1) h.rotation.y = Math.atan2(d.x, d.z);
        h.userData.cool = (h.userData.cool ?? 3) - dt;
        if (h.userData.cool <= 0 && Math.hypot(w.x - h.position.x, w.z - h.position.z) < 10) {
          h.userData.cool = 1.5;
          const good = Math.random() < 0.65, miss = good ? 0 : 3;
          tracer(h.position.clone().setY(h.position.y + 0.8), new THREE.Vector3(w.x + miss, w.y + 1, w.z + miss));
          if (good && w.key === "me") hit();
        }
        spin(h, dt);
      }
      for (const [k, h] of chasers) if (!seen.has(k)) { scene.remove(h); chasers.delete(k); }
    }
  };
  use.onclick = api.toggle;
  addEventListener("keydown", (e) => e.code === "KeyH" && !e.repeat && (can || api.flying) && api.toggle());
  return api;
};
