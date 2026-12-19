import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATIONS, presence } from "./stations";
import { store } from "../store";
import { missions } from "../data";

// Missions — a giant mission compass. Each orb is a mission; hovering a card in the UI lights its orb.
const RANK_COL = { S: "#ff5577", A: "#19f5aa", B: "#62d8ff" };

export default function MissionSeal() {
  const g = useRef();
  const dial = useRef();
  const orbs = useRef([]);
  const c = STATIONS[3].c;
  const ticks = useMemo(() => {
    const pts = [];
    for (let i = 0; i < 120; i++) {
      const a = (i / 120) * Math.PI * 2;
      const r1 = 9.2;
      const r2 = i % 10 === 0 ? 10.2 : 9.6;
      pts.push(Math.cos(a) * r1, Math.sin(a) * r1, 0, Math.cos(a) * r2, Math.sin(a) * r2, 0);
    }
    const gg = new THREE.BufferGeometry();
    gg.setAttribute("position", new THREE.Float32BufferAttribute(pts, 3));
    return gg;
  }, []);
  useFrame((s, dt) => {
    const p = presence(store.u, 3, 1.4);
    g.current.visible = p > 0.001;
    if (!g.current.visible) return;
    const t = s.clock.elapsedTime;
    dial.current.rotation.z = t * 0.05;
    orbs.current.forEach((o, i) => {
      if (!o) return;
      const a = (i / missions.length) * Math.PI * 2 + t * 0.12;
      o.position.set(Math.cos(a) * 6, Math.sin(a) * 6, Math.sin(t + i) * 0.5);
      const active = store.activeMission === i;
      const target = active ? 1.9 : 1;
      o.scale.setScalar(THREE.MathUtils.damp(o.scale.x, target, 6, dt));
    });
  });
  return (
    <group ref={g} position={[c[0], c[1], c[2] - 8]}>
      <group ref={dial}>
        <lineSegments geometry={ticks}>
          <lineBasicMaterial color="#19f5aa" transparent opacity={0.55} />
        </lineSegments>
        <mesh>
          <ringGeometry args={[6.9, 7.0, 160]} />
          <meshBasicMaterial color="#f6edbd" transparent opacity={0.5} toneMapped={false} />
        </mesh>
        <mesh>
          <ringGeometry args={[3.0, 3.05, 6]} />
          <meshBasicMaterial color="#19f5aa" toneMapped={false} />
        </mesh>
        <mesh rotation={[0, 0, Math.PI / 6]}>
          <ringGeometry args={[3.0, 3.05, 6]} />
          <meshBasicMaterial color="#62d8ff" toneMapped={false} />
        </mesh>
      </group>
      {missions.map((m, i) => (
        <mesh key={m.id} ref={(el) => (orbs.current[i] = el)}>
          <icosahedronGeometry args={[0.55, 1]} />
          <meshBasicMaterial color={RANK_COL[m.rank]} toneMapped={false} wireframe={i % 2 === 1} />
        </mesh>
      ))}
    </group>
  );
}
