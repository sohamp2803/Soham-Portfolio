import { gsap } from "gsap";

export const CURSOR_GRADIENT =
  "linear-gradient(135deg, #FAFAFA 0%, #C7EEFF 33%, #0077C0 66%, #1D242B 100%)";

export function expandCursor(scale = 2) {
  const cursor = document.querySelector(".cursor");
  if (!cursor) return;
  gsap.to(cursor, {
    scale,
    background: CURSOR_GRADIENT,
    duration: 0.3,
  });
}

export function resetCursor() {
  const cursor = document.querySelector(".cursor");
  if (!cursor) return;
  gsap.to(cursor, {
    scale: 1,
    duration: 0.3,
    background: "white",
  });
}
