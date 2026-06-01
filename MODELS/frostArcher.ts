import { archer } from "./archer";

export class frostArcher extends archer {
  private slowdown: number = 10;

  get_title(): string {
    return `Frost ${this.get_name()}`;
  }

  get bonus(): string {
    return `Slowdown: ${this.slowdown}%`;
  }
}
