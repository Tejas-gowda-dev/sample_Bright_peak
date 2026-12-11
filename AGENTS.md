# Coding Agent Design & UI Rules

## Strict Prohibitions — Never Add Any of the Following

The coding agent is strictly forbidden from adding any of the following patterns anywhere in the codebase or UI:

1. **No tags and pills** — Never use pill badges, chip tags, or `rounded-full` status/category labels.
2. **No negative letter spacing** — Never use `tracking-tight`, `tracking-tighter`, `tracking-[-...]`, or negative `letter-spacing` CSS values.
3. **No excessive italics** — Never italicize words in headings, display text, or accent phrases.
4. **No instrument serif** — Never load or use the `Instrument Serif` font family.
5. **No over-detailed interface** — Avoid cluttered UI chrome, micro-telemetry panels, or dense control bars.
6. **No dividers everywhere** — Do not litter sections and cards with horizontal rules (`border-t`, `border-b`, `<hr>`); separate content using generous whitespace.
7. **No stacked shades and transparencies** — Do not layer translucent containers inside translucent containers (`bg-white/60` on `bg-white/80`, etc.); use clean, solid surface colors.
8. **No bordered boxes around everything** — Do not wrap every stat, bullet point, sub-item, or paragraph in a bordered box; let typography and layout spacing organize content.
9. **No overly detailed diagrams** — Keep visual illustrations and device mockups clean, focused, and easy to scan at a glance.
10. **No code breadcrumbs** — Never display fake file paths, `//` comments, bracketed tokens (`[SLOT]`), or terminal breadcrumbs in the UI.
11. **No numbered sections** — Never prefix section headings, steps, cards, or items with numbers (`01`, `02`, `Step 1`, `01.`, `1/4`).
12. **No eyebrow labels** — Never place small kicker or eyebrow labels above section titles or card headings.
13. **No dithering** — Never apply dither patterns, film grain, or noise textures.
14. **No ASCII images** — Never use ASCII art or text-based diagrams.
15. **No squiggles** — Never use wavy underlines, squiggly SVG paths, or decorative doodles.
16. **No all-caps subtitles** — Never style subtitles, subheadings, or labels in `uppercase` / all-caps.
17. **No full stops in titles** — Never end headlines, section titles, or card headings with a period (`.`).
18. **No gradient backgrounds** — Never use `bg-gradient-to-*`, `linear-gradient`, or `radial-gradient` backgrounds; use flat, solid surfaces (`#FFFFFF`, `#F2F8F6`, `#011E25`, `#02998D`).
