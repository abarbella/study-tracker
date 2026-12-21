import TopicItem from "./TopicItem.jsx";

export default function TopicList({ topics, onStatusChange, onRemove }) {
  if (topics.length === 0) {
    return <p>Nessun argomento da mostrare.</p>;
  }

  return (
    <ul>
      {topics.map((topic) => (
        <TopicItem
          key={topic.id}
          topic={topic}
          onStatusChange={onStatusChange}
          onRemove={onRemove}
        />
      ))}
    </ul>
  );
}
