import { useEffect, useState } from "react";
import { missions } from "../data";
import { store } from "../store";
import { ChapterHead, Tilt } from "./shared";

export default function Missions() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", k);
    if (open !== null) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => window.removeEventListener("keydown", k);
  }, [open]);
  return (
    <section id="missions" className="section chapter wide">
      <ChapterHead arc="Mission log" kanji="任務" title="Missions Cleared" big="任" meta="The integrations I owned end to end at Deloitte — ranked by difficulty." />
      <div className="missions">
        {missions.map((m, i) => (
          <Tilt
            key={m.id}
            className={`card mission rank-${m.rank}`}
            data-reveal
            data-delay={i * 0.07}
            onPointerEnter={() => (store.activeMission = i)}
            onPointerLeave={() => (store.activeMission = -1)}
            onClick={() => setOpen(i)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && setOpen(i)}
          >
            <div className="mission-top">
              <span className="rank">
                <b>{m.rank}</b>
                <small>rank</small>
              </span>
              <span className="mission-period">{m.period}</span>
            </div>
            <h4>{m.title}</h4>
            <p>{m.summary}</p>
            <Route route={m.route} />
            <span className="mission-open">Open scroll →</span>
          </Tilt>
        ))}
      </div>
      {open !== null && <MissionModal m={missions[open]} onClose={() => setOpen(null)} />}
    </section>
  );
}

function Route({ route }) {
  return (
    <div className="route" aria-label={route.join(" to ")}>
      {route.map((r, i) => (
        <span key={i} className="route-step">
          <span className="route-node">{r}</span>
          {i < route.length - 1 && <span className="route-line" style={{ "--d": `${i * 0.3}s` }} />}
        </span>
      ))}
    </div>
  );
}

function MissionModal({ m, onClose }) {
  return (
    <div className="modal" role="dialog" aria-modal="true" aria-label={m.title} onClick={onClose}>
      <div className={`modal-scroll rank-${m.rank}`} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
        <div className="modal-head">
          <span className="rank big">
            <b>{m.rank}</b>
            <small>rank mission</small>
          </span>
          <div>
            <p className="eyebrow">{m.period}</p>
            <h3>{m.title}</h3>
          </div>
        </div>
        <Route route={m.route} />
        <ul className="highlights compact">
          {m.details.map((d, i) => (
            <li key={i}>
              <span className="hl-mark">◆</span>
              {d}
            </li>
          ))}
        </ul>
        <div className="tags">
          {m.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <p className="modal-stamp">任務完了 · mission complete</p>
      </div>
    </div>
  );
}
