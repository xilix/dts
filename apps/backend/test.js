const newman = require('newman');
const { fork } = require('node:child_process');

// This script is to run in a single go the server and the e2e tests
// It forks the process of the dev server and then it
// runs the test. Ideally this should be placed in a docker container
// in the ci pipeline but is a nice utility to quickly run the e2e
// test locally in a dev enviroment to check before to push or duirng
// development.

// The test is using newman which run automatically in CLI a postman collection
// with defind test on it.


// Start the server
const server = fork(
  '../../node_modules/tsx/dist/cli.mjs',
  ["src/index.ts", "8080"],
  { stdio: "pipe" }
);

let start = () => undefined
const started = new Promise(resolve => {
  start = resolve;
});

// Piping stdout and stderr to parent process
server.stdout.pipe(process.stdout);
server.stderr.pipe(process.stderr);
server.ref();

// We wait for the message "listening on port 80" to appear
// in the child process stdout. this signals that the server
// is up and running and in a healthy state
server.stdout.on('data', chunk => {
  const msg = chunk.toString();
  if (msg.trim().indexOf("listening on port 8080") !== -1) {
    start();
  }
});

// We run the test defined in the postman collection songListApi.postman_collection.json
started.then(() => {
  newman.run({
    collection: require('./dts.postman_collection.json'),
    reporters: 'cli'
  }, (err) => {
    server.kill('SIGINT');
    isKilled = true;
    if (err) { throw err; }

    console.log('all ok!');
    process.exit();
  });
});

// We make sure to terminate the child process when exiting this script
// otherwise the node process might be left zombie
process.on('exit', () => {
  if (!server.killed) {
    console.log('Closing Server');
    try {
      server.kill();
    } catch (e) {
      console.error('Failed to close server');
      console.error(e);
    }
  }
});

process.on('SIGTERM', () => {
  process.exit(0);
});

process.on('SIGINT', () => {
  process.exit(0);
});
