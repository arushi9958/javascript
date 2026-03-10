require("dotenv").config();
const MONGO_URI = process.env.MONGO_URI;

async function connectToDatabase() {
  const client = new MongoClient(MONGO_URI);
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    return client.db("attendly");
  } catch (error) {
    console.error("Failed to connect to MongoDB:", error);
    throw error;
  }
}

module.exports = { connectToDatabase };