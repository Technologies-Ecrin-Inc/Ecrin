// The lights that run around Ecrin's diamonds (sending, lock, Safe, Earn…), drawn so they never break up.
//
// They used to be a dash sliding along the outline (stroke-dashoffset). On iPhone, Safari splits that dash where the
// outline starts and ends, mis-sizes it with non-scaling strokes, and repaints a drop-shadow on every frame, so the light
// looked fragmented and stuttered. Now each one is: the same outline, fixed, used as a mask, and a soft wedge of light
// turning behind it (a plain rotation). One continuous glow, no seam, the same speed and direction as before.
const ORBITS = ["lk-run", "lk-run2", "sz-orb", "zd-rn", "eg-run", "bs-a", "bs-b"];
const NS = "http://www.w3.org/2000/svg";
let uid = 0;

function upgrade(el) {
  if (el.dataset.orb) return; el.dataset.orb = "1";
  const svg = el.ownerSVGElement; if (!svg) return;
  let box; try { box = el.getBBox(); } catch (_) { return; }
  if (!box.width || !box.height) { delete el.dataset.orb; return; } // not laid out yet: try again later
  const cs = getComputedStyle(el), id = `orb${++uid}`;
  const cx = box.x + box.width / 2, cy = box.y + box.height / 2, R = Math.hypot(box.width, box.height);
  const sw = parseFloat(cs.strokeWidth) || 2, vfx = cs.vectorEffect === "non-scaling-stroke";
  // the arc's length as a share of the outline (from its dash), so the light keeps its old size
  const dash = parseFloat(String(cs.strokeDasharray).split(/[ ,]+/)[0]) || 10, share = Math.min(0.45, Math.max(0.05, dash / 100));
  const dur = parseFloat(cs.animationDuration) || 4, reverse = /-r\b/.test(cs.animationName || "");
  const mk = (w, op) => { const c = el.cloneNode(false); c.removeAttribute("class"); c.removeAttribute("style"); c.removeAttribute("pathLength");
    c.setAttribute("fill", "none"); c.setAttribute("stroke", "#fff"); c.setAttribute("stroke-opacity", op); c.setAttribute("stroke-width", w);
    c.setAttribute("stroke-linejoin", "round"); if (vfx) c.setAttribute("vector-effect", "non-scaling-stroke"); return c; };
  const mask = document.createElementNS(NS, "mask");
  mask.setAttribute("id", id); mask.setAttribute("maskUnits", "userSpaceOnUse");
  mask.setAttribute("x", box.x - R); mask.setAttribute("y", box.y - R); mask.setAttribute("width", box.width + 2 * R); mask.setAttribute("height", box.height + 2 * R);
  mask.append(mk(sw * 3.2, ".28"), mk(sw, "1")); // a soft halo, then the line itself (instead of a repainted drop-shadow)
  // the light: thin slices fading towards the tail, turning around the outline's centre
  const turn = document.createElementNS(NS, "g"), deg = share * 360 * 1.25, n = 14, paint = cs.stroke && cs.stroke !== "none" ? cs.stroke : "#fff";
  turn.setAttribute("class", "orb-turn"); turn.style.transformOrigin = `${cx}px ${cy}px`;
  turn.style.animation = `orb-turn ${dur}s linear infinite${reverse ? " reverse" : ""}`;
  for (let i = 0; i < n; i++) {
    const a0 = (-90 - deg + (deg * i) / n) * Math.PI / 180, a1 = (-90 - deg + (deg * (i + 1)) / n + 0.6) * Math.PI / 180;
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", `M${cx},${cy} L${cx + R * Math.cos(a0)},${cy + R * Math.sin(a0)} L${cx + R * Math.cos(a1)},${cy + R * Math.sin(a1)} Z`);
    p.setAttribute("fill", paint.startsWith("url") ? paint.replace(/^url\("?(.*?)"?\)$/, "url($1)") : paint);
    p.setAttribute("fill-opacity", ((i + 1) / n) ** 1.6);
    turn.append(p);
  }
  const g = document.createElementNS(NS, "g");
  g.setAttribute("mask", `url(#${id})`); g.setAttribute("class", `orb-on ${el.getAttribute("class")}`); g.dataset.orb = "1"; g.append(turn);
  el.parentNode.insertBefore(mask, el); el.parentNode.insertBefore(g, el);
  el.classList.add("orb-off");
}

let queued = false;
function scan() { queued = false; for (const c of ORBITS) document.querySelectorAll(`svg .${c}:not([data-orb]):not(.orb-on)`).forEach(upgrade); }
export function startOrbits() {
  if (typeof MutationObserver === "undefined") return;
  new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(scan); } }).observe(document.documentElement, { childList: true, subtree: true });
  scan();
}

/** Marks the page as moving while a page or sheet slides (CSS pauses the frosted glass meanwhile). */
export function watchMoving() {
  let n = 0, t = 0;
  const on = (e) => { if (e.propertyName !== "transform" || !e.target.classList?.contains("pane")) return; n++; document.documentElement.classList.add("moving"); clearTimeout(t); t = setTimeout(() => { n = 0; document.documentElement.classList.remove("moving"); }, 700); };
  const off = (e) => { if (e.propertyName !== "transform" || !e.target.classList?.contains("pane")) return; if (--n <= 0) { n = 0; clearTimeout(t); document.documentElement.classList.remove("moving"); } };
  document.addEventListener("transitionstart", on, true); document.addEventListener("transitionend", off, true); document.addEventListener("transitioncancel", off, true);
}
