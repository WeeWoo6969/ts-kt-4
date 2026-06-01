"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fireFactory = void 0;
const baseFactory_1 = require("./baseFactory");
const fireArcher_1 = require("../MODELS/fireArcher");
const fireWarrior_1 = require("../MODELS/fireWarrior");
const fireWizard_1 = require("../MODELS/fireWizard");
class fireFactory extends baseFactory_1.baseFactory {
    createArcher() {
        return new fireArcher_1.fireArcher();
    }
    createWarrior() {
        return new fireWarrior_1.fireWarrior();
    }
    createWizard() {
        return new fireWizard_1.fireWizard();
    }
}
exports.fireFactory = fireFactory;
