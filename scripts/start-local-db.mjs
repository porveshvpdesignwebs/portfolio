import fs from 'node:fs';
import path from 'node:path';
import { MongoMemoryServer } from 'mongodb-memory-server';

const dbPath = path.resolve(process.cwd(), '.data', 'mongodb');
fs.mkdirSync(dbPath, { recursive: true });

console.log(`Starting persistent local MongoDB at ${dbPath} ...`);

const mongod = await MongoMemoryServer.create({
  instance: {
    ip: '127.0.0.1',
    port: 27017,
    dbName: 'porvesh_portfolio',
    dbPath,
    storageEngine: 'wiredTiger',
  },
});

const uri = mongod.getUri('porvesh_portfolio');
console.log(`Local MongoDB ready at: ${uri}`);
console.log('Data persists in .data/mongodb (press Ctrl+C to stop).');

const shutdown = async () => {
  console.log('\nStopping local MongoDB...');
  await mongod.stop({ doCleanup: false });
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
