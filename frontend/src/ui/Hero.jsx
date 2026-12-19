import { useEffect, useRef } from "react";
import gsap from "gsap";
import { profile } from "../data";

export default function Hero({ ready, goTo }) {
  const root = useRef();
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.35 });
      tl.from(".hero-eyebrow", { y: 20, opacity: 0, duration: 0.8, ease: "expo.out" })
        .from(".hero-name .ch", { yPercent: 120, rotateX: -90, opacity: 0, stagger: 0.045, duration: 1.2, ease: "expo.out" }, "<0.1")
        .from(".hero-kata", { opacity: 0, y: -30, duration: 1.2, ease: "expo.out" }, "<0.3")
        .from(".hero-role, .hero-line, .hero-cta > *, .hero-hint", { y: 24, opacity: 0, stagger: 0.08, duration: 0.9, ease: "expo.out" }, "<0.2");
    }, root);
    return () => ctx.revert();
  }, [ready]);

  // the name reacts letter by letter (the rubber-band from my first portfolio, reborn)
  const bounce = (e) => {
    gsap.fromTo(e.currentTarget, { scaleX: 1.25, scaleY: 0.75 }, { scaleX: 1, scaleY: 1, duration: 0.9, ease: "elastic.out(1.2,0.3)" });
  };
  const split = (w) =>
    w.split("").map((c, i) => (
      <span className="ch" key={i} onPointerEnter={bounce}>
        {c}
      </span>
    ));

  return (
    <section id="prologue" className="section hero" ref={root}>
      <div className="hero-kata" aria-hidden="true">
        {profile.katakana}
      </div>
      <div className="hero-inner">
        <p className="hero-eyebrow">
          <span className="dot" /> 序章 · Prologue<span className="hide-sm">&nbsp;— the story so far</span>
        </p>
        <h1 className="hero-name" aria-label={profile.name}>
          <span className="word">{split("Vansh")}</span>
          <span className="word accent">{split("Bajaj")}</span>
        </h1>
        <p className="hero-role">
          {profile.role} <span className="at">@ {profile.company}</span>
        </p>
        <p className="hero-line">
          From a first HTML page in a college dorm to wiring payroll, HR and learning platforms for global enterprises. <em>This is the journey.</em>
        </p>
        <div className="hero-cta">
          <button className="btn btn-solid" onClick={() => goTo("academy")}>
            Begin the journey <span aria-hidden="true">↓</span>
          </button>
          <button className="btn btn-ghost" onClick={() => goTo("epilogue")}>
            Send a message
          </button>
        </div>
        <div className="hero-badges">
          <span className="badge">Workday Pro · Integrations</span>
          <span className="badge">Workday Orchestrate</span>
          <span className="badge">Gurugram, IN</span>
        </div>
      </div>
      <div className="hero-hint">
        <span className="mouse">
          <i />
        </span>
        Scroll to travel · click anywhere for a gust of wind
      </div>
    </section>
  );
}
