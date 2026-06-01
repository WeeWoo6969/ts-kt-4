"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unit = void 0;
class unit {
    constructor(name, base_dps) {
        this.name = name;
        this.base_dps = base_dps;
    }
    get_name() {
        return this.name;
    }
    get_dps() {
        return this.base_dps;
    }
    get_total_damage() {
        return this.base_dps;
    }
}
exports.unit = unit;
