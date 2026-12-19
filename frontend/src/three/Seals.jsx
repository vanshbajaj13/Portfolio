import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATIONS, glowTexture, presence } from "./stations";
import { store } from "../store";

// Arc III — two seals (certifications). They spin up and lock together as you arrive.
function Seal({ color, x, dir }) {
  const a = useRef();
  const b = useRef();
  const c = useRef();
  const core = useRef();
  const glow = glowTexture();
  useFrame((s, dt) => {
    const p = presence(store.u, 4, 0.9);
    const t = s.clock.elapsedTime;
    const spin = 0.3 + p * 1.6;
    a.current.rotation.x += dt * spin * dir;
    b.current.rotation.y += dt * spin * 0.8;
    c.current.rotation.z += dt * spin * 0.6 * dir;
    core.current.rotation.y = t;
    core.current.rotation.x = t * 0.6;
    const sc = 0.7 + p * 0.5;
    core.current.scale.setScalar(sc);
  });
  return (
    <group position={[x, 0, 0]}>
      <mesh ref={a}>
        <torusGeometry args={[2.6, 0.05, 12, 160]} />
        <meshBasicMaterial color={color} toneMapped={false} />
      </mesh>
      <mesh ref={b}>
        <torusGeometry args={[2.2, 0.04, 12, 160]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <mesh ref={c}>
        <torusGeometry args={[3.0, 0.02, 8, 160]} />
        <meshBasicMaterial color={color} toneMapped={false} transparent opacity={0.6} />
      </mesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={1.4} flatShading />
      </mesh>
      <sprite scale={[8, 8, 1]}>
        <spriteMaterial map={glow} color={color} transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
    </group>
  );
}

export default function Seals() {
  const g = useRef();
  const c = STATIONS[4].c;
  useFrame((s) => {
    const p = presence(store.u, 4, 1.4);
    g.current.visible = p > 0.001;
    // the seals slide together when fully "unlocked"
    const k = presence(store.u, 4, 0.6);
    g.current.children[0].position.x = -4.6 + k * 1.4;
    g.current.children[1].position.x = 4.6 - k * 1.4;
    g.current.position.y = c[1] - 0.6 + Math.sin(s.clock.elapsedTime * 0.7) * 0.2;
  });
  return (
    <group ref={g} position={[c[0], c[1] - 0.6, c[2] - 3]} scale={0.82}>
      <Seal color="#19f5aa" x={-4.6} dir={1} />
      <Seal color="#b69cff" x={4.6} dir={-1} />
    </group>
  );
}
