import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATIONS, glowTexture, presence } from "./stations";
import { store } from "../store";
import { moonVert, moonFrag } from "./HeroMoon";

// Epilogue — the warm moon from my old contact page, now over a still lake with lanterns rising.
const waterFrag = `
  uniform float uTime; uniform float uMx; varying vec2 vUv;
  void main(){
    vec2 uv = vUv;
    float path = exp(-pow((uv.x-uMx)*7.0,2.0)) * smoothstep(0.0,1.0,uv.y);
    float ripple = 0.5+0.5*sin(uv.y*220.0 - uTime*1.6 + sin(uv.x*30.0+uTime)*2.0);
    vec3 moon = vec3(0.96,0.93,0.74);
    vec3 base = vec3(0.07,0.07,0.1);
    vec3 col = base + moon * path * (0.12 + ripple*0.22);
    float fade = smoothstep(0.0,0.25,uv.y)*smoothstep(1.0,0.7,uv.y);
    gl_FragColor = vec4(col, 0.92*fade + path*0.1);
  }`;

export default function FinalMoon() {
  const g = useRef();
  const water = useRef();
  const lant = useRef();
  const c = STATIONS[7].c;
  const glow = glowTexture();
  const uniforms = useMemo(
    () => ({ uRim: { value: new THREE.Color("#fff6cf") }, uBody: { value: new THREE.Color("#f6edbd") }, uTime: { value: 0 }, uPow: { value: 3.0 } }),
    []
  );
  const N = store.mobile ? 30 : 70;
  const seeds = useMemo(() => Array.from({ length: N }, () => [(Math.random() - 0.5) * 40, Math.random() * 16, -Math.random() * 22 + 4, Math.random() * 10, 0.4 + Math.random() * 0.5]), [N]);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((s) => {
    const p = presence(store.u, 7, 0.95);
    g.current.visible = p > 0.001;
    if (!g.current.visible) return;
    const t = s.clock.elapsedTime;
    water.current.uniforms.uTime.value = t;
    seeds.forEach((d, i) => {
      dummy.position.set(d[0] + Math.sin(t * 0.4 + d[3]) * 0.5, ((d[1] + t * d[4] * 0.6) % 18) - 3, d[2]);
      dummy.rotation.y = t * 0.3 + d[3];
      dummy.scale.set(0.12, 0.17, 0.12);
      dummy.updateMatrix();
      lant.current.setMatrixAt(i, dummy.matrix);
    });
    lant.current.instanceMatrix.needsUpdate = true;
  });
  return (
    <group ref={g} position={c}>
      <group position={[store.mobile ? -6 : -24, store.mobile ? 18 : 11, -36]}>
        <mesh>
          <sphereGeometry args={[7, 64, 64]} />
          <shaderMaterial vertexShader={moonVert} fragmentShader={moonFrag} uniforms={uniforms} fog={false} />
        </mesh>
        <sprite scale={[34, 34, 1]}>
          <spriteMaterial map={glow} color="#f6edbd" transparent opacity={0.55} depthWrite={false} blending={THREE.AdditiveBlending} fog={false} />
        </sprite>
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -7, -14]}>
        <planeGeometry args={[90, 50]} />
        <shaderMaterial
          ref={water}
          transparent
          depthWrite={false}
          uniforms={{ uTime: { value: 0 }, uMx: { value: 0.5 + (store.mobile ? -6 : -24) / 90 } }}
          vertexShader={`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);} `}
          fragmentShader={waterFrag}
        />
      </mesh>
      <instancedMesh ref={lant} args={[null, null, N]}>
        <cylinderGeometry args={[0.8, 1, 1.4, 8]} />
        <meshBasicMaterial color="#ffad5c" />
      </instancedMesh>
    </group>
  );
}
