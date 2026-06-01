"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.frostArcher = void 0;
const archer_1 = require("./archer");
class frostArcher extends archer_1.archer {
    constructor() {
        super(...arguments);
        this.slowdown = 10;
    }
    get_title() {
        return `Frost ${this.get_name()}`;
    }
    get bonus() {
        return `Slowdown: ${this.slowdown}%`;
    }
}
exports.frostArcher = frostArcher;
