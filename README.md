# KumoYomi Extensions Source

Official modular community repository for [**KumoYomi**](https://github.com/KumoYomi/kumoyomi) (`v0.6.0+`).

**Every source is its own small, independent JSON file** in `sources/<lang>/<id>.json` — contributors never edit a giant monolithic file. Theme-based sites extend one of the 9 shared templates in `_templates/` in **~8 lines of JSON**.

---

## Use This Repository in KumoYomi

1. Open **KumoYomi** → **Sources & Repos**.
2. Paste this repository URL and click **Add repository**:
   ```text
   https://github.com/KumoYomi-Sources/extensions-source
   ```
   *(Direct raw manifest: `https://raw.githubusercontent.com/KumoYomi-Sources/extensions-source/main/index.json`, or standalone bundle: `bundle.json`.)*
3. **1-click install link**: [Open on kumoyomi.github.io](https://kumoyomi.github.io/?add-repo=https://github.com/KumoYomi-Sources/extensions-source).

> **Tip — Want even more languages & sites?** Inside **KumoYomi → Sources & Repos**, you can also paste **`https://github.com/keiyoushi/extensions-source`** directly. KumoYomi's built-in importer scans 26+ languages (`fr`, `en`, `es`, `zh`, `ja`, `ko`, `pt`, `de`, ...) and installs any compatible theme or custom-recipe source directly from GitHub.

---

## Shared Templates (`_templates/`)

<!-- TEMPLATES_TABLE_START -->
| Template ID | File | Sources using it |
| :--- | :--- | :---: |
| `blossomscans` | [`_templates/blossomscans.json`](./_templates/blossomscans.json) | 2 |
| `fuzzydoodle` | [`_templates/fuzzydoodle.json`](./_templates/fuzzydoodle.json) | 1 |
| `iken` | [`_templates/iken.json`](./_templates/iken.json) | 0 |
| `madara` | [`_templates/madara.json`](./_templates/madara.json) | 7 |
| `mangathemesia` | [`_templates/mangathemesia.json`](./_templates/mangathemesia.json) | 2 |
| `mmrcms` | [`_templates/mmrcms.json`](./_templates/mmrcms.json) | 1 |
| `origines` | [`_templates/origines.json`](./_templates/origines.json) | 1 |
| `pizzareader` | [`_templates/pizzareader.json`](./_templates/pizzareader.json) | 2 |
| `scanreader` | [`_templates/scanreader.json`](./_templates/scanreader.json) | 2 |
<!-- TEMPLATES_TABLE_END -->

---

## Available Sources (`sources/<lang>/<id>.json`)

<!-- SOURCES_TABLE_START -->
| ID | Name | Lang | Template | Rating | Website | Config |
| :--- | :--- | :---: | :--- | :---: | :--- | :--- |
| `aniverse-fr` | **Aniverse** | `FR` | _custom_ | SFW | [https://aniverse.fr](https://aniverse.fr) | [`sources/fr/aniverse-fr.json`](./sources/fr/aniverse-fr.json) |
| `astralmanga-fr` | **AstralManga** | `FR` | _custom_ | SFW | [https://astral-manga.fr](https://astral-manga.fr) | [`sources/fr/astralmanga-fr.json`](./sources/fr/astralmanga-fr.json) |
| `bigsolo-fr` | **BigSolo** | `FR` | _custom_ | SFW | [https://bigsolo.org](https://bigsolo.org) | [`sources/fr/bigsolo-fr.json`](./sources/fr/bigsolo-fr.json) |
| `blossom-scans-fr` | **Blossom Scans** | `FR` | `blossomscans` | SFW | [https://blossom-scans.fr](https://blossom-scans.fr) | [`sources/fr/blossom-scans-fr.json`](./sources/fr/blossom-scans-fr.json) |
| `blue-solo-fr` | **Blue Solo** | `FR` | _custom_ | SFW | [https://mangadex.org](https://mangadex.org) | [`sources/fr/blue-solo-fr.json`](./sources/fr/blue-solo-fr.json) |
| `dassou-scan-fr` | **Dassou Scan** | `FR` | _custom_ | SFW | [https://dassouscan.com](https://dassouscan.com) | [`sources/fr/dassou-scan-fr.json`](./sources/fr/dassou-scan-fr.json) |
| `devil-scan-fr` | **Devil Scan** | `FR` | _custom_ | SFW | [https://devilscan.com](https://devilscan.com) | [`sources/fr/devil-scan-fr.json`](./sources/fr/devil-scan-fr.json) |
| `fmteam-fr` | **FMTEAM** | `FR` | `pizzareader` | SFW | [https://fmteam.fr](https://fmteam.fr) | [`sources/fr/fmteam-fr.json`](./sources/fr/fmteam-fr.json) |
| `furyosquad-fr` | **FuryoSquad** | `FR` | _custom_ | SFW | [https://www.furyosociety.com](https://www.furyosociety.com) | [`sources/fr/furyosquad-fr.json`](./sources/fr/furyosquad-fr.json) |
| `hentai-origines-fr` | **Hentai Origines** | `FR` | `origines` | `18+` | [https://hentai-origines.com](https://hentai-origines.com) | [`sources/fr/hentai-origines-fr.json`](./sources/fr/hentai-origines-fr.json) |
| `hentai-scan-reader-fr` | **Hentai Scan Reader** | `FR` | `scanreader` | `18+` | [https://hentai.scanreader.net](https://hentai.scanreader.net) | [`sources/fr/hentai-scan-reader-fr.json`](./sources/fr/hentai-scan-reader-fr.json) |
| `hentai-scantrad-fr` | **Hentai-Scantrad** | `FR` | `madara` | `18+` | [https://hentai-scantrad.org](https://hentai-scantrad.org) | [`sources/fr/hentai-scantrad-fr.json`](./sources/fr/hentai-scantrad-fr.json) |
| `hentaizone-fr` | **HentaiZone** | `FR` | `madara` | `18+` | [https://hentaizone.xyz](https://hentaizone.xyz) | [`sources/fr/hentaizone-fr.json`](./sources/fr/hentaizone-fr.json) |
| `lelmanga-fr` | **Lelmanga** | `FR` | `mangathemesia` | SFW | [https://www.lelmanga.com](https://www.lelmanga.com) | [`sources/fr/lelmanga-fr.json`](./sources/fr/lelmanga-fr.json) |
| `lelscan-vf-fr` | **Lelscan-VF** | `FR` | `fuzzydoodle` | SFW | [https://www.lelscanfr.com](https://www.lelscanfr.com) | [`sources/fr/lelscan-vf-fr.json`](./sources/fr/lelscan-vf-fr.json) |
| `ma-brute-fr` | **Ma Brute** | `FR` | `madara` | `18+` | [https://mabrute.com](https://mabrute.com) | [`sources/fr/ma-brute-fr.json`](./sources/fr/ma-brute-fr.json) |
| `manga-corporation-fr` | **Manga-Corporation** | `FR` | `pizzareader` | SFW | [https://manga-corporation.com](https://manga-corporation.com) | [`sources/fr/manga-corporation-fr.json`](./sources/fr/manga-corporation-fr.json) |
| `manga-scantrad-fr` | **Manga-Scantrad** | `FR` | `madara` | SFW | [https://manga-scantrad.com](https://manga-scantrad.com) | [`sources/fr/manga-scantrad-fr.json`](./sources/fr/manga-scantrad-fr.json) |
| `mangahub-fr` | **MangaHub.fr** | `FR` | `madara` | SFW | [https://mangahub.fr](https://mangahub.fr) | [`sources/fr/mangahub-fr.json`](./sources/fr/mangahub-fr.json) |
| `mangamoins-fr` | **MangaMoins** | `FR` | _custom_ | SFW | [https://mangamoins.com](https://mangamoins.com) | [`sources/fr/mangamoins-fr.json`](./sources/fr/mangamoins-fr.json) |
| `mangas-origines-fr` | **Mangas Kaï** | `FR` | _custom_ | SFW | [https://mangaskai.com](https://mangaskai.com) | [`sources/fr/mangas-origines-fr.json`](./sources/fr/mangas-origines-fr.json) |
| `noble-scans-fr` | **Noble Scans** | `FR` | `blossomscans` | `18+` | [https://noble-scans.com](https://noble-scans.com) | [`sources/fr/noble-scans-fr.json`](./sources/fr/noble-scans-fr.json) |
| `pantheon-scan-fr` | **Pantheon Scan** | `FR` | `madara` | SFW | [https://pantheon-scan.com](https://pantheon-scan.com) | [`sources/fr/pantheon-scan-fr.json`](./sources/fr/pantheon-scan-fr.json) |
| `poseidon-scans-fr` | **Poseidon Scans** | `FR` | _custom_ | SFW | [https://poseidon-scans.net](https://poseidon-scans.net) | [`sources/fr/poseidon-scans-fr.json`](./sources/fr/poseidon-scans-fr.json) |
| `punk-records-fr` | **Punk Records** | `FR` | _custom_ | SFW | [https://punkrecordz.com](https://punkrecordz.com) | [`sources/fr/punk-records-fr.json`](./sources/fr/punk-records-fr.json) |
| `scan-manga-fr` | **Scan-Manga** | `FR` | _custom_ | SFW | [https://m.scan-manga.com](https://m.scan-manga.com) | [`sources/fr/scan-manga-fr.json`](./sources/fr/scan-manga-fr.json) |
| `scan-reader-fr` | **Scan Reader** | `FR` | `scanreader` | SFW | [https://scanreader.net](https://scanreader.net) | [`sources/fr/scan-reader-fr.json`](./sources/fr/scan-reader-fr.json) |
| `scan-vf-fr` | **Scan VF** | `FR` | `mmrcms` | SFW | [https://www.scan-vf.net](https://www.scan-vf.net) | [`sources/fr/scan-vf-fr.json`](./sources/fr/scan-vf-fr.json) |
| `scantrad-union-fr` | **Scantrad Union** | `FR` | _custom_ | SFW | [https://scantrad-union.com](https://scantrad-union.com) | [`sources/fr/scantrad-union-fr.json`](./sources/fr/scantrad-union-fr.json) |
| `solaris-scans-fr` | **Solaris Scans** | `FR` | _custom_ | SFW | [https://solaris-scans.fr](https://solaris-scans.fr) | [`sources/fr/solaris-scans-fr.json`](./sources/fr/solaris-scans-fr.json) |
| `sushi-scan-fr` | **Sushi-Scan** | `FR` | `mangathemesia` | SFW | [https://sushiscan.net](https://sushiscan.net) | [`sources/fr/sushi-scan-fr.json`](./sources/fr/sushi-scan-fr.json) |
| `toon-fr` | **Toon FR** | `FR` | `madara` | `18+` | [https://toonfr.com](https://toonfr.com) | [`sources/fr/toon-fr.json`](./sources/fr/toon-fr.json) |
| `twatt-fr` | **Twatt** | `FR` | _custom_ | SFW | [https://twatt.fr](https://twatt.fr) | [`sources/fr/twatt-fr.json`](./sources/fr/twatt-fr.json) |
| `x-manga-fr` | **X-Manga** | `FR` | _custom_ | `18+` | [https://x-manga.org](https://x-manga.org) | [`sources/fr/x-manga-fr.json`](./sources/fr/x-manga-fr.json) |
| `yurei-scan-fr` | **Yurei Scan** | `FR` | _custom_ | SFW | [https://yurei-scan.fr](https://yurei-scan.fr) | [`sources/fr/yurei-scan-fr.json`](./sources/fr/yurei-scan-fr.json) |
<!-- SOURCES_TABLE_END -->

---

## Add a New Independent Source (1 File, ~8 Lines)

You **do not** need to edit `index.json`, `bundle.json`, or `README.md` manually. GitHub Actions validates every PR and regenerates those files automatically on merge.

### Quickest Way — Generator CLI

```bash
# Theme-based site (creates a tiny 8-line file in sources/fr/atelier-scans-fr.json)
node scripts/new-source.mjs --name "Atelier Scans" --url "https://atelier-scans.example" --lang fr --template madara

# Custom SSR HTML, REST JSON API, or <script> JSON hydration starter
node scripts/new-source.mjs --name "My Site" --url "https://mysite.example" --lang en --template custom-json
```

See starter templates in [`_examples/`](./_examples), full contribution rules & AI-assisted PR prompt in [`CONTRIBUTING.md`](./CONTRIBUTING.md), and the complete parser schema in [**KumoYomi `docs/ADDING_SOURCES.md`**](https://github.com/KumoYomi/kumoyomi/blob/main/docs/ADDING_SOURCES.md).

### Validate Locally Before Opening a PR

```bash
node scripts/validate-and-build.mjs --check
```

### Feasibility at a Glance

- **Easy (~8 lines)**: Sites matching any of the 9 templates (`madara`, `mangathemesia`, `origines`, `pizzareader`, `fuzzydoodle`, `mmrcms`, `scanreader`, `iken`, `blossomscans`).
- **Easy / Medium**: Server-rendered HTML, REST JSON / `json-html` APIs, `numberedPages` + `stripTokensFromScript`, `clientFilterFields` / `clientPaginate`, or inline `<script>` JSON hydration (`__NEXT_DATA__`, `ts_reader.run`) via `request.scriptJson`.
- **Unsupported today**: Canvas tile descrambling, per-request JS AES/HMAC payload signing, or multi-step dynamic login/CSRF flows.
