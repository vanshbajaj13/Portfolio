import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export default function Stars({ count = 3000 }) {
  const mat = useRef();
  const geo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const p = new Float32Array(count * 3);
    const s = new Float32Array(count);
    const c = new Float32Array(count * 3);
    const palette = [new THREE.Color("#ffffff"), new THREE.Color("#f6edbd"), new THREE.Color("#19f5aa"), new THREE.Color("#b69cff")];
    for (let i = 0; i < count; i++) {
      // a hollow tube around the journey so stars never block the content
      const a = Math.random() * Math.PI * 2;
      const r = 45 + Math.random() * 70;
      p[i * 3] = Math.cos(a) * r;
      p[i * 3 + 1] = Math.sin(a) * r * 0.7 + 10;
      p[i * 3 + 2] = 60 - Math.random() * 480;
      s[i] = Math.random();
      const col = palette[Math.random() < 0.75 ? 0 : 1 + Math.floor(Math.random() * 3)];
      c.set([col.r, col.g, col.b], i * 3);
    }
    g.setAttribute("position", new THREE.BufferAttribute(p, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(s, 1));
    g.setAttribute("color", new THREE.BufferAttribute(c, 3));
    return g;
  }, [count]);

  useFrame((st) => {
    if (mat.current) mat.current.uniforms.uTime.value = st.clock.elapsedTime;
  });

  return (
    <points geometry={geo} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        vertexColors
        blending={THREE.AdditiveBlending}
        uniforms={{ uTime: { value: 0 } }}
        vertexShader={`
          attribute float aSeed; uniform float uTime; varying float vA; varying vec3 vC;
          void main(){
            vec4 mv = modelViewMatrix * vec4(position,1.0);
            float tw = 0.55 + 0.45*sin(uTime*(0.8+aSeed*2.0) + aSeed*40.0);
            vA = tw; vC = color;
            gl_PointSize = (1.2 + aSeed*2.6) * tw * (160.0 / -mv.z);
            gl_Position = projectionMatrix * mv;
          }`}
        fragmentShader={`
          varying float vA; varying vec3 vC;
          void main(){
            float d = length(gl_PointCoord-0.5);
            float a = smoothstep(0.5,0.0,d);
            gl_FragColor = vec4(vC, a*vA);
          }`}
      />
    </points>
  );
}
