# rbxeyes

An independent, English-language Roblox redeem-code tracker. The site publishes
manual source snapshots, exact reward wording, cutoff reports and in-game redemption
steps. Players can search and filter a game's full code history, copy a code or a
link to it, and mark codes redeemed in their current browser.

| Guide | Route |
| --- | --- |
| +1 Anime Eyes | `/` |
| Attack on Titan Revolution | `/codes-for-aotr/` |
| Steal a Balut | `/steal-a-balut-codes/` |

The site also includes its editorial methodology, privacy policy, terms and a
static 404 page.

## Local development

Use Node 20+ and the pnpm version pinned in `package.json`. With Corepack,
prefix the commands with `corepack` if `pnpm` is unavailable on your PATH.

```sh
pnpm install --frozen-lockfile
pnpm dev
pnpm validate   # check the source data
pnpm check      # Astro and TypeScript diagnostics
pnpm test       # code grouping, anchors and date formatting
pnpm build      # validate data and write the static site to dist/
pnpm preview    # serve that build locally
pnpm og         # regenerate the original 1200 × 630 share image
```

Astro produces static HTML with Vite. The code list, sources and disclosure
panels work without JavaScript. Clipboard controls, filtering and local
redemption marks progressively enhance the page.

## Canonical origin

The deployed origin is [rbxeyes.pages.dev](https://rbxeyes.pages.dev/). Astro's
`site` setting drives canonical links, social metadata, JSON-LD, robots,
sitemap, `llms.txt` and the ads.txt host. The build accepts an HTTPS origin
through the shell or the Vite `.env` file. Shell configuration takes priority.

```sh
SITE_URL=https://preview.example.org pnpm build
```

The build publishes `/sitemap.xml` alongside the existing
`/sitemap-index.xml` and its shard files. The 404 page carries
`noindex, follow` and is excluded from the sitemap.

`rbxeyes.com` is a prospective custom domain. Set `SITE_URL` to it after the
owner confirms domain control and the HTTPS routes work. If the platform
supports it, redirect the former public origin to the corresponding paths on
the chosen domain and update the sitemap submission at the same time.

## Updating code data

Edit the game's JSON in `src/data/`. Editorial copy and redemption steps live
in `src/lib/games.ts`. [SOURCE.md](./SOURCE.md) records where the existing data
came from.

- Keep the exact code and source reward text. Record spelling and reward
  disagreements in `note` with links to the publications.
- Use `active` when at least two independent publishers agree at the read time,
  `needs-check` for partial or conflicting evidence and `expired` when a
  publisher explicitly lists the code as expired or removed.
- Keep `lastChecked` as the actual source-read date. `sourceUpdated` contains
  the distinct published or updated dates of the cited source documents.
- When a cited publication prints a cutoff for the same spelling, add
  `reportedExpiry` with its ISO UTC-calendar `date`, source URL and
  `approximate` boolean. An earlier date goes to “Past reported expiry” in
  the next build. The listing retains the original source status, exact
  spelling and cutoff attribution. Dates without a cutoff time stay in the
  original status on the date itself. The build performs no live recheck.
- Confirm Roblox experience URLs and preserve who verified or shared them.
  Update `SOURCE.md` with changes to provenance.

`pnpm validate` checks valid dates, source references, independent source
domains for active codes, status names, duplicates and required notes.

## Optional advertising

Advertising is off unless a valid real publisher is configured. The default
build emits a comment-only `ads.txt`, with no Google script or ad units.

| Build variable | Purpose |
| --- | --- |
| `PUBLIC_ADSENSE_CLIENT` | Publisher identifier with `pub-` or `ca-pub-` and 10–20 digits |
| `PUBLIC_ADSENSE_SLOT_TOP` | 8–20 digits for the placement after the reported-active section |
| `PUBLIC_ADSENSE_SLOT_BOTTOM` | 8–20 digits for the placement after the redemption guide |

A valid publisher enables the Google library and its seller entry. Both a
publisher and the placement's slot are required to show a labelled placement.
The privacy page reflects the build setting. Configure any required publisher
consent tooling before enabling advertising.
