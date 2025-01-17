import { Injectable } from '@nestjs/common';
import { RoleRepository } from 'src/core/contracts/role.repository';
import { Role } from 'src/core/domain/entities/role.entity';
import { RoleOrm } from 'src/infrastructure/database/entities/role.orm-entity';
import { FindOptionsWhere, Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { RoleMapper } from 'src/infrastructure/database/mappers/role.mapper';

@Injectable()
export class RoleImplRepository implements RoleRepository {
  constructor(
    @InjectRepository(RoleOrm)
    private readonly roleRepository: Repository<RoleOrm>,
    private readonly roleMapper: RoleMapper,
  ) {}

  async create(role: Partial<Role>): Promise<Role> {
    const ormRole: Partial<RoleOrm> = this.roleRepository.create(
      this.roleMapper.partialEntityToPartialOrm(role),
    );
    const savedRole: RoleOrm = await this.roleRepository.save(ormRole);
    return this.roleMapper.ormToEntity(savedRole);
  }

  async update(id: number, partialRole: Partial<Role>): Promise<Role> {
    const partialRoleOrm =
      this.roleMapper.partialEntityToPartialOrm(partialRole);
    const updateResult: UpdateResult = await this.roleRepository.update(
      id,
      partialRoleOrm,
    );
    if (updateResult.affected === 0) {
      return null;
    }
    const updatedRoleOrm = await this.roleRepository.findOne({
      where: {
        id: id,
      } as Partial<FindOptionsWhere<RoleOrm>>,
    });
    return updatedRoleOrm ? this.roleMapper.ormToEntity(updatedRoleOrm) : null;
  }

  async delete(id: number): Promise<void> {
    await this.roleRepository.delete(id);
  }

  async findById(id: number): Promise<Role> {
    const roleOrm = await this.roleRepository.findOne({
      where: { id: id } as Partial<FindOptionsWhere<RoleOrm>>,
    });
    return roleOrm ? this.roleMapper.ormToEntity(roleOrm) : null;
  }
  async findAll(): Promise<Role[]> {
    const rolesOrm = await this.roleRepository.find();
    return rolesOrm.map((roleOrm) => this.roleMapper.ormToEntity(roleOrm));
  }
}
