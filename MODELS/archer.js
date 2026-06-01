"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.archer = void 0;
const unit_1 = require("./unit");
class archer extends unit_1.unit {
    constructor() {
        super("archer", 10);
    }
    get_title() {
        return this.name;
    }
    get_total_damage() {
        return this.base_dps;
    }
}
exports.archer = archer;
