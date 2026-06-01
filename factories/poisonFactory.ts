import { baseFactory } from "./baseFactory";
import { poisonArcher } from "../MODELS/poisonArcher";
import { poisonWarrior } from "../MODELS/poisonWarrior";
import { poisonWizard } from "../MODELS/poisonWizard";

export class poisonFactory extends baseFactory {
  createArcher(): poisonArcher {
    return new poisonArcher();
  }
  createWarrior(): poisonWarrior {
    return new poisonWarrior();
  }
  createWizard(): poisonWizard {
    return new poisonWizard();
  }
}
