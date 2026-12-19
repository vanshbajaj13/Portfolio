import { seals } from "../data";
import { ChapterHead, Tilt } from "./shared";

export default function Seals() {
  return (
    <section id="seals" className="section chapter center">
      <ChapterHead arc="Arc III" kanji="第三章" title="Seals Unlocked" big="印" meta="Two certifications. Two new forms." />
      <div className="seal-spacer" aria-hidden="true" />
      <div className="seals">
        {seals.map((s, i) => (
          <Tilt key={s.name + s.sub} className={`card seal seal-${i}`} data-reveal data-delay={i * 0.1}>
            <span className="seal-kanji">{s.kanji}</span>
            <div>
              <p className="seal-meaning">
                “{s.meaning}” · certified
              </p>
              <h4>
                {s.name} <span>{s.sub}</span>
              </h4>
              <p>{s.text}</p>
            </div>
          </Tilt>
        ))}
      </div>
    </section>
  );
}
