import { Injectable, Inject } from '@nestjs/common';
import { RoleRepository } from 'src/core/contracts/role.repository';
import { RoleMapper } from '../mapper/role.mapper';
import { Role } from 'src/core/domain/entities/role.entity';
import { CreateRoleDto } from '../dto/create-role.dto';

@Injectable()
export class RoleService {
  constructor(
    @Inject('RoleRepository')
    private readonly roleRepository: RoleRepository,
    private readonly roleMapper: RoleMapper,
  ) {}

  async create(createRoleDto: CreateRoleDto): Promise<Role> {
    const role = this.roleMapper.dtoToEntity(createRoleDto);
    return await this.roleRepository.create(role);
  }

  async findById(id: number): Promise<Role> {
    return null;
  }
}
