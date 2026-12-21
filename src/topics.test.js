import test from "node:test";
import assert from "node:assert/strict";
import {
  createTopic,
  addTopic,
  updateStatus,
  removeTopic,
  filterByStatus,
  getProgress,
} from "./topics.js";

test("createTopic creates a topic with default values", () => {
  const topic = createTopic({ title: "Moduli ES", module: "Modulo3" });

  assert.strictEqual(topic.title, "Moduli ES");
  assert.strictEqual(topic.module, "Modulo3");
  assert.equal(topic.status, "todo");
  assert.ok(topic.id);
});

test("addTopic adds a topic to the list", () => {
  // 1. Arrange: preparo array di partenza e nuovo topic da aggiungere
  const initial = [];
  const topic = createTopic({ title: "Branch e PR", module: "Modulo1" });

  // 2. Act: chiamo la funzione addTopic con i parametri
  const topics = addTopic(initial, topic);

  // 3. Assert: controllo il risultato e che initial non sia cambiato
  assert.equal(topics.length, 1);
  assert.deepEqual(topics[0], topic);
  assert.equal(initial.length, 0);
});

test("updateStatus updates the status of a topic", () => {
  const topic = createTopic({ title: "Branch e PR", module: "Modulo1" });
  const topics = [topic];
  const updatedTopics = updateStatus(topics, topic.id, "done");

  assert.equal(updatedTopics[0].status, "done");
  assert.equal(topics[0].status, "todo");
});

test("removeTopic removes a topic from the list", () => {
  const topic1 = createTopic({ title: "Branch e PR", module: "Modulo1" });
  const topic2 = createTopic({ title: "Moduli ES", module: "Modulo3" });
  const topics = [topic1, topic2];
  const updatedTopics = removeTopic(topics, topic1.id);

  assert.equal(updatedTopics.length, 1);
  assert.deepEqual(updatedTopics[0], topic2);
  assert.equal(topics.length, 2);
});

test("filterByStatus filters topics by status", () => {
  const topics = [
    { id: "1", title: "Branch e PR", module: "Modulo1", status: "done" },
    { id: "2", title: "Moduli ES", module: "Modulo3", status: "todo" },
  ];
  const filteredTopics = filterByStatus(topics, "done");

  assert.equal(filteredTopics.length, 1);
  assert.equal(filteredTopics[0].id, "1");
});

test("getProgress returns 0 for an empty list", () => {
  assert.equal(getProgress([]), 0);
});

test("getProgress calculates the percentage of completed topics", () => {
  const topics = [
    { id: "1", title: "Branch e PR", module: "Modulo1", status: "done" },
    { id: "2", title: "Moduli ES", module: "Modulo3", status: "todo" },
  ];

  assert.equal(getProgress(topics), 50);
});
