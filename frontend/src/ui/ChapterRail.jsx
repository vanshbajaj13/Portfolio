import { chapters } from "../data";

export default function ChapterRail({ active, goTo }) {
  return (
    <aside className="rail" aria-label="Chapters">
      <div className="rail-track">
        <div className="rail-fill" />
      </div>
      {chapters.map((c, i) => (
        <button key={c.id} className={`rail-item ${i === active ? "on" : ""} ${i < active ? "done" : ""}`} onClick={() => goTo(c.id)} aria-label={c.label}>
          <span className="rail-kanji">{c.kanji}</span>
          <span className="rail-label">{c.label}</span>
        </button>
      ))}
    </aside>
  );
}
