import { baseFactory } from "./baseFactory";
import { fireArcher } from "../MODELS/fireArcher";
import { fireWarrior } from "../MODELS/fireWarrior";
import { fireWizard } from "../MODELS/fireWizard";

export class fireFactory extends baseFactory {
  createArcher(): fireArcher {
    return new fireArcher();
  }
  createWarrior(): fireWarrior {
    return new fireWarrior();
  }
  createWizard(): fireWizard {
    return new fireWizard();
  }
}
