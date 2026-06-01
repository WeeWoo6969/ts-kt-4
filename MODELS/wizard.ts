import { unit } from "./unit";

export class wizard extends unit {
  constructor() {
    super("wizard", 15);
  }

  get_title(): string {
    return this.name;
  }

  get_total_damage(): number {
    return this.base_dps;
  }
}
