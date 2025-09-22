const { MongoClient } = require("mongodb");

const uri = "mongodb://localhost:27017"; // Replace with your MongoDB connection string
const client = new MongoClient(uri);

async function connectToMongo() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    const db = client.db("yourDatabaseName"); // Replace 'yourDatabaseName' with your database name
    return db;
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw error;
  }
}


async function insertDocument(db, users, document) {
    const collection = db.collection(users);
    const result = await collection.insertOne(document);
    console.log('Document inserted:', result.insertedId);
    return result;
}
