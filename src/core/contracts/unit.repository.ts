import { Unit } from '../domain/entities/unit.entity';

export interface UnitRepository {
  create(unit: Partial<Unit>): Promise<Unit>;
  update(id: number, unit: Partial<Unit>): Promise<Unit>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<Unit | null>;
  findAll(): Promise<Unit[]>;
}
