import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { STATIONS } from "./stations";
import { store } from "../store";

// The "breath" that connects every chapter: a flowing water/wind ribbon winding through the whole journey.
const vert = `
  varying vec2 vUv;
  void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const frag = `
  uniform float uTime; uniform float uProg; uniform vec3 uA; uniform vec3 uB; uniform float uSpeed;
  varying vec2 vUv;
  void main(){
    float x = vUv.x;
    float flow = fract(x*60.0 - uTime*uSpeed);
    float dash = smoothstep(0.0,0.15,flow)*smoothstep(1.0,0.55,flow);
    float edge = pow(sin(vUv.y*3.14159),2.0);
    vec3 col = mix(uA,uB, 0.5+0.5*sin(x*40.0 + uTime));
    // travelled part glows stronger
    float lit = smoothstep(uProg+0.02, uProg-0.02, x);
    float a = (0.18 + dash*0.75) * edge * (0.35 + lit*0.65);
    gl_FragColor = vec4(col*(1.0+dash*1.5), a);
  }`;

function Ribbon({ curve, radius, a, b, speed, segs }) {
  const mat = useRef();
  const geo = useMemo(() => new THREE.TubeGeometry(curve, segs, radius, 8, false), [curve, radius, segs]);
  useFrame((s) => {
    if (!mat.current) return;
    mat.current.uniforms.uTime.value = s.clock.elapsedTime;
    mat.current.uniforms.uProg.value = THREE.MathUtils.lerp(mat.current.uniforms.uProg.value, store.u / (STATIONS.length - 1), 0.05);
  });
  return (
    <mesh geometry={geo} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        side={THREE.DoubleSide}
        vertexShader={vert}
        fragmentShader={frag}
        uniforms={{
          uTime: { value: 0 },
          uProg: { value: 0 },
          uA: { value: new THREE.Color(a) },
          uB: { value: new THREE.Color(b) },
          uSpeed: { value: speed },
        }}
      />
    </mesh>
  );
}

export default function JourneyRibbon() {
  const { main, helix } = useMemo(() => {
    const pts = [];
    STATIONS.forEach((s, i) => {
      pts.push(new THREE.Vector3(s.c[0], s.c[1] - 3.2, s.c[2] + 6));
      if (i < STATIONS.length - 1) {
        const n = STATIONS[i + 1].c;
        pts.push(new THREE.Vector3((s.c[0] + n[0]) / 2 + (i % 2 ? 6 : -6), (s.c[1] + n[1]) / 2 - 1, (s.c[2] + n[2]) / 2));
      }
    });
    const main = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    // a second strand spiralling around the first (like a breathing technique trail)
    const hp = [];
    const N = 900;
    const tan = new THREE.Vector3();
    const nrm = new THREE.Vector3();
    const bin = new THREE.Vector3();
    const up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = main.getPoint(t);
      main.getTangent(t, tan);
      nrm.crossVectors(tan, up).normalize();
      bin.crossVectors(nrm, tan).normalize();
      const a = t * Math.PI * 2 * 38;
      const r = 1.1 + Math.sin(t * 40) * 0.3;
      hp.push(p.clone().addScaledVector(nrm, Math.cos(a) * r).addScaledVector(bin, Math.sin(a) * r));
    }
    return { main, helix: new THREE.CatmullRomCurve3(hp) };
  }, []);
  const segs = store.mobile ? 600 : 1400;
  return (
    <group>
      <Ribbon curve={main} radius={0.09} a="#19f5aa" b="#62d8ff" speed={0.6} segs={segs} />
      <Ribbon curve={helix} radius={0.035} a="#9fe9ff" b="#ffffff" speed={1.2} segs={segs * 2} />
    </group>
  );
}
