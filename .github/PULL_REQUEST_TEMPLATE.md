## Pull Request Description

- [ ] Add a new independent source in `sources/<lang>/<id>.json`
- [ ] Update / fix an existing source
- [ ] Add or improve a shared template in `_templates/<name>.json`

### Details
- **Site URL:** (e.g. `https://example.com`)
- **Template (`extends`):** (`madara`, `mangathemesia`, `origines`, `pizzareader`, `fuzzydoodle`, `mmrcms`, `scanreader`, `iken`, `blossomscans`, or `custom`)
- **Language:** (`fr`, `en`, `es`, `zh`, ...)
- **Rating:** (`SFW` / `18+` with `"nsfw": true`)

### Checklist
- [ ] Created as a single independent file (`node scripts/new-source.mjs ...` or copied from `_examples/`)
- [ ] Filename matches `"id"` exactly (`sources/<lang>/<id>.json`), and folder matches `"lang"`
- [ ] `"baseUrl"` does **not** end with `/`
- [ ] Tested inside KumoYomi (**Sources & Repos** → **Import JSON** + **Inspect** debugger: catalogue, search, details, chapters, reader pages)
- [ ] `node scripts/validate-and-build.mjs --check` passes (no need to edit `index.json`, `bundle.json`, or `README.md` manually — CI regenerates them after merge!)
