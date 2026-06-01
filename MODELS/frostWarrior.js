"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.frostWarrior = void 0;
const warrior_1 = require("./warrior");
class frostWarrior extends warrior_1.warrior {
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
exports.frostWarrior = frostWarrior;
