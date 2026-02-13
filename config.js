import { Kafka } from "kafkajs";

class KafaConfig {
  constructor() {
    const broker = process.env.KAFKA_BROKER || "localhost:9092";
    this.kafka = new Kafka({
      clientId: "my-app",
      brokers: [broker],
    });
    this.producer = this.kafka.producer();
    this.consumer = this.kafka.consumer({ groupId: "test-group2" });
  }

  async produce(topic, messages) {
    try {
      await this.producer.connect();
      await this.producer.send({
        topic,
        messages,
      });
    } catch (error) {
      console.error("Error producing message:", error);
    } finally {
      await this.producer.disconnect();
    }
  }

  async consume(topic, callback) {
    try {
      await this.consumer.connect();
      await this.consumer.subscribe({ topic, fromBeginning: true });
      await this.consumer.run({
        eachMessage: async ({ message }) => {
          callback("Message received:", message.value.toString());
        },
      });
    } catch (error) {
      console.error("Error consuming message:", error);
    }
  }
}

export default KafaConfig;
