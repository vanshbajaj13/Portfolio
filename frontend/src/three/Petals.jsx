import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { store } from "../store";

// Sakura petals that always drift around the traveller. Click = a gust of wind.
export default function Petals({ count = 200 }) {
  const mesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(0, 0);
    s.bezierCurveTo(0.18, 0.1, 0.22, 0.32, 0.08, 0.42);
    s.lineTo(0, 0.36);
    s.lineTo(-0.08, 0.42);
    s.bezierCurveTo(-0.22, 0.32, -0.18, 0.1, 0, 0);
    const g = new THREE.ShapeGeometry(s, 6);
    g.translate(0, -0.2, 0);
    return g;
  }, []);
  const data = useMemo(
    () =>
      Array.from({ length: count }, () => ({
        o: new THREE.Vector3((Math.random() - 0.5) * 34, (Math.random() - 0.5) * 22, -Math.random() * 34 + 6),
        v: new THREE.Vector3(-0.3 - Math.random() * 0.6, -0.4 - Math.random() * 0.5, 0.15 * (Math.random() - 0.5)),
        r: new THREE.Vector3(Math.random() * 6, Math.random() * 6, Math.random() * 6),
        rs: 0.6 + Math.random() * 1.8,
        s: 0.45 + Math.random() * 0.7,
        ph: Math.random() * 100,
      })),
    [count]
  );
  const colors = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const pal = ["#ffc4d6", "#ff9ab8", "#ffe1ea", "#19f5aa"];
    for (let i = 0; i < count; i++) {
      const c = new THREE.Color(pal[Math.random() < 0.85 ? Math.floor(Math.random() * 3) : 3]);
      arr.set([c.r, c.g, c.b], i * 3);
    }
    return arr;
  }, [count]);
  const gust = useRef(0);
  const lastBurst = useRef(0);
  const wind = useRef(0);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    if (store.burst !== lastBurst.current) {
      lastBurst.current = store.burst;
      gust.current = 1;
    }
    gust.current = Math.max(0, gust.current - d * 0.8);
    wind.current += d * (1 + gust.current * 9);
    const cam = state.camera.position;
    const t = state.clock.elapsedTime;
    const W = 34, H = 22, D = 34;
    for (let i = 0; i < data.length; i++) {
      const p = data[i];
      let x = p.o.x + p.v.x * wind.current * 2 + Math.sin(t * 0.7 + p.ph) * 0.8;
      let y = p.o.y + p.v.y * wind.current * 2;
      let z = p.o.z + p.v.z * wind.current * 2;
      x = (((x % W) + W * 1.5) % W) - W / 2;
      y = (((y % H) + H * 1.5) % H) - H / 2;
      z = (((z % D) + D) % D) - D + 6;
      dummy.position.set(cam.x + x, cam.y + y, cam.z + z - 6);
      dummy.rotation.set(p.r.x + t * p.rs, p.r.y + t * p.rs * 0.7, p.r.z + t * 0.3);
      dummy.scale.setScalar(p.s);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[geo, null, count]} frustumCulled={false}>
      <instancedBufferAttribute attach="instanceColor" args={[colors, 3]} />
      <meshBasicMaterial side={THREE.DoubleSide} transparent opacity={0.85} toneMapped={false} fog={false} />
    </instancedMesh>
  );
}
