import { Role } from 'src/core/domain/entities/role.entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';
import { CreateRoleDto } from '../dto/create-role.dto';

@Injectable()
export class RoleMapper extends BaseMapper<CreateRoleDto, Role> {
  constructor() {
    super(Role);
  }
}
