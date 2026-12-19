import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATIONS, glowTexture, presence } from "./stations";
import { store } from "../store";

// Arc II — exactly 100 crystals: one for every report & integration shipped at Deloitte.
export default function Citadel() {
  const g = useRef();
  const inst = useRef();
  const core = useRef();
  const ringA = useRef();
  const ringB = useRef();
  const c = STATIONS[2].c;
  const N = 100;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const color = useMemo(() => new THREE.Color(), []);
  const seeds = useMemo(
    () =>
      Array.from({ length: N }, (_, i) => {
        const golden = i * 2.39996;
        const r = 2.2 + Math.sqrt(i / N) * 5.2;
        return { a: golden, r, y: -1.8 + (i / N) * 5.5 + Math.random() * 0.6, s: 0.14 + Math.random() * 0.22, sp: 0.2 + Math.random() * 0.5, ph: Math.random() * 10 };
      }),
    []
  );
  const geo = useMemo(() => {
    const gg = new THREE.OctahedronGeometry(1, 0);
    gg.scale(0.55, 1.6, 0.55);
    return gg;
  }, []);
  const glow = glowTexture();
  const built = useRef(0);

  useFrame((s, dt) => {
    const p = presence(store.u, 2, 1.5);
    g.current.visible = p > 0.001;
    if (!g.current.visible) return;
    // crystals "assemble" as you arrive
    built.current = THREE.MathUtils.damp(built.current, presence(store.u, 2, 1.0) > 0.2 ? 1 : 0.0, 1.6, dt);
    const t = s.clock.elapsedTime;
    const pulse = (t * 0.5) % 1;
    seeds.forEach((d, i) => {
      const k = THREE.MathUtils.clamp(built.current * 1.6 - (i / N) * 0.6, 0, 1);
      const a = d.a + t * 0.08 * (i % 2 ? 1 : -1);
      dummy.position.set(Math.cos(a) * d.r, d.y + Math.sin(t * d.sp + d.ph) * 0.25 - (1 - k) * 6, Math.sin(a) * d.r);
      dummy.rotation.set(0, t * d.sp + d.ph, 0.15);
      dummy.scale.setScalar(d.s * k);
      dummy.updateMatrix();
      inst.current.setMatrixAt(i, dummy.matrix);
      const h = (d.y + 2) / 7.5;
      const glowAmt = Math.exp(-Math.pow((h - pulse) * 8, 2));
      color.setHSL(0.44 + h * 0.08, 0.9, 0.45 + glowAmt * 0.35);
      inst.current.setColorAt(i, color);
    });
    inst.current.instanceMatrix.needsUpdate = true;
    if (inst.current.instanceColor) inst.current.instanceColor.needsUpdate = true;
    core.current.scale.y = 1 + Math.sin(t * 2) * 0.05;
    ringA.current.rotation.z = t * 0.4;
    ringB.current.rotation.z = -t * 0.25;
    g.current.rotation.y = store.mouse.x * 0.2;
  });

  return (
    <group ref={g} position={[c[0], c[1] - 0.8, c[2] - 2]}>
      <instancedMesh ref={inst} args={[geo, null, N]}>
        <meshStandardMaterial roughness={0.2} metalness={0.3} emissive="#0b6e50" emissiveIntensity={0.6} />
      </instancedMesh>
      {/* pillar of light */}
      <mesh ref={core} position={[0, 1, 0]}>
        <cylinderGeometry args={[0.35, 0.35, 9, 24, 1, true]} />
        <meshBasicMaterial color="#19f5aa" transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
      </mesh>
      <mesh position={[0, 1, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 9, 8]} />
        <meshBasicMaterial color="#e9fff7" toneMapped={false} />
      </mesh>
      <sprite position={[0, 1, 0]} scale={[10, 14, 1]}>
        <spriteMaterial map={glow} color="#19f5aa" transparent opacity={0.3} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      <group position={[0, -2.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh ref={ringA}>
          <ringGeometry args={[7.6, 7.7, 128, 1, 0, Math.PI * 1.6]} />
          <meshBasicMaterial color="#19f5aa" toneMapped={false} side={THREE.DoubleSide} transparent opacity={0.8} />
        </mesh>
        <mesh ref={ringB}>
          <ringGeometry args={[8.3, 8.34, 128, 1, 0, Math.PI * 1.2]} />
          <meshBasicMaterial color="#62d8ff" toneMapped={false} side={THREE.DoubleSide} transparent opacity={0.6} />
        </mesh>
        <mesh>
          <circleGeometry args={[7.5, 64]} />
          <meshBasicMaterial color="#19f5aa" transparent opacity={0.04} />
        </mesh>
      </group>
    </group>
  );
}
