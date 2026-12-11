import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import MeniscusTabBar, {
  DEFAULT_ITEMS,
} from "./meniscus-liquid-tab-bar";

const settings = {
  stiffness: 140,
  liquid: 1,
  height: 72,
};

const LINES = [
  "Websites that build trust and digital marketing that brings customers.",
  "Web design, SEO, performance ads, and ongoing digital support.",
  "Tailored growth systems across 8 core industries.",
  "100% client ownership, mobile-first speed, and direct lead capture.",
  "Actionable playbooks, conversion checklists, and growth insights.",
];

export default function MeniscusTabBarDemo(
  props: Partial<typeof settings> = {},
) {
  const s = { ...settings, ...props };
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    let last = html.classList.contains("dark");
    const mo = new MutationObserver(() => {
      const now = html.classList.contains("dark");
      if (now !== last) {
        last = now;
        setDark(now);
      }
    });
    mo.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => mo.disconnect();
  }, []);

  const item = DEFAULT_ITEMS[index] ?? DEFAULT_ITEMS[0];
  const room = dark
    ? "radial-gradient(88% 52% at 50% 4%, #072C35, transparent 76%), linear-gradient(180deg, #041D24, #011217)"
    : "radial-gradient(88% 52% at 50% 4%, #FFFFFF, transparent 76%), linear-gradient(180deg, #F2F9F8, #E2F1EE)";

  return (
    <div
      className="relative flex min-h-[420px] w-full flex-col items-center justify-center gap-12 overflow-hidden rounded-3xl px-5 py-12"
      style={{
        background: room,
        backgroundColor: dark ? "#011217" : "#E2F1EE",
        color: dark ? "#F2F9F8" : "#011E25",
      }}
    >
      {/* Ambient liquid-glass wash */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        initial={false}
        animate={{
          background: `radial-gradient(38% 27% at 50% 68%, ${item.accent}${
            dark ? "33" : "38"
          }, transparent 74%)`,
        }}
        transition={{ duration: reduce ? 0 : 0.6, ease: "easeInOut" }}
      />

      <div
        className="relative grid w-full max-w-2xl text-center"
        aria-live="polite"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={index}
            style={{ gridArea: "1 / 1" }}
            initial={
              reduce ? false : { opacity: 0, y: 16, filter: "blur(6px)" }
            }
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={
              reduce ? undefined : { opacity: 0, y: -10, filter: "blur(6px)" }
            }
            transition={{ duration: 0.5, ease: [0.16, 0.84, 0.28, 1] }}
          >
            <h2 className="m-0 font-display text-[clamp(36px,8vw,68px)] font-bold leading-[1.02]">
              {item.label}
            </h2>
            <p
              className="mt-3 text-[15px]"
              style={{ color: dark ? "#9CC5C0" : "#2E484F" }}
            >
              {LINES[index]}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <MeniscusTabBar
        className="relative"
        value={index}
        onChange={setIndex}
        theme={dark ? "dark" : "glass"}
        stiffness={s.stiffness}
        liquid={s.liquid}
        height={s.height}
      />

      <p
        className="relative m-0 text-[13px]"
        style={{ color: dark ? "#88B5B0" : "#2E484F" }}
      >
        Tap a tab, or drag the liquid glass bead along the meniscus bar.
      </p>
    </div>
  );
}
