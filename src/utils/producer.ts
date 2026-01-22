import { Admin, Kafka, Producer } from "kafkajs";
import dotenv from "dotenv";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


let producer: Producer;
let admin: Admin;

export const connectKafka = async () => {
  try {
    // this kafka initialization of kafka is for aiven which allows us to use kafka for free(no promotion)
    const kafka = new Kafka({
      clientId: "auth-service",
      brokers: [process.env.KAFKA_BROKER || "localhost:9092"],
      ssl: {
        ca: [fs.readFileSync(path.join(__dirname, "..", "..", "ca.pem"), "utf-8")],
      },
      sasl: {
        mechanism: "scram-sha-256",
        username: process.env.KAFKA_USERNAME!,
        password: process.env.KAFKA_PASSWORD!,
      },
    });

    admin = kafka.admin();

    await admin.connect();

    const topics = await admin.listTopics();

    if (!topics.includes("send-mail")) {
      console.log("There is no 'send-mail' topic found so creating...");
      await admin.createTopics({
        topics: [
          { topic: "send-mail", numPartitions: 1, replicationFactor: 1 },
        ],
      });

      console.log("✅Topic 'send-mail' created successfully");
    }

    await admin.disconnect();
    console.log("✅ Admin disconnected successfully");

    producer = kafka.producer();

    await producer.connect();
    console.log("✅ Kafka producer connected successfully");
  } catch (error) {
    console.log("❌Failed to connect to kafka", error);
  }
};



export const publishToTopic = async (topic: string, message: any) => {
    if(!producer) {
        console.log("Kafka producer is not initialized");
        return;
    }

    try {
        await producer.send({
            topic,
            messages: [{
                value: JSON.stringify(message)
            }]
        })
    } catch (error) {
        console.log("Failed to publish message to kafka", error);
    }
}

export const disconnectkafka = async () => {
    if(producer) {
        await producer.disconnect();
    }
}