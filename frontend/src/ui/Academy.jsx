import { academy } from "../data";
import { ChapterHead, Tilt, Arrow } from "./shared";

export default function Academy() {
  const a = academy;
  return (
    <section id="academy" className="section chapter left">
      <ChapterHead arc={a.arc} kanji={a.kanji} title={a.title} big="学" meta={`${a.degree} · ${a.place} · ${a.period}`} />
      <div className="story">
        {a.story.map((p, i) => (
          <p key={i} data-reveal data-delay={i * 0.08}>
            {p}
          </p>
        ))}
      </div>
      <h3 className="sub-title" data-reveal>
        <span>Side quests</span> the projects that taught me to build
      </h3>
      <div className="quests">
        {a.sideQuests.map((q, i) => (
          <Tilt key={q.title} className="card quest" data-reveal data-delay={i * 0.06}>
            <div className="quest-img">
              <img src={q.image} alt={`${q.title} screenshot`} loading="lazy" />
              <span className="quest-no">0{i + 1}</span>
            </div>
            <div className="quest-body">
              <span className="quest-year">{q.year}</span>
              <h4>{q.title}</h4>
              <p>{q.blurb}</p>
              <div className="tags">
                {q.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
              <div className="quest-links">
                <a href={q.live} target="_blank" rel="noreferrer">
                  Live <Arrow />
                </a>
                <a href={q.github} target="_blank" rel="noreferrer">
                  Code <Arrow />
                </a>
              </div>
            </div>
          </Tilt>
        ))}
      </div>
      <p className="hint3d" data-reveal>
        ↳ these same projects orbit the torii gate in 3D — click one to open it
      </p>
    </section>
  );
}
