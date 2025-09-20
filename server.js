const express = require("express");
const { Kafka } = require("kafkajs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// In-memory storage for consumed messages
let consumedMessages = [];

const kafka = new Kafka({
  clientId: "my-app",
  brokers: ["localhost:9092"], // Kafka broker
});

const producer = kafka.producer();
const consumer = kafka.consumer({ groupId: "test-group" });

async function initKafka() {
  try {
    await producer.connect();
    await consumer.connect();

    await consumer.subscribe({ topic: "messages", fromBeginning: true });

    consumer.run({
      eachMessage: async ({ topic, partition, message }) => {
        const messageValue = message.value.toString();
        const timestamp = new Date().toISOString();
        
        console.log(`Consumed: ${messageValue}`);
        
        // Store the consumed message
        consumedMessages.push({
          id: Date.now() + Math.random(), // Simple unique ID
          message: messageValue,
          timestamp: timestamp,
          topic: topic,
          partition: partition
        });
        
        // Keep only the last 100 messages to prevent memory issues
        if (consumedMessages.length > 100) {
          consumedMessages = consumedMessages.slice(-100);
        }
      },
    });
    
    console.log("Kafka initialized successfully");
  } catch (error) {
    console.error("Error initializing Kafka:", error);
  }
}

initKafka();

// API: produce message
app.post("/send", async (req, res) => {
  try {
    const { msg } = req.body;
    
    if (!msg) {
      return res.status(400).json({ error: "Message is required" });
    }
    
    await producer.send({
      topic: "messages",
      messages: [{ value: msg }],
    });
    
    res.json({ status: "Message sent", msg });
  } catch (error) {
    console.error("Error sending message:", error);
    res.status(500).json({ error: "Failed to send message" });
  }
});

// API: get consumed messages
app.get("/messages", (req, res) => {
  res.json({ 
    messages: consumedMessages.slice().reverse(), // Return newest first
    count: consumedMessages.length 
  });
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
