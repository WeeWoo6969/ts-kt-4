"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fireWarrior = void 0;
const warrior_1 = require("./warrior");
class fireWarrior extends warrior_1.warrior {
    constructor() {
        super(...arguments);
        this.fire_bonus = 10;
    }
    get_title() {
        return `Fire ${this.get_name()}`;
    }
    get bonus() {
        return `Fire Damage: ${this.fire_bonus}`;
    }
}
exports.fireWarrior = fireWarrior;
