import { archer } from "./archer";

export class poisonArcher extends archer {
  private dot: number = 5;

  get_title(): string {
    return `Poison ${this.get_name()}`;
  }

  get bonus(): string {
    return `DoT: ${this.dot} damage per second`;
  }
}
