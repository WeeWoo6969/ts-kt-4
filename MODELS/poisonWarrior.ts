import { warrior } from "./warrior";

export class poisonWarrior extends warrior {
  private dot: number = 5;

  get_title(): string {
    return `Poison ${this.get_name()}`;
  }

  get bonus(): string {
    return `DoT: ${this.dot} damage per second`;
  }
}
