"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.poisonFactory = void 0;
const baseFactory_1 = require("./baseFactory");
const poisonArcher_1 = require("../MODELS/poisonArcher");
const poisonWarrior_1 = require("../MODELS/poisonWarrior");
const poisonWizard_1 = require("../MODELS/poisonWizard");
class poisonFactory extends baseFactory_1.baseFactory {
    createArcher() {
        return new poisonArcher_1.poisonArcher();
    }
    createWarrior() {
        return new poisonWarrior_1.poisonWarrior();
    }
    createWizard() {
        return new poisonWizard_1.poisonWizard();
    }
}
exports.poisonFactory = poisonFactory;
