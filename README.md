# R.A.D.A.R. Intelligence Engine

A structured intelligence workflow by Dusty Lyn McLean: Retrieve, Analyze, Document, Advise, Report.

A local-first research prototype. Enter evidence manually, synthesize findings, frame three strategic options, and produce an executive summary and decision-pack preview. AI outputs are drafts, not independently verified facts.

## Quick start

Requires Node.js 22+ and npm. From the repository:

```sh
npm ci
npm run dev
```

Open http://127.0.0.1:3000. For local AI, install Ollama, start it if not running, and run `ollama pull qwen2.5:3b`.  Configure another downloaded local model with the OLLAMA_MODEL environment variable before starting. The default is a lightweight model; inference speed and quality depend on hardware.

If local inference fails, explicitly labeled manual draft templates keep the workflow usable. No cloud AI service, API key, hosted fonts, or runtime CDN is needed. Initial installation and model downloads require internet. The app does not fetch source URLs automatically; paste your evidence yourself.

## Build and verify

```sh
npm test
npm run typecheck
npm run build
npm start
```

Open http://127.0.0.1:4173 for the built application using its local API. Do not expose the development/preview server on a public network.

## Architecture

React UI → loopback Vite API → downloaded Ollama model. Analysis and recommendations are validated for expected structure. User-entered source data is sent only to the loopback Ollama service; no remote inference fallback.

## Limitations

Research prototype; human review is essential. Model output can be inaccurate. The report includes an on-screen decision-pack preview, not an exported slide deck.

## Licensing

The original methodology is proprietary. This public source has no open-source license grant; contact the author for reuse permission.
