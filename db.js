// In-memory database for storing Kafka messages
class InMemoryDB {
    constructor() {
        this.messages = [];      // All messages in order
        this.topicMap = new Map(); // Messages grouped by topic
    }

    // Add a message to the store
    add(topic, key, value) {
        const entry = {
            id: this.messages.length + 1,
            topic,
            key,
            value,
            timestamp: new Date().toISOString(),
        };

        this.messages.push(entry);

        if (!this.topicMap.has(topic)) {
            this.topicMap.set(topic, []);
        }
        this.topicMap.get(topic).push(entry);

        return entry;
    }

    // Get all messages
    getAll() {
        return this.messages;
    }

    // Get messages by topic
    getByTopic(topic) {
        return this.topicMap.get(topic) || [];
    }

    // Get all topics
    getTopics() {
        return Array.from(this.topicMap.keys());
    }

    // Get total count
    count() {
        return this.messages.length;
    }

    // Clear all messages
    clear() {
        this.messages = [];
        this.topicMap.clear();
    }
}

// Export a singleton instance so all files share the same DB
const db = new InMemoryDB();
export default db;
