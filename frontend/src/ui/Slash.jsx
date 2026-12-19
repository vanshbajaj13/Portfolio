import { useEffect, useRef } from "react";
import gsap from "gsap";
import { chapters } from "../data";

// Anime-style blade slash + chapter title card every time you cross into a new chapter.
export default function Slash({ active, ready }) {
  const el = useRef();
  const first = useRef(true);
  useEffect(() => {
    if (!ready) return;
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tl = gsap.timeline();
    tl.set(el.current, { autoAlpha: 1 })
      .fromTo(el.current.querySelector(".slash-line"), { scaleX: 0, transformOrigin: "0% 50%" }, { scaleX: 1, duration: 0.35, ease: "expo.out" })
      .fromTo(el.current.querySelector(".slash-card"), { opacity: 0, y: 10, letterSpacing: "0.6em" }, { opacity: 1, y: 0, letterSpacing: "0.3em", duration: 0.5, ease: "expo.out" }, "<0.1")
      .to(el.current.querySelector(".slash-line"), { scaleX: 0, transformOrigin: "100% 50%", duration: 0.5, ease: "expo.in" }, "+=0.2")
      .to(el.current.querySelector(".slash-card"), { opacity: 0, duration: 0.4 }, "<0.2")
      .set(el.current, { autoAlpha: 0 });
    return () => tl.kill();
  }, [active, ready]);
  const c = chapters[active] || chapters[0];
  return (
    <div className="slash" ref={el} aria-hidden="true">
      <div className="slash-line" />
      <div className="slash-card">
        <span className="slash-kanji">{c.kanji}</span>
        {c.label}
      </div>
    </div>
  );
}
