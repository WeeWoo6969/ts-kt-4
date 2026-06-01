import { fireFactory } from "./factories/fireFactory";
import { frostFactory } from "./factories/frostFactory";
import { poisonFactory } from "./factories/poisonFactory";
import { char } from "./MODELS/character";

const fire_Factory = new fireFactory();
const poison_Factory = new poisonFactory();
const frost_Factory = new frostFactory();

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

function log_char(char: char) {
  console.log(
    `${char.get_title()}, base damage: ${char.get_total_damage()}, buff: (${char.bonus})`,
  );
}
