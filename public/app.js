/*
 * ============================================================================
 * COME FUNZIONA public/app.js (Flusso: Stato -> Render -> Eventi)
 * ============================================================================
 *
 * Questo file fa da "ponte" tra la logica pura (src/topics.js), il browser
 * (DOM in index.html) e la memoria locale (localStorage).
 *
 * 1. IMPORT (Moduli ES)
 *    Importiamo le funzioni pure da ../src/topics.js usando le graffe {}
 *    perché sono export nominati. Questo file NON contiene logica di calcolo:
 *    si limita a chiamare le funzioni già testate e ad aggiornare la pagina.
 *
 * 2. RIFERIMENTI AL DOM
 *    Con document.getElementById(...) salviamo in variabili i "puntatori"
 *    agli elementi HTML (progresso, form, input, lista <ul>) per leggerli
 *    e modificarli senza cercarli nel documento ogni volta.
 *
 * 3. STATO IN MEMORIA E PERSISTENZA (localStorage)
 *    - `let topics` è l'unica fonte di verità (Single Source of Truth)
 *      dell'applicazione mentre la pagina è aperta.
 *    - All'avvio, localStorage.getItem(STORAGE_KEY) legge la stringa salvata
 *      nel browser e JSON.parse(...) la ritrasforma in un array JS. Se è la
 *      prima apertura (ritorna null), `|| []` imposta un array vuoto.
 *    - `save()` fa il percorso inverso: trasforma l'array `topics` in testo
 *      con JSON.stringify(...) e lo salva in localStorage (che accetta solo
 *      stringhe).
 *
 * 4. RENDERING (render())
 *    Ogni volta che `topics` cambia, `render()` ridisegna l'interfaccia da zero
 *    partendo dallo stato attuale:
 *    - Aggiorna il testo di #progress chiamando getProgress(topics).
 *    - Svuota #topic-list (innerHTML = '') per non duplicare i vecchi elementi.
 *    - Cicla su `topics` con forEach e, per ogni argomento, costruisce via JS
 *      un <li> contenente:
 *        a) uno <span> con titolo e modulo (textContent evita problemi di HTML);
 *        b) un <select> con le 3 opzioni ('todo', 'doing', 'done') che,
 *           all'evento 'change', riassegna `topics = updateStatus(...)`,
 *           salva e rilancia render();
 *        c) un <button> "Elimina" che, al 'click', riassegna
 *           `topics = removeTopic(...)`, salva e rilancia render().
 *    - Appende ogni <li> dentro la <ul> con appendChild.
 *
 * 5. GESTIONE DEL FORM (submit)
 *    - event.preventDefault() blocca il comportamento standard del browser
 *      (che ricaricherebbe la pagina all'invio del form).
 *    - Legge e pulisce gli input con .trim(); se uno dei due è vuoto, esce.
 *    - Crea il nuovo oggetto con createTopic(), genera il nuovo array con
 *      addTopic(), salva in localStorage, ridisegna la UI e svuota i campi
 *      con formEl.reset().
 *
 * 6. AVVIO INIZIALE
 *    La chiamata finale `render()` serve a mostrare subito a schermo gli
 *    argomenti già presenti in localStorage appena si apre o ricarica la pagina.
 * ============================================================================
 */

import {
  createTopic,
  addTopic,
  updateStatus,
  removeTopic,
  getProgress,
} from "../src/topics.js";

const STORAGE_KEY = "study-tracker-topics";

// 1. Riferimenti agli elementi HTML
const progressEl = document.getElementById("progress");
const formEl = document.getElementById("topic-form");
const titleInput = document.getElementById("title-input");
const moduleInput = document.getElementById("module-input");
const listEl = document.getElementById("topic-list");

// 2. Stato in memoria: carico da localStorage (o array vuoto se è la prima volta)
let topics = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
}

// 3. Disegno la lista e il progresso a schermo
function render() {
  progressEl.textContent = `${getProgress(topics)}%`;
  listEl.innerHTML = "";

  topics.forEach((topic) => {
    const li = document.createElement("li");

    const info = document.createElement("span");
    info.textContent = `${topic.title} (${topic.module}) `;

    // Menu a tendina per cambiare stato
    const select = document.createElement("select");
    ["todo", "doing", "done"].forEach((status) => {
      const option = document.createElement("option");
      option.value = status;
      option.textContent = status;
      option.selected = topic.status === status;
      select.appendChild(option);
    });

    select.addEventListener("change", (event) => {
      topics = updateStatus(topics, topic.id, event.target.value);
      save();
      render();
    });

    // Bottone per eliminare
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Elimina";
    deleteBtn.addEventListener("click", () => {
      topics = removeTopic(topics, topic.id);
      save();
      render();
    });

    li.appendChild(info);
    li.appendChild(select);
    li.appendChild(deleteBtn);
    listEl.appendChild(li);
  });
}

// 4. Invio del form: creo, aggiungo, salvo e ridisegno
formEl.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = titleInput.value.trim();
  const module = moduleInput.value.trim();
  if (!title || !module) return;

  const newTopic = createTopic({ title, module });
  topics = addTopic(topics, newTopic);
  save();
  render();
  formEl.reset();
});

// 5. Primo disegno all'apertura della pagina
render();
