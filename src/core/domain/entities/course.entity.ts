import { Program } from './program.entity';

export class Course {
  constructor(
    public readonly id: number,
    public readonly code: string,
    public readonly name: string,
    public readonly credits: string,
    public readonly totalHours: string,
    public readonly semester: string,
    public readonly program: Program,
    public readonly prerequisites: Course[] = [],
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt?: Date,
    public readonly deletedAt?: Date,
  ) {}
}
