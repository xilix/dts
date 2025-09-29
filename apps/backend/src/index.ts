import path from "path";
import express from "express";
import { apiRouter } from './api';
/* eslint-disable-next-line  @typescript-eslint/no-require-imports */
const sanitizer = require("perfect-express-sanitizer");
import { rateLimit } from 'express-rate-limit';
import { logger } from "./logger";

// Super simple CLI params parsser. It could be done better
// using third part tools like commander
const PORT = process.argv[2] || 8080;
const PUBLIC_FOLDER = process.argv[3] || path.join(__dirname, 'public');



const app = express();

// Proteccion agains ddos atacks. Limit to 100 request per minute
app.use(rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  ipv6Subnet: 60
}));

app.use(express.json());

// sanitize the http comunication
app.use(sanitizer.clean({
    xss: true,
    noSql: true,
    sql: true
}));

// API end points
app.use('/api', apiRouter);

// Static lj end points
app.use('/', express.static(PUBLIC_FOLDER));

app.listen(PORT, (err) => {
  if (err) {
    logger.error(err);
    return;
  }
  logger.log({level: 'info', message: `listening on port ${PORT}`});
});
