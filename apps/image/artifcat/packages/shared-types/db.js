"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STATUS = void 0;
var STATUS;
(function (STATUS) {
    STATUS[STATUS["SUBMITTED"] = 0] = "SUBMITTED";
    STATUS[STATUS["PENDING"] = 1] = "PENDING";
    STATUS[STATUS["DONE"] = 2] = "DONE";
    STATUS[STATUS["CANCELLED"] = 3] = "CANCELLED";
})(STATUS || (exports.STATUS = STATUS = {}));
