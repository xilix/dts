import sqlite3 from 'sqlite3';
import process from 'node:process';

//************************************//
// This initialize the DB and fill it
// with random mock data
//************************************//

const sqlite = sqlite3.verbose();

export const db = new sqlite.Database(':memory:');

// This is to simulate a DB service. In this tech assetment it will be placed
// in the same server for sake of simplicity. Otherwise the DB should always be
// living in it's own service and persisting in some sort of storage
// I'm using SQL because the model can be consider as relational and there
// is no requirements of high writing rate, size of the DB, etc... otherwise
// other options can be explored.
// A! and also sqlite is easy to sneakly embed inisde a container.
db.run(`CREATE TABLE Tasks (
  id INTEGER PRIMARY KEY,
  title TEXT,
  status INTEGHER,
  due_date INTEGER NULL,
  last_update INTEGER NULL
)`);

export const closeDb = () => {
  db.close();
};

process.on('exit', () => {
  // explictly not using logger to minimize failing points
  // on the process exit callback
  console.log('Closing DB');
  try {
    closeDb();
  } catch (e) {
    console.error('Failed to close DB');
    console.error(e);
  }
});

process.on('SIGTERM', () => {
  console.log(`SIGTERM`);
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log(`SIGINT`);
  process.exit(0);
});
