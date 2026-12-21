# Study Tracker

Applicazione web per tracciare gli argomenti di studio (titolo, modulo, stato, note e link alle risorse), sviluppata in modo incrementale secondo il percorso *learn by doing*.
L'applicazione consente di gestire lo stato di avanzamento (`todo`, `doing`, `done`) e la percentuale di completamento.

## Stack e Strumenti

- **Runtime:** Node.js LTS (`v26.15.0`) gestito tramite `fnm`
- **Package Manager:** `pnpm` (`12.29.0`) gestito tramite Corepack
- **Qualità del codice:** ESLint (flat config) e Prettier
- **Editor:** Visual Studio Code (con estensioni ESLint e Prettier)
- **Versioning:** Git e GitHub (branch `main` protetto, Pull Request e Conventional Commits)

## Struttura attuale del progetto

- `src/index.js` — punto di ingresso dello script Node.js
- `src/topics.js` — funzioni pure e immutabili per gestire gli argomenti di studio
- `src/topics.test.js` — unit test della logica
- `public/index.html` e `public/app.js` — interfaccia web con salvataggio persistente in `localStorage`
- `package.json` — metadati, vincoli (`engines`, `packageManager`), script e dipendenze di sviluppo
- `pnpm-lock.yaml` — lockfile con le versioni esatte delle dipendenze (committato per garantire build riproducibili)
- `eslint.config.js` — configurazione flat config di ESLint (`@eslint/js` e `globals`)
- `.gitignore` — esclusione di `node_modules/`, `.env`, `.DS_Store`, `dist/` e `coverage/`
- `README.md` — documentazione e diario di bordo

## Come avviare il progetto

```powershell
# 1. Installa le dipendenze rispettando il lockfile
pnpm install

# 2. Formatta il codice con Prettier
pnpm format

# 3. Esegui il controllo statico con ESLint
pnpm lint

# 4. Esegui gli unit test
pnpm test

# 5. Avvia lo script Node.js
pnpm start

# Per provare l'interfaccia web su http://localhost:3000/public/
pnpm dlx serve .
```

## Diario

- **16 Dic 2026 — Modulo 0 (Ambiente di lavoro):** Configurato il terminale (PowerShell), installato `fnm` e Node.js LTS (`v26.15.0`), installato e abilitato Corepack con `pnpm` (`12.29.0`), creata la cartella `~/dev/study-tracker` e preparato VS Code con le estensioni ESLint e Prettier.
- **16 Dic 2026 — Modulo 1 (Git e GitHub):** Completati i livelli base di *Learn Git Branching* (locali e remoti 1–6), studiati i Conventional Commits, simulato e risolto un conflitto di merge in locale. Inizializzato il repository Git `study-tracker`, collegato a GitHub con protezione del branch `main` (obbligo di Pull Request), aggiunti `.gitignore` e `README.md` iniziale e aperta la prima PR (`docs/readme`).
- **18 Dic 2026 — Modulo 2 (pnpm e Tooling):** Configurato `package.json` con `"type": "module"`, `"private": true`, `engines`, `packageManager` e gli script `start`, `lint` e `format`. Installate le `devDependencies` (`eslint`, `@eslint/js`, `globals`, `prettier`), creato `eslint.config.js` (flat config) e verificati `pnpm format`, `pnpm lint` e l'avvio pulito di `src/index.js` (`Study Tracker avviato`).
- **21 Dic 2026 — Modulo 3 (Logica pura, test e prima UI):** Implementate le funzioni pure e immutabili in `src/topics.js` (`createTopic`, `addTopic`, `updateStatus`, `removeTopic`, `filterByStatus`, `getProgress`) con ES Modules. Aggiunta la suite di 7 unit test in `src/topics.test.js` con `node:test` e `node:assert/strict`. Realizzata la prima interfaccia in `public/index.html` e `public/app.js` con rendering DOM e salvataggio persistente in `localStorage`.
