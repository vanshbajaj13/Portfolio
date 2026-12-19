import { useEffect, useRef, useState } from "react";

export function ChapterHead({ arc, kanji, title, meta, big }) {
  return (
    <div className="chapter-head">
      <span className="chapter-kanji" aria-hidden="true">{big}</span>
      <p className="eyebrow" data-reveal>
        <span className="eyebrow-kanji">{kanji}</span> {arc}
      </p>
      <h2 className="chapter-title" data-reveal data-delay="0.05">
        {title}
      </h2>
      {meta && (
        <p className="chapter-meta" data-reveal data-delay="0.1">
          {meta}
        </p>
      )}
    </div>
  );
}

// 3D tilt + glare that follows the pointer
export function Tilt({ children, className = "", max = 10, ...rest }) {
  const ref = useRef();
  const onMove = (e) => {
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - py) * max}deg`);
    el.style.setProperty("--ry", `${(px - 0.5) * max}deg`);
    el.style.setProperty("--gx", `${px * 100}%`);
    el.style.setProperty("--gy", `${py * 100}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    el.style.setProperty("--rx", `0deg`);
    el.style.setProperty("--ry", `0deg`);
  };
  return (
    <div ref={ref} className={`tilt ${className}`} onPointerMove={onMove} onPointerLeave={onLeave} {...rest}>
      {children}
      <span className="glare" aria-hidden="true" />
    </div>
  );
}

export function Counter({ to, suffix = "", duration = 1800 }) {
  const ref = useRef();
  const [val, setVal] = useState(0);
  useEffect(() => {
    let raf;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const step = (now) => {
          const k = Math.min(1, (now - start) / duration);
          setVal(Math.round(to * (1 - Math.pow(1 - k, 4))));
          if (k < 1) raf = requestAnimationFrame(step);
        };
        raf = requestAnimationFrame(step);
      },
      { threshold: 0.4 }
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  const pre = suffix === "≈" ? "~" : "";
  const post = suffix === "≈" ? "" : suffix;
  return (
    <span ref={ref}>
      {pre}
      {val.toLocaleString()}
      {post}
    </span>
  );
}

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d="M4 12L12 4M12 4H5.5M12 4v6.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);
