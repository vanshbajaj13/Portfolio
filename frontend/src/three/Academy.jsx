import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { STATIONS, glowTexture, presence } from "./stations";
import { academy } from "../data";
import { store } from "../store";

// Arc I — a floating island with a torii gate; my college projects orbit around it like memories.
function Torii() {
  const red = "#e8455f";
  const dark = "#1d1b26";
  return (
    <group>
      {[-1.6, 1.6].map((x) => (
        <mesh key={x} position={[x, 1.7, 0]}>
          <cylinderGeometry args={[0.17, 0.21, 3.8, 16]} />
          <meshStandardMaterial color={red} emissive={red} emissiveIntensity={0.35} roughness={0.5} />
        </mesh>
      ))}
      {/* kasagi (top beam, curved feel via two pieces) */}
      <mesh position={[0, 3.85, 0]}>
        <boxGeometry args={[4.9, 0.28, 0.45]} />
        <meshStandardMaterial color={dark} roughness={0.6} />
      </mesh>
      <mesh position={[0, 3.58, 0]}>
        <boxGeometry args={[4.4, 0.24, 0.38]} />
        <meshStandardMaterial color={red} emissive={red} emissiveIntensity={0.35} />
      </mesh>
      {[-2.55, 2.55].map((x, i) => (
        <mesh key={x} position={[x, 3.98, 0]} rotation={[0, 0, i ? 0.18 : -0.18]}>
          <boxGeometry args={[0.6, 0.2, 0.45]} />
          <meshStandardMaterial color={dark} />
        </mesh>
      ))}
      {/* nuki */}
      <mesh position={[0, 2.85, 0]}>
        <boxGeometry args={[3.9, 0.18, 0.26]} />
        <meshStandardMaterial color={red} emissive={red} emissiveIntensity={0.35} />
      </mesh>
      {/* gakuzuka plaque */}
      <mesh position={[0, 3.22, 0.16]}>
        <boxGeometry args={[0.5, 0.55, 0.06]} />
        <meshStandardMaterial color="#f6edbd" emissive="#f6edbd" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

function Island() {
  const geo = useMemo(() => {
    const g = new THREE.ConeGeometry(4.2, 4.2, 9, 3);
    g.rotateX(Math.PI);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      pos.setX(i, pos.getX(i) * (0.85 + Math.random() * 0.3));
      pos.setZ(i, pos.getZ(i) * (0.85 + Math.random() * 0.3));
    }
    g.computeVertexNormals();
    return g;
  }, []);
  return (
    <group position={[0, -2.1, 0]}>
      <mesh geometry={geo}>
        <meshStandardMaterial color="#2c2a3a" flatShading roughness={0.9} />
      </mesh>
      <mesh position={[0, 2.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.1, 9]} />
        <meshStandardMaterial color="#1f5e4c" emissive="#19f5aa" emissiveIntensity={0.08} flatShading />
      </mesh>
    </group>
  );
}

function Shard({ q, i, total }) {
  const tex = useTexture(q.image);
  tex.colorSpace = THREE.SRGBColorSpace;
  const ref = useRef();
  const frame = useRef();
  const [hover, setHover] = useState(false);
  const base = (i / total) * Math.PI * 2;
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime * 0.18 + base;
    const r = 7.4;
    ref.current.position.set(Math.cos(t) * r, 1.6 + Math.sin(t * 2 + i) * 0.5, Math.sin(t) * r);
    ref.current.lookAt(s.camera.position);
    const target = hover ? 1.25 : 1;
    ref.current.scale.lerp(new THREE.Vector3(target, target, target), 0.12);
    frame.current.material.opacity = THREE.MathUtils.lerp(frame.current.material.opacity, hover ? 1 : 0.45, 0.1);
  });
  return (
    <group
      ref={ref}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHover(true);
        document.body.classList.add("hovering");
      }}
      onPointerOut={() => {
        setHover(false);
        document.body.classList.remove("hovering");
      }}
      onClick={() => window.open(q.live, "_blank", "noopener")}
    >
      <mesh ref={frame} position={[0, 0, -0.02]}>
        <planeGeometry args={[2.75, 1.62]} />
        <meshBasicMaterial color="#19f5aa" transparent opacity={0.45} toneMapped={false} />
      </mesh>
      <mesh>
        <planeGeometry args={[2.66, 1.5]} />
        <meshBasicMaterial map={tex} toneMapped={false} />
      </mesh>
    </group>
  );
}

function Lanterns() {
  const ref = useRef();
  const n = 26;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const seeds = useMemo(() => Array.from({ length: n }, () => [(Math.random() - 0.5) * 22, Math.random() * 8, (Math.random() - 0.5) * 16, Math.random() * 10]), []);
  useFrame((s) => {
    const t = s.clock.elapsedTime;
    seeds.forEach((p, i) => {
      dummy.position.set(p[0] + Math.sin(t * 0.3 + p[3]) * 0.6, ((p[1] + t * 0.35) % 10) - 2, p[2]);
      dummy.scale.setScalar(0.07 + (i % 3) * 0.03);
      dummy.updateMatrix();
      ref.current.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <instancedMesh ref={ref} args={[null, null, n]}>
      <sphereGeometry args={[1, 10, 10]} />
      <meshBasicMaterial color="#ffc27a" />
    </instancedMesh>
  );
}

export default function Academy() {
  const g = useRef();
  const c = STATIONS[1].c;
  const glow = glowTexture();
  useFrame((s) => {
    const p = presence(store.u, 1, 1.0);
    g.current.visible = p > 0.001;
    g.current.position.y = c[1] + Math.sin(s.clock.elapsedTime * 0.5) * 0.3;
    g.current.rotation.y = -0.35 + store.mouse.x * 0.15;
  });
  return (
    <group ref={g} position={c}>
      <Island />
      <Torii />
      <sprite position={[0, 2.4, -0.6]} scale={[9, 9, 1]}>
        <spriteMaterial map={glow} color="#ff7a8a" transparent opacity={0.25} depthWrite={false} blending={THREE.AdditiveBlending} />
      </sprite>
      {academy.sideQuests.map((q, i) => (
        <Shard key={q.title} q={q} i={i} total={academy.sideQuests.length} />
      ))}
      <Lanterns />
    </group>
  );
}
