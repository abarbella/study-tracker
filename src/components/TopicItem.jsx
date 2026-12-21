export default function TopicItem({ topic, onStatusChange, onRemove }) {
  return (
    <li>
      <strong>{topic.title}</strong> — {topic.module}{" "}
      <select
        aria-label={`Stato di ${topic.title}`}
        value={topic.status}
        onChange={(e) => onStatusChange(topic.id, e.target.value)}
      >
        <option value="todo">todo</option>
        <option value="doing">doing</option>
        <option value="done">done</option>
      </select>{" "}
      <button type="button" onClick={() => onRemove(topic.id)}>
        Elimina
      </button>
    </li>
  );
}
