import { lazy, Suspense, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { store } from "./store";
import { chapters } from "./data";
import Loader from "./ui/Loader";
import Cursor from "./ui/Cursor";
import Nav from "./ui/Nav";
import ChapterRail from "./ui/ChapterRail";
import Hero from "./ui/Hero";
import Academy from "./ui/Academy";
import Awakening from "./ui/Awakening";
import Missions from "./ui/Missions";
import Seals from "./ui/Seals";
import NewWorld from "./ui/NewWorld";
import Arsenal from "./ui/Arsenal";
import Epilogue from "./ui/Epilogue";
import Slash from "./ui/Slash";
import { webglAvailable } from "./ui/util";

gsap.registerPlugin(ScrollTrigger);
const Experience = lazy(() => import("./three/Experience"));

export default function App() {
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState(0);
  const anchors = useRef([]);
  const lenisRef = useRef(null);
  const hasGL = useRef(webglAvailable());

  // smooth scroll + map scroll position -> camera station (u)
  useEffect(() => {
    const lenis = new Lenis({ duration: 1.25, smoothWheel: !store.reduced, touchMultiplier: 1.4 });
    lenisRef.current = lenis;
    window.__lenis = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    let raf;
    const loop = (time) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const measure = () => {
      const vh = window.innerHeight;
      anchors.current = chapters.map((c) => {
        const el = document.getElementById(c.id);
        if (!el) return 0;
        const r = el.getBoundingClientRect();
        const top = r.top + window.scrollY;
        // the camera "arrives" when the section's upper third is centred
        return Math.max(0, top + Math.min(r.height, vh) * 0.5 - vh * 0.5);
      });
      anchors.current[0] = 0;
    };
    const smooth = (x) => x * x * (3 - 2 * x);
    let last = -1;
    const onScroll = () => {
      const y = window.scrollY;
      const a = anchors.current;
      let u = 0;
      if (y >= a[a.length - 1]) u = a.length - 1;
      else
        for (let i = 0; i < a.length - 1; i++) {
          if (y >= a[i] && y < a[i + 1]) {
            const f = (y - a[i]) / Math.max(1, a[i + 1] - a[i]);
            u = i + smooth(Math.min(1, Math.max(0, (f - 0.15) / 0.7)));
            break;
          }
        }
      store.u = u;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      store.progress = max > 0 ? y / max : 0;
      document.documentElement.style.setProperty("--progress", store.progress.toFixed(4));
      const r = Math.round(u);
      if (r !== last) {
        last = r;
        setActive(r);
      }
    };
    measure();
    onScroll();
    const ro = new ResizeObserver(() => {
      measure();
      onScroll();
      ScrollTrigger.refresh();
    });
    ro.observe(document.body);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);

    const onMove = (e) => {
      store.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      store.mouse.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  // lock scrolling while the intro plays
  useEffect(() => {
    if (!lenisRef.current) return;
    if (ready) {
      lenisRef.current.start();
      document.documentElement.classList.remove("locked");
    } else {
      lenisRef.current.stop();
      document.documentElement.classList.add("locked");
    }
  }, [ready]);

  // reveal-on-scroll for everything marked data-reveal
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0, rotateX: -12, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "expo.out",
            delay: Number(el.dataset.delay || 0),
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none reverse" },
          }
        );
      });
      gsap.utils.toArray(".chapter-kanji").forEach((el) => {
        gsap.fromTo(el, { yPercent: 25 }, { yPercent: -25, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } });
      });
    });
    ScrollTrigger.refresh();
    return () => ctx.revert();
  }, [ready]);

  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el && lenisRef.current) lenisRef.current.scrollTo(el, { offset: 0, duration: 2.2 });
  };

  return (
    <>
      {hasGL.current ? (
        <Suspense fallback={null}>
          <Experience />
        </Suspense>
      ) : (
        <div className="webgl webgl-fallback" />
      )}
      <div className="grain" aria-hidden="true" />
      <Slash active={active} ready={ready} />
      <Loader onDone={() => setReady(true)} />
      <Cursor />
      <Nav goTo={goTo} active={active} />
      <ChapterRail active={active} goTo={goTo} />
      <main
        className="journey"
        onClick={(e) => {
          if (e.target.closest("a,button,input,textarea,.card,.mission")) return;
          store.burst++;
        }}
      >
        <Hero ready={ready} goTo={goTo} />
        <Academy />
        <Awakening />
        <Missions />
        <Seals />
        <NewWorld />
        <Arsenal />
        <Epilogue goTo={goTo} />
      </main>
    </>
  );
}
