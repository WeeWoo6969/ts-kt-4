"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.poisonArcher = void 0;
const archer_1 = require("./archer");
class poisonArcher extends archer_1.archer {
    constructor() {
        super(...arguments);
        this.dot = 5;
    }
    get_title() {
        return `Poison ${this.get_name()}`;
    }
    get bonus() {
        return `DoT: ${this.dot} damage per second`;
    }
}
exports.poisonArcher = poisonArcher;
