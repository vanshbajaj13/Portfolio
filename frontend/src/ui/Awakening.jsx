import { awakening } from "../data";
import { ChapterHead, Counter, Tilt } from "./shared";

export default function Awakening() {
  const a = awakening;
  return (
    <section id="awakening" className="section chapter right">
      <ChapterHead arc={a.arc} kanji={a.kanji} title={a.title} big="覚" meta={`${a.role} · ${a.company} · ${a.period}`} />
      <div className="story">
        {a.story.map((p, i) => (
          <p key={i} data-reveal data-delay={i * 0.08}>
            {p}
          </p>
        ))}
      </div>
      <div className="stats">
        {a.stats.map((s, i) => (
          <Tilt key={i} className="card stat" max={8} data-reveal data-delay={i * 0.06}>
            <span className="stat-val">
              <Counter to={s.value} suffix={s.suffix} />
            </span>
            <span className="stat-label">{s.label}</span>
          </Tilt>
        ))}
      </div>
      <ul className="highlights">
        {a.highlights.map((h, i) => (
          <li key={i} data-reveal data-delay={i * 0.05}>
            <span className="hl-mark">◆</span>
            {h}
          </li>
        ))}
      </ul>
      <p className="hint3d" data-reveal>
        ↳ the citadel behind this text holds exactly 100 crystals — one for every build shipped
      </p>
    </section>
  );
}
