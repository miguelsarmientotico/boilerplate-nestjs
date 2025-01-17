import { Program } from '../domain/entities/program.entity';

export interface ProgramRepository {
  create(program: Partial<Program>): Promise<Program>;
  update(id: number, program: Partial<Program>): Promise<Program>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<Program | null>;
  findAll(): Promise<Program[]>;
}
