import { Canvas } from "@react-three/fiber";
import { Suspense, useEffect } from "react";
import { AdaptiveDpr, Preload } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import { store } from "../store";
import CameraRig from "./CameraRig";
import Stars from "./Stars";
import Petals from "./Petals";
import JourneyRibbon from "./JourneyRibbon";
import HeroMoon from "./HeroMoon";
import Academy from "./Academy";
import Citadel from "./Citadel";
import MissionSeal from "./MissionSeal";
import Seals from "./Seals";
import Hub from "./Hub";
import Constellation from "./Constellation";
import FinalMoon from "./FinalMoon";

export default function Experience() {
  const mobile = store.mobile;
  return (
    <div className="webgl" aria-hidden="true">
      <Canvas
        dpr={mobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: !mobile, powerPreference: "high-performance", alpha: false }}
        camera={{ fov: mobile ? 62 : 45, near: 0.1, far: 260, position: [-5.5, 1.2, 15] }}
      >
        <color attach="background" args={["#14131b"]} />
        <fog attach="fog" args={["#14131b", 22, 80]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[10, 12, 8]} intensity={1.1} color="#dff" />
        <pointLight position={[0, 4, 6]} intensity={30} color="#19f5aa" distance={30} />
        <Suspense fallback={null}>
          <CameraRig />
          <Stars count={mobile ? 1400 : 3500} />
          <JourneyRibbon />
          <Petals count={mobile ? 80 : 200} />
          <HeroMoon />
          <Academy />
          <Citadel />
          <MissionSeal />
          <Seals />
          <Hub />
          <Constellation />
          <FinalMoon />
          <Preload all />
          <Ready />
        </Suspense>
        <AdaptiveDpr pixelated={false} />
        {!mobile && (
          <EffectComposer multisampling={0} disableNormalPass>
            <Bloom mipmapBlur intensity={0.85} luminanceThreshold={0.22} luminanceSmoothing={0.2} />
            <Vignette eskil={false} offset={0.25} darkness={0.75} />
          </EffectComposer>
        )}
      </Canvas>
    </div>
  );
}

function Ready() {
  useEffect(() => {
    const t = setTimeout(() => {
      window.__worldReady = true;
      window.dispatchEvent(new Event("world-ready"));
    }, 250);
    return () => clearTimeout(t);
  }, []);
  return null;
}
