# Study Tracker

Applicazione web per tracciare gli argomenti di studio (titolo, modulo, stato, note e link alle risorse), sviluppata in modo incrementale secondo il percorso *learn by doing*.

## Stack e Strumenti

- **Runtime:** Node.js LTS (`v26.15.0`) gestito tramite `fnm`
- **Package Manager:** `pnpm` (`12.29.0`) gestito tramite Corepack
- **Qualità del codice:** ESLint (flat config) e Prettier
- **Editor:** Visual Studio Code (con estensioni ESLint e Prettier)
- **Versioning:** Git e GitHub (branch `main` protetto, Pull Request e Conventional Commits)

## Struttura attuale del progetto

- `src/index.js` — punto di ingresso dell'applicazione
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

# 4. Avvia l'applicazione
pnpm start
```

## Diario

- **16 Dic 2026 — Modulo 0 (Ambiente di lavoro):** Configurato il terminale (PowerShell), installato `fnm` e Node.js LTS (`v26.15.0`), installato e abilitato Corepack con `pnpm` (`12.29.0`), creata la cartella `~/dev/study-tracker` e preparato VS Code con le estensioni ESLint e Prettier.
- **16 Dic 2026 — Modulo 1 (Git e GitHub):** Completati i livelli base di *Learn Git Branching* (locali e remoti 1–6), studiati i Conventional Commits, simulato e risolto un conflitto di merge in locale. Inizializzato il repository Git `study-tracker`, collegato a GitHub con protezione del branch `main` (obbligo di Pull Request), aggiunti `.gitignore` e `README.md` iniziale e aperta la prima PR (`docs/readme`).
- **18 Dic 2026 — Modulo 2 (pnpm e Tooling):** Configurato `package.json` con `"type": "module"`, `"private": true`, `engines`, `packageManager` e gli script `start`, `lint` e `format`. Installate le `devDependencies` (`eslint`, `@eslint/js`, `globals`, `prettier`), creato `eslint.config.js` (flat config) e verificati `pnpm format`, `pnpm lint` e l'avvio pulito di `src/index.js` (`Study Tracker avviato`).
