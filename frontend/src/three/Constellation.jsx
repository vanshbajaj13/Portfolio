import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATIONS, presence } from "./stations";
import { store } from "../store";
import { arsenal } from "../data";

// Arsenal — every skill is a star; each element (skill group) forms its own constellation.
export default function Constellation() {
  const g = useRef();
  const inst = useRef();
  const lines = useRef([]);
  const c = STATIONS[6].c;
  const nodes = useMemo(() => {
    const all = [];
    arsenal.forEach((grp, gi) => grp.skills.forEach((s) => all.push({ gi, s, col: new THREE.Color(grp.color) })));
    const N = all.length;
    all.forEach((n, i) => {
      // fibonacci sphere, grouped so constellations stay compact
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * 2.39996;
      n.p = new THREE.Vector3(Math.cos(th) * r, y, Math.sin(th) * r).multiplyScalar(4.6);
    });
    return all;
  }, []);
  const groupLines = useMemo(
    () =>
      arsenal.map((grp, gi) => {
        const pts = nodes.filter((n) => n.gi === gi).map((n) => n.p);
        const arr = [];
        for (let i = 0; i < pts.length; i++) {
          // connect each star to its nearest neighbour in the same group (+ chain)
          if (i > 0) arr.push(pts[i - 1].x, pts[i - 1].y, pts[i - 1].z, pts[i].x, pts[i].y, pts[i].z);
        }
        const gg = new THREE.BufferGeometry();
        gg.setAttribute("position", new THREE.Float32BufferAttribute(arr, 3));
        return { gg, col: grp.color };
      }),
    [nodes]
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colTmp = useMemo(() => new THREE.Color(), []);
  useFrame((s, dt) => {
    const p = presence(store.u, 6, 1.3);
    g.current.visible = p > 0.001;
    if (!g.current.visible) return;
    const t = s.clock.elapsedTime;
    g.current.rotation.y += dt * 0.12 + store.mouse.x * dt * 0.5;
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, store.mouse.y * 0.4, 3, dt);
    nodes.forEach((n, i) => {
      const active = store.activeGroup === -1 || store.activeGroup === n.gi;
      dummy.position.copy(n.p);
      const sc = (active ? 0.16 : 0.07) * (1 + Math.sin(t * 2 + i) * 0.15) * (store.activeGroup === n.gi ? 1.6 : 1);
      dummy.scale.setScalar(sc);
      dummy.updateMatrix();
      inst.current.setMatrixAt(i, dummy.matrix);
      colTmp.copy(n.col).multiplyScalar(active ? 1.6 : 0.35);
      inst.current.setColorAt(i, colTmp);
    });
    inst.current.instanceMatrix.needsUpdate = true;
    inst.current.instanceColor.needsUpdate = true;
    lines.current.forEach((l, gi) => {
      if (!l) return;
      const on = store.activeGroup === -1 ? 0.35 : store.activeGroup === gi ? 1 : 0.05;
      l.material.opacity = THREE.MathUtils.damp(l.material.opacity, on, 6, dt);
    });
  });
  return (
    <group position={[c[0], c[1], c[2]]}>
      <group ref={g}>
        <instancedMesh ref={inst} args={[null, null, nodes.length]}>
          <sphereGeometry args={[1, 14, 14]} />
          <meshBasicMaterial toneMapped={false} />
        </instancedMesh>
        {groupLines.map((l, i) => (
          <lineSegments key={i} ref={(el) => (lines.current[i] = el)} geometry={l.gg}>
            <lineBasicMaterial color={l.col} transparent opacity={0.35} toneMapped={false} />
          </lineSegments>
        ))}
        <mesh>
          <sphereGeometry args={[4.6, 32, 32]} />
          <meshBasicMaterial color="#19f5aa" wireframe transparent opacity={0.04} />
        </mesh>
      </group>
    </group>
  );
}
