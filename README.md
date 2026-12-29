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

`assets/*.png` were captured 2026-12-27 from the live sites, 1 viewport each. Re-capture
with any screenshot tool if a site changes. `dukespoboys.com` was left out on purpose
(holding page); once the Duke's menu demo is ready it can become a fourth "demo" card.
`NG Electrical Services` was removed 2026-12-29 — that rebuild isn't live yet, so it isn't
Zeph's work on display.

## GitHub links

None — project repos are private. Website cards link only to the live site; the two case
notes describe how the automation works without exposing the implementation. `hosp-core`
stays private: it is the commercial product (pricing, marketing, research and prompts live
in the repo), so publishing it would give away the business playbook.

## Project list

The site is portfolio-first, not a sales page — there is no pricing anywhere on it. Live work
cards live under "Live projects"; the security sample under "Security work". Pricing lives in
`~/Workspace/repos/cairn-services/docs/04-service-tiers.md` and in the cairn-services project only.
