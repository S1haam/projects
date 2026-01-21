// db.js
// MongoDB connection setup

import { MongoClient } from "mongodb";

// local MongoDB URL
const mongoUrl = "mongodb://127.0.0.1:27017";

// database name
const databaseName = "ecoLiving";

// create MongoClient instance
const mongoClient = new MongoClient(mongoUrl);

// function to connect to database
// returns the database object
export async function connectDb() {
  if (!mongoClient.topology?.isConnected()) {
    // connect only if not already connected
    await mongoClient.connect();
  }
  return mongoClient.db(databaseName);
}
