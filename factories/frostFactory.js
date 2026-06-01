"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.frostFactory = void 0;
const baseFactory_1 = require("./baseFactory");
const frostArcher_1 = require("../MODELS/frostArcher");
const frostWarrior_1 = require("../MODELS/frostWarrior");
const frostWizard_1 = require("../MODELS/frostWizard");
class frostFactory extends baseFactory_1.baseFactory {
    createArcher() {
        return new frostArcher_1.frostArcher();
    }
    createWarrior() {
        return new frostWarrior_1.frostWarrior();
    }
    createWizard() {
        return new frostWizard_1.frostWizard();
    }
}
exports.frostFactory = frostFactory;
