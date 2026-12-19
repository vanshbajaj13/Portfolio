import * as THREE from "three";

// World anchor for every chapter (same order as data.chapters)
export const STATIONS = [
  { c: [0, 0, 0], shift: -5.5, dist: 15 }, // prologue
  { c: [-16, 1, -55], shift: -6, dist: 15 }, // academy
  { c: [16, -1, -110], shift: 6, dist: 15 }, // awakening
  { c: [4, 3, -150], shift: 0, dist: 17 }, // missions
  { c: [-14, 2, -195], shift: 0, dist: 15 }, // seals
  { c: [14, 0, -245], shift: -5, dist: 17 }, // new world
  { c: [0, 3, -295], shift: 6, dist: 15 }, // arsenal
  { c: [0, 6, -350], shift: 0, dist: 18 }, // epilogue
];

export const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

export function buildCameraCurves(mobile) {
  const pos = [];
  const look = [];
  STATIONS.forEach((s, i) => {
    const shift = mobile ? 0 : s.shift;
    const dist = mobile ? s.dist + 7 : s.dist;
    const lift = mobile ? 0.2 : 1.2;
    pos.push(new THREE.Vector3(s.c[0] + shift, s.c[1] + lift, s.c[2] + dist));
    look.push(new THREE.Vector3(s.c[0] + shift, s.c[1] + (mobile ? (i === 0 ? -1 : -4.5) : 0), s.c[2]));
  });
  return {
    pos: new THREE.CatmullRomCurve3(pos, false, "centripetal"),
    look: new THREE.CatmullRomCurve3(look, false, "centripetal"),
  };
}

let _glow;
export function glowTexture() {
  if (_glow) return _glow;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d");
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.45)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  _glow = new THREE.CanvasTexture(c);
  return _glow;
}

// how "present" a station is (1 when camera sits on it, 0 when far)
export function presence(u, i, width = 0.9) {
  return Math.max(0, 1 - Math.abs(u - i) / width);
}
