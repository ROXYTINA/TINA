# Portfolio redesign — design

Site: tinas.app (React 19 + Vite, inline-style components in `src/components`, theme tokens in `src/theme.js`).

## Intent

The site is for recruiters and engineers deciding whether to talk to Sopheakanha about an internship or junior role in cloud or full-stack work. Within a minute they should know who Sopheakanha is, what they have built, and that the cloud credentials are real — then either open a project or send an email.

Today every section looks the same (a fake terminal command over a box), the strongest proof (11 Credly badges, a national Top 10 finish) sits near the bottom, and the intro leads with "Beginner Full Stack Developer".

## Goals

- Lead with what a visitor needs: name, what they build, what they are looking for, and proof.
- Projects come straight after the intro and read as real work: what it does, role, stack, live link, code link.
- Keep the identity: dark navy `#0d0d1a`, pink `#ff6eb4`, JetBrains Mono + Plus Jakarta Sans.
- The terminal idea is used once, as the intro's signature moment, not as every section's heading.
- Works on phones (375 px), keyboard focus visible, reduced motion respected.

## Non-goals

- No new framework, router, CMS or CSS library. Stay with React + Vite and the existing inline-style + `<style>` approach.
- Experience section stays hidden until there are real jobs (its data is placeholders).
- No blog, no dark/light toggle.

## Anti-goals

- A generic template look: identical rounded cards for everything, all-caps eyebrow labels, a gradient hero with a big stat row as decoration.
- Fake content: placeholder copy, invented metrics, the wrong project description.
- Heavier than today: no large new dependencies; Lighthouse performance should not drop.

## Constraints

- Static hosting from `/var/www/kanha` (nginx, built `dist/` copied over) and possibly Cloudflare Pages later; no server code.
- Contact form uses EmailJS through `VITE_EMAILJS_*` / `VITE_CONTACT_EMAIL` at build time; those values are not in the repo.
- CSP meta tag in `index.html` limits scripts, fonts and connections (GitHub API, EmailJS, Credly images are allowed).
- A site-wide `section` style in `src/index.css` adds padding; new inner blocks must not use `<section>` unless they want it.

## Approaches considered

1. **Restructure and restyle within the current identity** (picked). New section order and layouts, terminal used once, same colours and fonts. Keeps what already feels like theirs, fixes the story and the sameness, and reuses the just-finished Achievements redesign.
2. **New visual identity** (new palette and type). Bigger change, but throws away the recognisable pink/terminal look and the new Achievements work, for no gain the visitor would notice.
3. **Content-only pass** (reorder and fix copy, keep the visuals). Cheapest, but leaves every section looking the same, which is half the problem.

Approach 1 was approved with the section plan below.

## The design

Section order and nav (Sidebar items follow this order):

1. **Intro (Home)**
   - Name, one sentence on what they build, an availability line, two buttons: *See my projects* (scrolls to Projects) and *Email me* (mailto).
   - Three facts under the buttons, each linking to its proof: "2 live projects" → Projects, "11 cloud badges" → Badges, "Top 10 national finalist" → Key achievement. Counts come from the data (projects list length, BADGES length), not hard-coded.
   - The code window stays as the one terminal moment, rewritten so it says true things (name, focus, stack, availability) instead of filler.
2. **Projects**
   - Each pinned project is a large feature block: screenshot, one-line purpose, their role, stack tags, *Live site* and *Code* links. Alternate image left/right on desktop; stack on mobile.
   - The live GitHub repo list becomes a compact "More on GitHub" strip (top few repos by recent update) with a link to the profile.
3. **Achievements** — the redesigned badge inspector/timeline and Key achievement, unchanged except the section heading style.
4. **About** — About and Skills merged: a short paragraph (ITC, year 4, ICE), and skills grouped by use (e.g. Frontend, Backend, Cloud & DevOps, Languages) instead of a flat list of 23.
5. **Contact** — email, GitHub, LinkedIn, Credly links, and the form (works once the EmailJS values are set at build time; until then the form shows a plain "email me directly" fallback rather than a broken send).

Section headings: a consistent quiet heading (title + one line of context) replaces the per-section fake commands. The `$ ls -la ~/...` style survives only inside the intro's code window.

Content fixes included: 1 Apply description, "interacted systems" wording in the intro, About typos ("curently persuing", "that meaningful").

## Left to the builder

- Exact spacing, type scale and motion details within the identity above.
- How the intro's code window is laid out and animated (one load moment at most).
- Component split (it is fine to reuse `TerminalChrome`/`SubHeading` from `Achievements.jsx` by moving them to `UI.jsx`).
- Whether the GitHub strip shows 4 or 6 repos.

## Calls to check (Sopheakanha's answers needed)

- The availability line: role and timing.
- Real description and their role for each pinned project; screenshots for each.
- The one-sentence intro line.
- Site copy is written in first person.
