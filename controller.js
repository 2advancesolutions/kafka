import KafaConfig from './config.js';
import db from './db.js';

export const sendMessageToKafka = async (req, res) => {
    try {
        const { message, topic } = req.body || {};
        if (!message || !topic) {
            return res.status(400).json({ message: 'Message and topic are required' });
        }
        // kafa config
        const kafkaConfig = new KafaConfig();
        // message
        const messages = [{ key: 'key1', value: message }];

        await kafkaConfig.produce(topic, messages);
        // Store in in-memory DB
        db.add(topic, 'key1', message);
        res.status(200).json({ message: 'Message sent to Kafka', stored: true });
    } catch (error) {
        res.status(500).json({ message: 'Error sending message to Kafka', error });
    }
};

const sendMessageController = { sendMessageToKafka };
export default sendMessageController;

