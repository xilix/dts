"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
var path_1 = __importDefault(require("path"));
var express_1 = __importDefault(require("express"));
var api_1 = require("./api");
/* eslint-disable-next-line  @typescript-eslint/no-require-imports */
var sanitizer = require("perfect-express-sanitizer");
var express_rate_limit_1 = require("express-rate-limit");
var logger_1 = require("./logger");
// Super simple CLI params parsser. It could be done better
// using third part tools like commander
var PORT = process.argv[2] || 8080;
var PUBLIC_FOLDER = process.argv[3] || path_1.default.join(__dirname, 'public');
var app = (0, express_1.default)();
// Proteccion agains ddos atacks. Limit to 100 request per minute
app.use((0, express_rate_limit_1.rateLimit)({
    windowMs: 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    ipv6Subnet: 60
}));
app.use(express_1.default.json());
// sanitize the http comunication
app.use(sanitizer.clean({
    xss: true,
    noSql: true,
    sql: true
}));
// API end points
app.use('/api', api_1.apiRouter);
// Static lj end points
app.use('/', express_1.default.static(PUBLIC_FOLDER));
app.listen(PORT, function (err) {
    if (err) {
        logger_1.logger.error(err);
        return;
    }
    logger_1.logger.log({ level: 'info', message: "listening on port ".concat(PORT) });
});
