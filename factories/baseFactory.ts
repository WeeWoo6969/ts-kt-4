import { warrior } from "../MODELS/warrior";
import { wizard } from "../MODELS/wizard";
import { archer } from "../MODELS/archer";

export abstract class baseFactory {
  abstract createWarrior(): warrior;
  abstract createWizard(): wizard;
  abstract createArcher(): archer;
}
