"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.closeDb = exports.db = void 0;
var sqlite3_1 = __importDefault(require("sqlite3"));
var node_process_1 = __importDefault(require("node:process"));
//************************************//
// This initialize the DB and fill it
// with random mock data
//************************************//
var sqlite = sqlite3_1.default.verbose();
exports.db = new sqlite.Database(':memory:');
// This is to simulate a DB service. In this tech assetment it will be placed
// in the same server for sake of simplicity. Otherwise the DB should always be
// living in it's own service and persisting in some sort of storage
// I'm using SQL because the model can be consider as relational and there
// is no requirements of high writing rate, size of the DB, etc... otherwise
// other options can be explored.
// A! and also sqlite is easy to sneakly embed inisde a container.
exports.db.run("CREATE TABLE Tasks (\n  id INTEGER PRIMARY KEY,\n  title TEXT,\n  status INTEGHER,\n  due_date INTEGER NULL,\n  last_update INTEGER NULL\n)");
var closeDb = function () {
    exports.db.close();
};
exports.closeDb = closeDb;
node_process_1.default.on('exit', function () {
    // explictly not using logger to minimize failing points
    // on the process exit callback
    console.log('Closing DB');
    try {
        (0, exports.closeDb)();
    }
    catch (e) {
        console.error('Failed to close DB');
        console.error(e);
    }
});
node_process_1.default.on('SIGTERM', function () {
    console.log("SIGTERM");
    node_process_1.default.exit(0);
});
node_process_1.default.on('SIGINT', function () {
    console.log("SIGINT");
    node_process_1.default.exit(0);
});
