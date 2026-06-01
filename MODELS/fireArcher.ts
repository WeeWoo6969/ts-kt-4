import { archer } from "./archer";

export class fireArcher extends archer {
  private fire_bonus: number = 10;

  get_title(): string {
    return `Fire ${this.get_name()}`;
  }

  get bonus(): string {
    return `Fire Damage: ${this.fire_bonus}`;
  }
}
