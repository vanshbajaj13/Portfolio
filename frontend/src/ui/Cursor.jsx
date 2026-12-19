import { useEffect, useRef } from "react";

// Mint ring cursor with a trailing dot; grows over interactive things. Hidden on touch devices.
export default function Cursor() {
  const ring = useRef();
  const dot = useRef();
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.body.classList.add("has-cursor");
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf;
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target.closest && e.target.closest("a,button,.card,.mission,.rail-item,input,textarea,[data-hover]");
      document.body.classList.toggle("hovering", !!t);
    };
    const down = () => document.body.classList.add("pressing");
    const up = () => document.body.classList.remove("pressing");
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px,${ry}px,0)`;
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, []);
  return (
    <>
      <div className="cursor-ring" ref={ring} />
      <div className="cursor-dot" ref={dot} />
    </>
  );
}
