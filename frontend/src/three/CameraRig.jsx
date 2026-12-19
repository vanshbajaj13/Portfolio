import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { store } from "../store";
import { buildCameraCurves, STATIONS } from "./stations";

export default function CameraRig() {
  const { camera } = useThree();
  const curves = useMemo(() => buildCameraCurves(store.mobile), []);
  const tmpP = useMemo(() => new THREE.Vector3(), []);
  const tmpL = useMemo(() => new THREE.Vector3(), []);
  const look = useRef(new THREE.Vector3(-5.5, 0, 0));
  const smoothU = useRef(0);

  useFrame((state, dt) => {
    const d = Math.min(dt, 0.05);
    smoothU.current = THREE.MathUtils.damp(smoothU.current, store.u, 3.2, d);
    const t = THREE.MathUtils.clamp(smoothU.current / (STATIONS.length - 1), 0, 1);
    curves.pos.getPoint(t, tmpP);
    curves.look.getPoint(t, tmpL);

    // gentle breathing + mouse parallax
    const time = state.clock.elapsedTime;
    const px = store.reduced ? 0 : store.mouse.x * 1.4;
    const py = store.reduced ? 0 : store.mouse.y * 0.8;
    tmpP.x += px + Math.sin(time * 0.3) * 0.25;
    tmpP.y += py + Math.cos(time * 0.4) * 0.18;

    camera.position.lerp(tmpP, 1 - Math.exp(-6 * d));
    look.current.lerp(tmpL, 1 - Math.exp(-6 * d));
    camera.lookAt(look.current);
    // a subtle roll while travelling between chapters (like a camera crane in an anime opening)
    const travel = Math.abs(store.u - Math.round(store.u));
    camera.rotation.z += Math.sin(smoothU.current * Math.PI) * 0.04 * travel;
  });
  return null;
}
