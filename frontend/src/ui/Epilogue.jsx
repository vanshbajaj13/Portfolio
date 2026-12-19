import { useState } from "react";
import { profile } from "../data";
import { Arrow } from "./shared";

export default function Epilogue({ goTo }) {
  const [name, setName] = useState("");
  const [msg, setMsg] = useState("");
  const [copied, setCopied] = useState(false);
  const send = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Hello from ${name || "your portfolio"}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* ignore */
    }
  };
  return (
    <section id="epilogue" className="section chapter center epilogue">
      <div className="chapter-head">
        <span className="chapter-kanji" aria-hidden="true">道</span>
        <p className="eyebrow" data-reveal>
          <span className="eyebrow-kanji">終章</span> Epilogue
        </p>
        <h2 className="chapter-title" data-reveal>
          The journey <em>continues</em>.
        </h2>
        <p className="chapter-meta" data-reveal>
          Need two systems to finally get along? Want to talk Workday, integrations, or the best anime arc of all time? Send a lantern my way.
        </p>
      </div>
      <div className="contact" data-reveal>
        <form className="card letter" onSubmit={send}>
          <label>
            <span>Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </label>
          <label>
            <span>Message</span>
            <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={4} placeholder="Let's build something together…" required />
          </label>
          <button className="btn btn-solid" type="submit">
            Release the lantern ✦
          </button>
        </form>
        <div className="contact-links">
          <button className="card clink" onClick={copy}>
            <span className="clink-k">Mail</span>
            <span className="clink-v">{copied ? "Copied to clipboard ✓" : profile.email}</span>
          </button>
          <a className="card clink" href={profile.linkedin} target="_blank" rel="noreferrer">
            <span className="clink-k">LinkedIn</span>
            <span className="clink-v">
              /in/vanshbajaj13 <Arrow />
            </span>
          </a>
          <a className="card clink" href={profile.github} target="_blank" rel="noreferrer">
            <span className="clink-k">GitHub</span>
            <span className="clink-v">
              @vanshbajaj13 <Arrow />
            </span>
          </a>
          <a className="card clink" href={profile.resume} target="_blank" rel="noreferrer">
            <span className="clink-k">Resume</span>
            <span className="clink-v">
              Read the full scroll <Arrow />
            </span>
          </a>
        </div>
      </div>
      <footer className="footer">
        <img src="Images/memoji.png" alt="Vansh memoji" width="64" height="64" />
        <p>
          Crafted by Vansh Bajaj · React Three Fiber, GSAP & a lot of anime OSTs · {new Date().getFullYear()}
        </p>
        <button className="btn btn-ghost small" onClick={() => goTo("prologue")}>
          ↑ Return to the prologue
        </button>
      </footer>
    </section>
  );
}
