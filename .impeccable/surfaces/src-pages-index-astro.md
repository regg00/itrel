---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/pages/en/index.astro"]
---

# Surface brief: home page (FR `/`, EN `/en`)

Scope: replace the itrel home page (both locales). Mode: Persuade.
Audience: Québec SMB owners with no IT team; contract buyers at large orgs (see PRODUCT.md).
Job: believe one senior person covers the whole stack, then email or LinkedIn.
Proof: real mandates (Vooban, Desjardins, Élections Québec, iA, Agri-Marché, MTQ, Multiver), certifications, open-source repos.
Constraints: Astro 4 static, GitHub Pages; Bencho React blocks as islands (Pro licence: repo is public, do not commit block source without the owner's decision); FR default, EN equal; keep itrel wordmark + dot-and-bar mark.
User steer: "think of my consulting services as a software company"; chose the dark launch-page variation.

## Direction contract

THESIS: itrel presented as a software product launch: the consulting practice is the product, its changelog is the career. Refuses the consultant-brochure default (headshot, services cards, testimonials).

OWN-WORLD: graphite ground #0E0F12, raised panels #15171B with hairline #26282E rules, ink #F4F4F5, muted #8B8D98, one orange #FF5A1F for the action and the rolling word, green #22C55E only for completed work. Geist for everything, Geist Mono only for versions, durations and counts. Product-UI panels, status rows, release notes.

STORY: visitor sees the work happening (a live log of support, systems, network and DevOps tasks closing into checks), understands the breadth in the services list, trusts the named mandates in the changelog, then emails.

FIRST VIEWPORT: nav (mark, Services, Méthode, Changelog, FR|EN, Me joindre). Centred three-line headline "Votre / [rolling role in orange] / sans l'embauche." with one line of support copy, then a wide live activity log panel (~1100px) whose header carries the availability status and the primary "Démarrer un mandat" email action.

FORM: grounded "Launch page, dark", safer-register round 3 variation of the launch page; seed: 29137a728fe4bde2 — user chose "Launch page, dark" after steering "think of my consulting services as a software company" and "i like the launch page and dev tools".

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"

Signature interaction: the hero activity log (Bencho agent-run) plays on load; rows open to show their output. Motion grammar: one exponential ease-out (cubic-bezier(.22,1,.36,1)); slot-text roll on the headline; flow-canvas run in "Méthode" when it scrolls into view; glyph-button on the final email action.
