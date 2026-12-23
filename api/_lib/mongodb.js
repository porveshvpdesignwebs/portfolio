import { MongoClient } from 'mongodb';

const DEFAULT_DB_NAME = 'porvesh_portfolio';

/**
 * Reuses a single MongoClient promise across warm Vercel serverless invocations
 * to prevent opening unnecessary Atlas connections on every request.
 */
export async function getDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error('Missing MONGODB_URI environment variable.');
  }

  if (!globalThis._porveshMongoPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 5,
      minPoolSize: 0,
      serverSelectionTimeoutMS: 8000,
      connectTimeoutMS: 8000,
    });
    globalThis._porveshMongoPromise = client.connect().catch((error) => {
      // Clear cached promise on failure so subsequent invocations can retry
      globalThis._porveshMongoPromise = undefined;
      throw error;
    });
  }

  const client = await globalThis._porveshMongoPromise;
  const dbName = process.env.MONGODB_DB_NAME || DEFAULT_DB_NAME;
  return client.db(dbName);
}
