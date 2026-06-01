"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.frostWizard = void 0;
const wizard_1 = require("./wizard");
class frostWizard extends wizard_1.wizard {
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
exports.frostWizard = frostWizard;
