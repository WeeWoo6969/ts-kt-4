"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wizard = void 0;
const unit_1 = require("./unit");
class wizard extends unit_1.unit {
    constructor() {
        super("wizard", 15);
    }
    get_title() {
        return this.name;
    }
    get_total_damage() {
        return this.base_dps;
    }
}
exports.wizard = wizard;
