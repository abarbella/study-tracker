import { useEffect, useState } from "react";
import {
  createTopic,
  addTopic,
  updateStatus,
  removeTopic,
  filterByStatus,
  getProgress,
} from "./topics.js";
import TopicForm from "./components/TopicForm.jsx";
import TopicList from "./components/TopicList.jsx";

const STORAGE_KEY = "study-tracker:topics";

const INITIAL_TOPICS = [
  createTopic({ title: "Git e branch", module: "Modulo 1" }),
  createTopic({ title: "ESLint e Prettier", module: "Modulo 2" }),
  createTopic({ title: "Async/await e fetch", module: "Modulo 3" }),
  createTopic({ title: "Componenti e Props", module: "Modulo 4" }),
];

function loadTopics() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) {
      return INITIAL_TOPICS;
    }

    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : INITIAL_TOPICS;
  } catch (err) {
    console.warn("Impossibile leggere i topic da localStorage:", err);
    return INITIAL_TOPICS;
  }
}

export default function App() {
  const [topics, setTopics] = useState(loadTopics);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(topics));
    } catch (err) {
      console.warn("Impossibile salvare i topic in localStorage:", err);
    }
  }, [topics]);

  const progress = getProgress(topics);
  const visibleTopics =
    filter === "all" ? topics : filterByStatus(topics, filter);

  const counts = topics.reduce(
    (acc, topic) => {
      acc[topic.status] = (acc[topic.status] ?? 0) + 1;
      return acc;
    },
    { todo: 0, doing: 0, done: 0 },
  );

  function handleAddTopic({ title, module }) {
    const newTopic = createTopic({ title, module });
    setTopics((prev) => addTopic(prev, newTopic));
  }

  function handleStatusChange(id, status) {
    setTopics((prev) => updateStatus(prev, id, status));
  }

  function handleRemoveTopic(id) {
    setTopics((prev) => removeTopic(prev, id));
  }

  return (
    <main>
      <header>
        <h1>Study Tracker</h1>
        <p>Avanzamento: {progress}%</p>
        <progress value={progress} max={100} />
      </header>

      <section>
        <h2>Nuovo argomento</h2>
        <TopicForm onAdd={handleAddTopic} />
      </section>

      <section>
        <h2>Filtri</h2>
        <div>
          <button
            type="button"
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
            style={{ fontWeight: filter === "all" ? "bold" : "normal" }}
          >
            Tutti ({topics.length})
          </button>{" "}
          <button
            type="button"
            onClick={() => setFilter("todo")}
            aria-pressed={filter === "todo"}
            style={{ fontWeight: filter === "todo" ? "bold" : "normal" }}
          >
            todo ({counts.todo})
          </button>{" "}
          <button
            type="button"
            onClick={() => setFilter("doing")}
            aria-pressed={filter === "doing"}
            style={{ fontWeight: filter === "doing" ? "bold" : "normal" }}
          >
            doing ({counts.doing})
          </button>{" "}
          <button
            type="button"
            onClick={() => setFilter("done")}
            aria-pressed={filter === "done"}
            style={{ fontWeight: filter === "done" ? "bold" : "normal" }}
          >
            done ({counts.done})
          </button>
        </div>
      </section>

      <section>
        <h2>Argomenti</h2>
        <TopicList
          topics={visibleTopics}
          onStatusChange={handleStatusChange}
          onRemove={handleRemoveTopic}
        />
      </section>
    </main>
  );
}
