"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.poisonWarrior = void 0;
const warrior_1 = require("./warrior");
class poisonWarrior extends warrior_1.warrior {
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
exports.poisonWarrior = poisonWarrior;
