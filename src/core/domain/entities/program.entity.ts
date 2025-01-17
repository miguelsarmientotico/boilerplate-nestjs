import { Course } from './course.entity';
import { Unit } from './unit.entity';

export enum ProgramType {
  PRESENCIAL = 'PRESENCIAL',
  VIRTUAL = 'VIRTUAL',
  SEMIPRESENCIAL = 'SEMIPRESENCIAL',
}

export enum State {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  PENDIENTE = 'PENDIENTE',
  CORREGIDO = 'CORREGIDO',
  EN_REVISION = 'EN REVISION',
  OBSERVADO = 'OBSERVADO',
}

export class Program {
  constructor(
    public readonly id: number,
    public readonly code: string,
    public readonly name: string,
    public readonly planYear: string,
    public readonly programType: ProgramType,
    public readonly state: State,
    public readonly observation: string,
    public readonly unit: Unit,
    public readonly courses: Course[] = [],
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt?: Date,
    public readonly deletedAt?: Date,
  ) {}
}
