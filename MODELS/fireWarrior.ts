import { warrior } from "./warrior";

export class fireWarrior extends warrior {
  private fire_bonus: number = 10;

  get_title(): string {
    return `Fire ${this.get_name()}`;
  }

  get bonus(): string {
    return `Fire Damage: ${this.fire_bonus}`;
  }
}
