import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { store } from "../store";
import { glowTexture, presence } from "./stations";

// Prologue: a mint-rimmed moon wrapped in the three spinning rings from my very first portfolio loader.
export const moonFrag = `
  uniform vec3 uRim; uniform vec3 uBody; uniform float uTime; uniform float uPow;
  varying vec3 vN; varying vec3 vV; varying vec3 vP;
  float hash(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
  float noise(vec3 p){ vec3 i=floor(p); vec3 f=fract(p); f=f*f*(3.0-2.0*f);
    return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
               mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z); }
  void main(){
    float fr = pow(1.0 - max(dot(normalize(vN), normalize(vV)),0.0), uPow);
    float n = noise(vP*1.6)*0.6 + noise(vP*4.0)*0.3 + noise(vP*9.0)*0.1;
    float crater = smoothstep(0.55,0.75,n);
    vec3 body = uBody * (0.75 + n*0.5) - crater*0.08;
    vec3 col = body + uRim * fr * 2.2;
    gl_FragColor = vec4(col,1.0);
  }`;
export const moonVert = `
  varying vec3 vN; varying vec3 vV; varying vec3 vP;
  void main(){
    vP = position;
    vec4 mv = modelViewMatrix*vec4(position,1.0);
    vN = normalMatrix*normal; vV = -mv.xyz;
    gl_Position = projectionMatrix*mv;
  }`;

export default function HeroMoon() {
  const group = useRef();
  const rings = useRef([]);
  const moon = useRef();
  const glow = glowTexture();
  const uniforms = useMemo(
    () => ({ uRim: { value: new THREE.Color("#19f5aa") }, uBody: { value: new THREE.Color("#2a2a3a") }, uTime: { value: 0 }, uPow: { value: 2.4 } }),
    []
  );
  const ringDefs = [
    [35, -45, 0],
    [50, 10, 0],
    [35, 55, 0],
  ];
  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    const p = presence(store.u, 0, 1.2);
    group.current.visible = p > 0.001;
    rings.current.forEach((r, i) => {
      if (!r) return;
      r.rotation.z += dt * (0.6 + i * 0.15);
    });
    moon.current.rotation.y = t * 0.05;
    group.current.position.y = Math.sin(t * 0.6) * 0.25;
    const sc = 0.85 + p * 0.15;
    group.current.scale.setScalar(sc);
  });
  return (
    <group position={store.mobile ? [2.5, 4.2, -9] : [1.5, 0.6, -4]}>
      <group ref={group}>
        <mesh ref={moon}>
          <sphereGeometry args={[3, 96, 96]} />
          <shaderMaterial vertexShader={moonVert} fragmentShader={moonFrag} uniforms={uniforms} />
        </mesh>
        <sprite scale={[14, 14, 1]}>
          <spriteMaterial map={glow} color="#19f5aa" transparent opacity={0.35} depthWrite={false} blending={THREE.AdditiveBlending} />
        </sprite>
        {ringDefs.map((r, i) => (
          <group key={i} rotation={[THREE.MathUtils.degToRad(r[0]), THREE.MathUtils.degToRad(r[1]), 0]}>
            <mesh ref={(el) => (rings.current[i] = el)}>
              <torusGeometry args={[4.2 + i * 0.35, 0.018, 8, 200, Math.PI * 1.35]} />
              <meshBasicMaterial color={i === 1 ? "#ffffff" : "#19f5aa"} toneMapped={false} />
            </mesh>
          </group>
        ))}
        {/* orbiting sparks */}
        <Sparks />
      </group>
    </group>
  );
}

function Sparks() {
  const ref = useRef();
  const geo = useMemo(() => {
    const n = 260;
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 4.8 + Math.random() * 2.2;
      p.set([Math.cos(a) * r, (Math.random() - 0.5) * 0.6, Math.sin(a) * r], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    return g;
  }, []);
  useFrame((s, dt) => (ref.current.rotation.y += dt * 0.15));
  return (
    <points ref={ref} geometry={geo} rotation={[0.35, 0, 0.2]}>
      <pointsMaterial size={0.06} color="#bfffe8" transparent opacity={0.9} sizeAttenuation depthWrite={false} toneMapped={false} />
    </points>
  );
}
