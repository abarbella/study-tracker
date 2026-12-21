import { useState } from "react";

export default function TopicForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [module, setModule] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const cleanTitle = title.trim();
    const cleanModule = module.trim();

    if (!cleanTitle || !cleanModule) {
      return;
    }

    onAdd({ title: cleanTitle, module: cleanModule });
    setTitle("");
    setModule("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Argomento:{" "}
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="es. Hook useState"
        />
      </label>{" "}
      <label>
        Modulo:{" "}
        <input
          type="text"
          value={module}
          onChange={(e) => setModule(e.target.value)}
          placeholder="es. Modulo 4"
        />
      </label>{" "}
      <button type="submit">Aggiungi</button>
    </form>
  );
}
