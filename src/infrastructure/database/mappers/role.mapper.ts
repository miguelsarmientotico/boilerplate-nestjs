import { Role } from 'src/core/domain/entities/role.entity';
import { RoleOrm } from '../entities/role.orm-entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';

@Injectable()
export class RoleMapper extends BaseMapper<RoleOrm, Role> {
  constructor() {
    super(Role, RoleOrm);
  }
}
