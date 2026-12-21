export function createTopic({ title, module, notes = "", links = [] }) {
  return {
    id: crypto.randomUUID(),
    title,
    module,
    status: "todo",
    notes,
    links,
  };
}

export function addTopic(topics, topic) {
  return [...topics, topic];
}

export function updateStatus(topics, id, status) {
  return topics.map((topic) => {
    if (topic.id === id) {
      return { ...topic, status };
    }
    return topic;
  });
}

export function removeTopic(topics, id) {
  return topics.filter((topic) => topic.id !== id);
}

export function filterByStatus(topics, status) {
  return topics.filter((topic) => topic.status === status);
}

export function getProgress(topics) {
  const total = topics.length;
  const completed = topics.filter((topic) => topic.status === "done").length;
  return total === 0 ? 0 : Math.round((completed / total) * 100);
}
