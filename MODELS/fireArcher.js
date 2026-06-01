"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fireArcher = void 0;
const archer_1 = require("./archer");
class fireArcher extends archer_1.archer {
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
exports.fireArcher = fireArcher;
