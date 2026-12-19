import { useEffect, useState } from "react";
import { profile, chapters } from "../data";

export default function Nav({ goTo, active }) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setHidden(y > last + 6 && y > 200);
      if (y < last - 6) setHidden(false);
      last = y;
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const go = (id) => {
    setOpen(false);
    goTo(id);
  };
  return (
    <>
      <header className={`nav ${hidden && !open ? "nav-hidden" : ""}`}>
        <button className="brand" onClick={() => go("prologue")} aria-label="Back to start">
          <span className="brand-mark">V</span>
          <span className="brand-text">
            Vansh<b>.</b>
          </span>
        </button>
        <div className="nav-xp" aria-hidden="true">
          <span className="nav-xp-label">
            {chapters[active].kanji} · {chapters[active].label}
          </span>
          <span className="nav-xp-bar">
            <i />
          </span>
        </div>
        <div className="nav-actions">
          <a className="btn btn-ghost nav-resume" href={profile.resume} target="_blank" rel="noreferrer">
            Resume
          </a>
          <button className={`burger ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
            <span />
            <span />
          </button>
        </div>
      </header>
      <nav className={`menu ${open ? "open" : ""}`} aria-hidden={!open}>
        <div className="menu-inner">
          {chapters.map((c, i) => (
            <button key={c.id} className={`menu-item ${active === i ? "on" : ""}`} onClick={() => go(c.id)} style={{ "--i": i }}>
              <span className="menu-kanji">{c.kanji}</span>
              <span className="menu-num">0{i}</span>
              <span className="menu-label">{c.label}</span>
            </button>
          ))}
          <div className="menu-foot">
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
          </div>
        </div>
      </nav>
    </>
  );
}
