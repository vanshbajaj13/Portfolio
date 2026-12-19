import { useState } from "react";
import { newWorld } from "../data";
import { store } from "../store";
import { ChapterHead } from "./shared";

export default function NewWorld() {
  const a = newWorld;
  const [on, setOn] = useState(-1);
  const set = (i) => {
    setOn(i);
    store.activeLink = i;
  };
  return (
    <section id="newworld" className="section chapter left">
      <ChapterHead arc={a.arc} kanji={a.kanji} title={a.title} big="新" meta={`${a.role} · ${a.company} · ${a.period}`} />
      <div className="story">
        {a.story.map((p, i) => (
          <p key={i} data-reveal>
            {p}
          </p>
        ))}
      </div>
      <p className="hint3d" data-reveal>
        ↳ hover a route to light it up in the hub
      </p>
      <div className="links" onPointerLeave={() => set(-1)}>
        {a.links.map((l, i) => (
          <button
            key={i}
            className={`card link ${on === i ? "on" : ""}`}
            onPointerEnter={() => set(i)}
            onFocus={() => set(i)}
            onBlur={() => set(-1)}
            onClick={() => set(on === i ? -1 : i)}
            data-reveal
            data-delay={i * 0.07}
          >
            <span className="link-route">
              {l.from} <i className="link-flow" /> {l.to}
            </span>
            <span className={`status ${l.status === "Current quest" ? "live" : ""}`}>{l.status}</span>
            <span className="link-text">{l.text}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
