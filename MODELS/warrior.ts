import { unit } from "./unit";

export class warrior extends unit {
  constructor() {
    super("warrior", 20);
  }

  get_title(): string {
    return this.name;
  }

  get_total_damage(): number {
    return this.base_dps;
  }
}
