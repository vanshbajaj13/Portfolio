// Tiny mutable store shared between the DOM and the 3D world (read inside useFrame, no re-renders).
export const store = {
  u: 0, // continuous station index driven by scroll (0 .. stations-1)
  progress: 0, // 0..1 overall page progress
  mouse: { x: 0, y: 0 },
  activeLink: -1,
  activeGroup: -1,
  activeMission: -1,
  burst: 0, // bumps on click -> petal gust
  mobile: typeof window !== "undefined" && window.matchMedia("(max-width: 820px)").matches,
  reduced: typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
};
