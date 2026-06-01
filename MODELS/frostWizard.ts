import { wizard } from "./wizard";

export class frostWizard extends wizard {
  private slowdown: number = 10;

  get_title(): string {
    return `Frost ${this.get_name()}`;
  }

  get bonus(): string {
    return `Slowdown: ${this.slowdown}%`;
  }
}
