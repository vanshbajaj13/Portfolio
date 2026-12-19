import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import * as THREE from "three";
import { STATIONS, glowTexture, presence } from "./stations";
import { store } from "../store";

// Arc IV — the integration hub. Workday at the core; data packets fly between the platforms I connect.
const NODES = {
  workday: { p: [0, 0, 0], label: "Workday", col: "#19f5aa", r: 1.1 },
  servicenow: { p: [5.2, 2.6, -1], label: "ServiceNow", col: "#62d8ff", r: 0.55 },
  adp: { p: [-5.4, 1.8, 0.5], label: "ADP", col: "#ff7a8a", r: 0.55 },
  cornerstone: { p: [-4.2, -2.9, -1], label: "Cornerstone", col: "#f6edbd", r: 0.55 },
  teams: { p: [4.6, -2.6, 1], label: "MS Teams", col: "#b69cff", r: 0.55 },
  more: { p: [0.4, 4.4, -2.5], label: "+ more", col: "#ffffff", r: 0.32 },
};
// [from, to, groups that light it up (UI link index)]
const EDGES = [
  ["workday", "servicenow", [0, 2]],
  ["cornerstone", "teams", [1]],
  ["workday", "more", [2]],
  ["adp", "workday", [2]],
  ["cornerstone", "workday", [2]],
  ["workday", "teams", []],
];

function Edge({ from, to, groups, idx }) {
  const a = new THREE.Vector3(...NODES[from].p);
  const b = new THREE.Vector3(...NODES[to].p);
  const curve = useMemo(() => {
    const mid = a.clone().add(b).multiplyScalar(0.5);
    mid.z += 2.2;
    mid.y += idx % 2 ? 1 : -1;
    return new THREE.QuadraticBezierCurve3(a, mid, b);
    // eslint-disable-next-line
  }, []);
  const geo = useMemo(() => new THREE.TubeGeometry(curve, 64, 0.025, 6, false), [curve]);
  const mat = useRef();
  const packets = useRef([]);
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const on = store.activeLink === -1 ? 0.5 : groups.includes(store.activeLink) ? 1 : 0.08;
    mat.current.opacity = THREE.MathUtils.damp(mat.current.opacity, on * 0.9, 5, dt);
    packets.current.forEach((p, i) => {
      if (!p) return;
      const k = (t * (0.25 + on * 0.35) + i / 3 + idx * 0.17) % 1;
      curve.getPoint(k, p.position);
      p.scale.setScalar(0.6 + on * 0.8);
      p.material.opacity = on;
    });
  });
  return (
    <group>
      <mesh geometry={geo}>
        <meshBasicMaterial ref={mat} color={NODES[to].col} transparent opacity={0.45} toneMapped={false} depthWrite={false} />
      </mesh>
      {[0, 1, 2].map((i) => (
        <mesh key={i} ref={(el) => (packets.current[i] = el)}>
          <sphereGeometry args={[0.09, 10, 10]} />
          <meshBasicMaterial color="#ffffff" transparent toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

export default function Hub() {
  const g = useRef();
  const core = useRef();
  const shell = useRef();
  const c = STATIONS[5].c;
  const glow = glowTexture();
  useFrame((s, dt) => {
    const p = presence(store.u, 5, 1.3);
    g.current.visible = p > 0.001;
    document.documentElement.style.setProperty("--hub", presence(store.u, 5, 0.6).toFixed(3));
    if (!g.current.visible) return;
    const t = s.clock.elapsedTime;
    shell.current.rotation.y = t * 0.2;
    shell.current.rotation.x = t * 0.13;
    core.current.scale.setScalar(1 + Math.sin(t * 2.4) * 0.06);
    g.current.rotation.y = THREE.MathUtils.damp(g.current.rotation.y, store.mouse.x * 0.35, 3, dt);
    g.current.rotation.x = THREE.MathUtils.damp(g.current.rotation.x, -store.mouse.y * 0.2, 3, dt);
  });
  return (
    <group ref={g} position={c}>
      <mesh ref={core}>
        <sphereGeometry args={[0.75, 32, 32]} />
        <meshBasicMaterial color="#19f5aa" toneMapped={false} />
      </mesh>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#19f5aa" wireframe transparent opacity={0.55} toneMapped={false} />
      </mesh>
      <sprite scale={[9, 9, 1]}>
        <spriteMaterial map={glow} color="#19f5aa" transparent opacity={0.4} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {Object.entries(NODES)
        .filter(([k]) => k !== "workday")
        .map(([k, n]) => (
          <group key={k} position={n.p}>
            <mesh>
              <octahedronGeometry args={[n.r, 0]} />
              <meshStandardMaterial color={n.col} emissive={n.col} emissiveIntensity={1.1} flatShading />
            </mesh>
            <sprite scale={[3, 3, 1]}>
              <spriteMaterial map={glow} color={n.col} transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
            </sprite>
          </group>
        ))}
      {Object.entries(NODES).map(([k, n]) => (
        <Html key={"l" + k} position={[n.p[0], n.p[1] - n.r - 0.55, n.p[2]]} center zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
          <div className="hub-label" style={{ "--c": n.col }}>{n.label}</div>
        </Html>
      ))}
      {EDGES.map((e, i) => (
        <Edge key={i} from={e[0]} to={e[1]} groups={e[2]} idx={i} />
      ))}
    </group>
  );
}
