export abstract class unit {
  protected name: string;
  protected base_dps: number;
  constructor(name: string, base_dps: number) {
    this.name = name;
    this.base_dps = base_dps;
  }

  get_name(): string {
    return this.name;
  }

  get_dps(): number {
    return this.base_dps;
  }

  abstract get_title(): string;

  get_total_damage(): number {
    return this.base_dps;
  }
}
