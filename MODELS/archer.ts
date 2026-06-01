import { unit } from "./unit";

export class archer extends unit {
  constructor() {
    super("archer", 10);
  }

  get_title(): string {
    return this.name;
  }

  get_total_damage(): number {
    return this.base_dps;
  }
}
