const { MongoClient } = require('mongodb');
const client = new MongoClient(process.env.MONGO_URI || 'mongodb://localhost:27017');
let db;
async function connectDB() {
  await client.connect();
  db = client.db(process.env.DB_NAME || 'auction_portal');
  await db.collection('users').createIndex({ email: 1 }, { unique: true });
  await db.collection('products').createIndex({ name: 'text', description: 'text', category: 'text' });
}
function getDB() { if (!db) throw new Error('DB not connected'); return db; }
module.exports = { connectDB, getDB };
