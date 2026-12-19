import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { profile } from "../data";
import { webglAvailable } from "./util";

const LINES = ["Gathering chakra…", "Mapping the fields…", "Sharpening the blade…", "Opening the gate…"];

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0);
  const [line, setLine] = useState(0);
  const [gone, setGone] = useState(false);
  const root = useRef();
  const worldReady = useRef(false);

  useEffect(() => {
    const ready = () => (worldReady.current = true);
    if (window.__worldReady || !webglAvailable()) worldReady.current = true;
    window.addEventListener("world-ready", ready);
    const failSafe = setTimeout(ready, 9000);
    const start = performance.now();
    let raf;
    let val = 0;
    const tick = () => {
      const elapsed = performance.now() - start;
      const cap = worldReady.current && elapsed > 1800 ? 100 : 88;
      val += (cap - val) * (worldReady.current ? 0.08 : 0.025);
      if (cap === 100 && val > 99.4) val = 100;
      setPct(Math.floor(val));
      if (val < 100) raf = requestAnimationFrame(tick);
      else exit();
    };
    raf = requestAnimationFrame(tick);
    const li = setInterval(() => setLine((l) => (l + 1) % LINES.length), 900);

    function exit() {
      clearInterval(li);
      const tl = gsap.timeline({ onComplete: () => setGone(true) });
      tl.to(".loader-core", { scale: 0.9, opacity: 0, duration: 0.45, ease: "power2.in" })
        .fromTo(".loader-slash", { scaleX: 0 }, { scaleX: 1, duration: 0.28, ease: "expo.out" })
        .add(() => onDone && onDone())
        .to(".loader-half.top", { yPercent: -105, rotate: -2, duration: 1.1, ease: "expo.inOut" }, "+=0.08")
        .to(".loader-half.bottom", { yPercent: 105, rotate: -2, duration: 1.1, ease: "expo.inOut" }, "<")
        .to(".loader-slash", { opacity: 0, duration: 0.4 }, "<0.2");
    }
    return () => {
      cancelAnimationFrame(raf);
      clearInterval(li);
      clearTimeout(failSafe);
      window.removeEventListener("world-ready", ready);
    };
    // eslint-disable-next-line
  }, []);

  if (gone) return null;
  const circ = 2 * Math.PI * 88;
  return (
    <div className="loader" ref={root} role="status" aria-label={`Loading ${pct}%`}>
      <div className="loader-half top" />
      <div className="loader-half bottom" />
      <div className="loader-slash" />
      <div className="loader-core">
        <svg viewBox="0 0 220 220" className="enso">
          <circle cx="110" cy="110" r="88" className="enso-bg" />
          <circle
            cx="110"
            cy="110"
            r="88"
            className="enso-stroke"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - (pct / 100) * 0.94)}
            transform="rotate(-100 110 110)"
          />
        </svg>
        <div className="loader-kanji">道</div>
        <div className="loader-meta">
          <span className="loader-name">{profile.name}</span>
          <span className="loader-pct">{String(pct).padStart(3, "0")}</span>
          <span className="loader-line">{LINES[line]}</span>
        </div>
      </div>
    </div>
  );
}
