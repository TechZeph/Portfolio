# Portfolio site (static, no build step)

Single `index.html` + four screenshots in `assets/`. Push this repo public and turn on
GitHub Pages — it becomes `https://<github-username>.github.io/portfolio/` for free, in
under two minutes, with no domain, no framework and nothing to keep updated.

## Before pushing (1 thing)

1. The contact address in `index.html` is currently `techzeph@gmail.com` (taken from your
   git commit emails) — swap it for a dedicated business address when you have one.

## Publish

```bash
cd ~/Workspace/repos/portfolio
git init -b main
git add -A && git commit -m "portfolio: projects"
gh repo create portfolio --public --source=. --push   # or create on github.com and push
# then: repo Settings -> Pages -> Source: Deploy from a branch -> main / (root) -> Save
```

GitHub Pages URL: `https://<username>.github.io/portfolio/`

## Alternatives, if you stop paying for techzeph.co.uk

- **Cloudflare Pages** — connect the repo, auto-deploy on push, free, faster than Pages.
- A custom domain later (e.g. `.co.uk`) can be pointed at Pages/Cloudflare in 10 minutes
  without touching the code.

## Screenshots

`assets/*.webp` are **hero-only** screenshots captured 2026-12-29 from the live sites at a
1280px viewport: the clip runs from the top of the page (header nav included) down to the
bottom of the first `section.hero`, so each card shows the first screen only — no mid-section
crops. Saved 1000px wide (WebP, quality 84). Re-capture the same way if a site changes:
`node scripts/hero-shot.js https://site out.png` (viewport 1280x900, clips from page top down to
the bottom of `section.hero`), then downscale to 1000px wide WebP — see the comment at the top
of that script.
`dukespoboys.com` was left out on purpose (holding page); once the Duke's menu demo is ready
it can become another "demo" card.
`NG Electrical Services` was removed 2026-12-29 — that rebuild isn't live yet, so it isn't
Zeph's work on display.

## Security reports

`assets/` holds three PDFs, all anonymised/redacted copies:

| File | What it is |
|---|---|
| `external-security-assessment-phases-1-5.pdf` | External security assessment, Phases 1–5 — technical report, 69 pp (Annexes A–H) |
| `external-security-assessment-phases-1-5-plain-english.pdf` | Same assessment, plain-English companion, 16 pp |
| `sample-security-assessment.pdf` | Home-network assessment sample, 6 pp |

The Phases 1–5 pair is the **portfolio edition** of a real authorised external assessment
(redacted: client name, companies, people, partner agencies, domains, IPs and tracking IDs →
labels). Source of truth is
`~/Workspace/repos/cairn-services/reports/floorgiants-endtoend-2026-12-28/portfolio-redacted/`
(mirrors in the engagement repo and the vault); the redaction scripts and mapping stay in
`cairn-services/scripts/` and are never published. Rebuild with `build_report_pdf.py` on the
specs in that folder. **Publishing needs the client's consent** — the engagement is real, even
though the copy is anonymised.

## GitHub links

None — project repos are private. Website cards link only to the live site; the two case
notes describe how the automation works without exposing the implementation. `hosp-core`
stays private: it is the commercial product (pricing, marketing, research and prompts live
in the repo), so publishing it would give away the business playbook.

## Project list

The site is portfolio-first, not a sales page — there is no pricing anywhere on it. Live work
cards live under "Live projects"; the three redacted reports under "Security work". Pricing lives in
`~/Workspace/repos/cairn-services/docs/04-service-tiers.md` and in the cairn-services project only.
