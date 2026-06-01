import { warrior } from "./warrior";

export class frostWarrior extends warrior {
  private slowdown: number = 10;

  get_title(): string {
    return `Frost ${this.get_name()}`;
  }

  get bonus(): string {
    return `Slowdown: ${this.slowdown}%`;
  }
}
