"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.warrior = void 0;
const unit_1 = require("./unit");
class warrior extends unit_1.unit {
    constructor() {
        super("warrior", 20);
    }
    get_title() {
        return this.name;
    }
    get_total_damage() {
        return this.base_dps;
    }
}
exports.warrior = warrior;
