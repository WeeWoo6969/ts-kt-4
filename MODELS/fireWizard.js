"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fireWizard = void 0;
const wizard_1 = require("./wizard");
class fireWizard extends wizard_1.wizard {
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
exports.fireWizard = fireWizard;
