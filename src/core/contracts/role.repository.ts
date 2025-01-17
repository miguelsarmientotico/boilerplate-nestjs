import { Role } from '../domain/entities/role.entity';

export interface RoleRepository {
  create(role: Partial<Role>): Promise<Role>;
  update(id: number, role: Partial<Role>): Promise<Role>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<Role | null>;
  findAll(): Promise<Role[]>;
}
