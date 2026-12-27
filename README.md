# Portfolio site (static, no build step)

Single `index.html` + four screenshots in `assets/`. Push this repo public and turn on
GitHub Pages — it becomes `https://<github-username>.github.io/portfolio/` for free, in
under two minutes, with no domain, no framework and nothing to keep updated.

## Before pushing (2 things)

1. The contact address in `index.html` is currently `techzeph@gmail.com` (taken from your
   git commit emails) — swap it for a dedicated business address when you have one.
2. Check the three case-study blurbs — they are intentionally short and factual; add a
   sentence of outcome (e.g. "replaced a 6-second-loading page with a 0.9s one") if true.

## Publish

```bash
cd ~/Workspace/repos/portfolio
git init -b main
git add -A && git commit -m "portfolio: services, prices, live work"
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

## Editing prices

Prices live in `index.html` under the "What I can do for you" list. Keep the "from £"
prices — they anchor and stop people assuming you are either free or expensive.

Security pricing is in the two `table.tiers` blocks ("Security assessment prices" and "Ongoing monitoring"):
tiers mirror `~/Workspace/repos/cairn-services/docs/04-service-tiers.md` (Surface £295, Trail £745,
Ridge £1,450, Summit £2,950; Watch Lite £99, Watch £249, Watch Pro £449 per month). The tables keep the
same four-column order (name, what you get, turnaround/response, price) because the `@media(max-width:640px)`
CSS restacks them into cards by column position — keep that order if you add rows.
