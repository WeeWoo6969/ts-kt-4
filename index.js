"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const fireFactory_1 = require("./factories/fireFactory");
const frostFactory_1 = require("./factories/frostFactory");
const poisonFactory_1 = require("./factories/poisonFactory");
const fire_Factory = new fireFactory_1.fireFactory();
const poison_Factory = new poisonFactory_1.poisonFactory();
const frost_Factory = new frostFactory_1.frostFactory();
const fireWarrior = fire_Factory.createWarrior();
const fireWizard = fire_Factory.createWizard();
const fireArcher = fire_Factory.createArcher();
const frostWarrior = frost_Factory.createWarrior();
const frostWizard = frost_Factory.createWizard();
const frostArcher = frost_Factory.createArcher();
const poisonWarrior = poison_Factory.createWarrior();
const poisonWizard = poison_Factory.createWizard();
const poisonArcher = poison_Factory.createArcher();
log_char(fireWarrior);
log_char(fireWizard);
log_char(fireArcher);
log_char(frostWarrior);
log_char(frostWizard);
log_char(frostArcher);
log_char(poisonWarrior);
log_char(poisonWizard);
log_char(poisonArcher);
function log_char(char) {
    console.log(`${char.get_title()}, base damage: ${char.get_total_damage()}, buff: (${char.bonus})`);
}
