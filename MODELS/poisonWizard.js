"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.poisonWizard = void 0;
const wizard_1 = require("./wizard");
class poisonWizard extends wizard_1.wizard {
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
exports.poisonWizard = poisonWizard;
