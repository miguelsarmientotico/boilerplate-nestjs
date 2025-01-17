import { Program } from "./program.entity";

export class Unit {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt?: Date,
    public readonly deletedAt?: Date,
    public readonly programs: Program[] = [],
  ) {}
}
