import { baseFactory } from "./baseFactory";
import { frostArcher } from "../MODELS/frostArcher";
import { frostWarrior } from "../MODELS/frostWarrior";
import { frostWizard } from "../MODELS/frostWizard";

export class frostFactory extends baseFactory {
  createArcher(): frostArcher {
    return new frostArcher();
  }
  createWarrior(): frostWarrior {
    return new frostWarrior();
  }
  createWizard(): frostWizard {
    return new frostWizard();
  }
}
