import { useState } from "react";
import { arsenal } from "../data";
import { store } from "../store";
import { ChapterHead } from "./shared";

export default function Arsenal() {
  const [on, setOn] = useState(-1);
  const set = (i) => {
    setOn(i);
    store.activeGroup = i;
  };
  return (
    <section id="jutsu" className="section chapter right">
      <ChapterHead arc="Technique scroll" kanji="忍術" title="The Arsenal" big="術" meta="Five elements, one constellation. Hover an element to trace it in the sky." />
      <div className="elements" onPointerLeave={() => set(-1)}>
        {arsenal.map((g, i) => (
          <div
            key={g.name}
            className={`card element ${on === i ? "on" : ""} ${on !== -1 && on !== i ? "dim" : ""}`}
            style={{ "--c": g.color }}
            onPointerEnter={() => set(i)}
            onClick={() => set(on === i ? -1 : i)}
            data-reveal
            data-delay={i * 0.06}
          >
            <span className="element-kanji">{g.element}</span>
            <div className="element-body">
              <h4>{g.name}</h4>
              <div className="chips">
                {g.skills.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
