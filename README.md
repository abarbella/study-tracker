# Study Tracker

Applicazione web sviluppata durante il percorso di formazione tecnica per tracciare argomenti di studio, stato di avanzamento (`todo`, `doing`, `done`) e percentuale di completamento.

## Requisiti

- Node.js (LTS)
- `pnpm`

## Comandi principali

- `pnpm install` — installa le dipendenze
- `pnpm test` — esegue gli unit test con `node --test`
- `pnpm lint` — controlla il codice con ESLint
- `pnpm format` — formatta i file con Prettier
- `pnpm dlx serve .` — avvia un server locale per provare la UI su `http://localhost:3000/public/`

## Struttura

- `src/topics.js` — funzioni pure e immutabili per la gestione dei topic
- `src/topics.test.js` — unit test della logica
- `public/index.html` e `public/app.js` — interfaccia DOM con salvataggio su `localStorage`

## Diario

### Modulo 1 — Setup Git e GitHub

- Inizializzato il repository `study-tracker` con `.gitignore` e flusso di lavoro a branch dedicati + Pull Request su `main` protetto.

### Modulo 2 — Toolchain JavaScript

- Configurato il progetto con `pnpm`, `package.json`, Prettier ed ESLint per mantenere formattazione e qualità del codice coerenti.

### 21/12/2026 — Modulo 3: logica pura, test e prima UI

- Implementate le funzioni pure e immutabili in `src/topics.js` (`createTopic`, `addTopic`, `updateStatus`, `removeTopic`, `filterByStatus`, `getProgress`) con ES Modules.
- Aggiunta la suite di 7 unit test in `src/topics.test.js` con `node:test` e `node:assert/strict`, verificando anche l'immutabilità degli array.
- Completata la configurazione di ESLint (`@eslint/js` + `globals` Node/browser) e verificato tutto con `pnpm format`, `pnpm lint` e `pnpm test`.
- Realizzata la prima interfaccia in `public/index.html` e `public/app.js` con rendering DOM, salvataggio persistente in `localStorage` e test locale tramite `pnpm dlx serve .`.
