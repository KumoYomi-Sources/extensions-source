# Contributing to KumoYomi Sources

Every source in this repository is **one independent declarative JSON file** at `sources/<lang>/<id>.json` — zero executable JS/Kotlin code, zero shared monolithic files.

**Never edit `index.json`, `bundle.json`, or `README.md` manually.** When a Pull Request is merged into `main`, GitHub Actions automatically validates every JSON file and regenerates those files.

---

## Repository Hierarchy

```text
extensions-source/
├── _templates/                    # 9 reusable theme base configs
│   ├── blossomscans.json
│   ├── fuzzydoodle.json
│   ├── iken.json
│   ├── madara.json
│   ├── mangathemesia.json
│   ├── mmrcms.json
│   ├── origines.json
│   ├── pizzareader.json
│   └── scanreader.json
├── _examples/                     # Copy-ready starter files (excluded from index.json)
│   ├── 01-extend-template.json
│   ├── 02-custom-html.json
│   ├── 03-custom-json-api.json
│   └── 04-script-hydration.json
├── sources/
│   └── <lang>/                    # One folder per ISO language code (fr, en, es, zh, ...)
│       └── <id>.json              # One independent file per site
├── scripts/
│   ├── new-source.mjs             # Zero-dependency scaffolder for a single source file
│   ├── convert-mihon.mjs          # 9-theme Mihon/Keiyoushi converter (single or --out-dir batch)
│   └── validate-and-build.mjs     # Validator + index.json / bundle.json / README.md generator
├── index.json                     # Auto-generated repository manifest
└── bundle.json                    # Auto-generated standalone JSON bundle
```

---

## Option 1 — Extend One of the 9 Templates (Recommended, ~8 Lines)

Available templates in [`_templates/`](./_templates):
`madara`, `mangathemesia`, `origines`, `pizzareader`, `fuzzydoodle`, `mmrcms`, `scanreader`, `iken`, `blossomscans`.

Generate a file with the CLI:

```bash
node scripts/new-source.mjs \
  --name "Example Scans" \
  --url "https://example.invalid" \
  --lang fr \
  --template madara \
  --icon "https://example.invalid/favicon.ico"
```

This creates `sources/fr/example-scans-fr.json`:

```json
{
  "id": "example-scans-fr",
  "name": "Example Scans",
  "lang": "fr",
  "extends": "madara",
  "baseUrl": "https://example.invalid",
  "iconUrl": "https://example.invalid/favicon.ico"
}
```

Add `--nsfw` if the site contains adult (`18+`) content.

### Naming & Schema Rules
1. `"id"` **must** match the filename without `.json` (lowercase letters, digits, hyphens only — typically `<site>-<lang>`).
2. The parent folder under `sources/` **must** match `"lang"` (e.g. `sources/fr/...` has `"lang": "fr"`).
3. `"baseUrl"` **must not** end with `/`.
4. `"iconUrl"`, if present, must be a valid `http://` or `https://` URL.
5. Never commit copyrighted covers, chapters, or screenshots — JSON configs only.

---

## Option 2 — Convert an Existing Mihon / Keiyoushi Extension

```bash
# Single extension
node scripts/convert-mihon.mjs --input /path/to/keiyoushi/src/fr/example --out-dir ./sources

# Entire language directory (writes 1 independent file per source into sources/<lang>/<id>.json)
node scripts/convert-mihon.mjs --input /path/to/keiyoushi/src/en --out-dir ./sources
```

Always inspect and test generated configs inside KumoYomi before opening a PR.

---

## Option 3 — Custom Site Configuration (HTML, JSON API, or `<script>` JSON)

Start from the generator (`--template custom-html`, `custom-json`, or `script-json`) or copy one of [`_examples/`](./_examples):
- `_examples/02-custom-html.json` — SSR HTML CSS selectors & `labelMatch`
- `_examples/03-custom-json-api.json` — REST JSON API with `clientFilterFields`, `clientPaginate`, `sortByNumber`
- `_examples/04-script-hydration.json` — Next.js `__NEXT_DATA__` / `ts_reader.run(...)` via `request.scriptJson`

Consult the full schema reference in [**`KumoYomi/docs/ADDING_SOURCES.md`**](https://github.com/KumoYomi/kumoyomi/blob/main/docs/ADDING_SOURCES.md).

### Feasibility Matrix

| Pattern | Feasibility | Notes |
| --- | --- | --- |
| Any of the 9 standard themes | **Easy (~8 lines)** | Extend `_templates/<theme>.json` and override only differences via `vars` or partial blocks. |
| Server-rendered HTML with CSS selectors | **Easy / Medium** | `selector`, fallback `attr` arrays (`["data-src", "src"]`), `labelMatch`, `regex`, `replace`. |
| REST API (`json`) / AJAX HTML (`json-html`) | **Easy / Medium** | `GET`/`POST`, `queryParams`, `formBody`, `jsonBody`, `jsonPath`, `jsonTemplate`, `clientFilterFields`, `sortByNumber`. |
| Inline `<script>` JSON (`__NEXT_DATA__`, `ts_reader.run`) | **Supported** | `responseType: "json"` + `request.scriptJson` (`selector` / `regex`). |
| Sequential / numbered CDN pages + JS token strip | **Supported** | `pages.numberedPages` + `stripTokensFromScript`. |
| Cloudflare / Anti-hotlink sites | **Supported** | Handled via DNR `Referer` injection + compact Cloudflare unlock popup & tab proxy. |
| Canvas tile descrambling / AES-HMAC JS signing / multi-step CSRF login | **Unsupported today** | Requires core parser support in `KumoYomi/kumoyomi`. |

---

## Option 4 — Use an AI Coding Assistant to Add a Source

Give your AI assistant this prompt with the target site URL:

````markdown
Analyze `<TARGET_SITE_URL>` and add one independent KumoYomi JSON source file to `KumoYomi-Sources/extensions-source`:
1. Inspect how `<TARGET_SITE_URL>` loads Popular / Latest / Search, Series details, Chapter list, Chapter page URLs, and image `Referer` requirements.
2. Check the 9 templates in `_templates/` first (`madara`, `mangathemesia`, `origines`, `pizzareader`, `fuzzydoodle`, `mmrcms`, `scanreader`, `iken`, `blossomscans`) — reuse `"extends"` if the site matches one so the file stays minimal (~8-20 lines).
3. If custom, follow `_examples/` and `KumoYomi/docs/ADDING_SOURCES.md` (`request.scriptJson` for `<script>` hydration, `clientFilterFields` if the API has no server-side search, `sortByNumber: "desc"`, `iconUrl`, and `"nsfw": true` if 18+). Report a clear blocker if the site uses canvas descrambling or per-request JS payload encryption.
4. Save strictly one file at `sources/<lang>/<id>.json` (never edit `index.json`, `bundle.json`, or `README.md`), run `node scripts/validate-and-build.mjs --check`, test inside KumoYomi (Sources & Repos → Import JSON + Inspect), and open a PR against `main`.
````

---

## Verification Checklist Before Opening a PR

1. `node scripts/validate-and-build.mjs --check` passes with zero errors.
2. Import your `sources/<lang>/<id>.json` in **KumoYomi → Sources & Repos → Import JSON (.json)** *(import `_templates/<theme>.json` first if testing standalone, though KumoYomi already bundles all 9 built-in templates)*.
3. Test in **Inspect** & **Explore**: Popular/Latest, Search accuracy, cover sharpness, details/genres/status, chapter order, dates, and reader pages.
4. Commit **only** `sources/<lang>/<id>.json` (or `_templates/<name>.json`) and open your PR against `main`.
