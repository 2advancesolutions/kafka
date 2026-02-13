import express from 'express';
import bodyParser from 'body-parser';
import sendMessageController from './controller.js';
import KafaConfig from './config.js';
import db from './db.js';

const app = express();
const port = 3000;

app.use(bodyParser.json());

// POST - Send message to Kafka
app.post('/api/events', sendMessageController.sendMessageToKafka);

// GET - Get all messages from in-memory DB
app.get('/api/messages', (req, res) => {
  const { topic } = req.query;
  if (topic) {
    return res.json({ topic, messages: db.getByTopic(topic), count: db.getByTopic(topic).length });
  }
  return res.json({ messages: db.getAll(), count: db.count() });
});

// GET - Get list of all topics
app.get('/api/topics', (req, res) => {
  res.json({ topics: db.getTopics() });
});

// DELETE - Clear all messages
app.delete('/api/messages', (req, res) => {
  db.clear();
  res.json({ message: 'All messages cleared' });
});

// Kafka consumer - store messages in the in-memory DB
const kafaConfig = new KafaConfig();
kafaConfig.consume('test-topic2', (topic, key, value) => {
  console.log(`[DB] Storing message - topic: ${topic}, key: ${key}, value: ${value}`);
  db.add(topic, key, value);
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});