import { User } from 'src/core/domain/entities/user.entity';
import { UserOrm } from '../entities/user.orm-entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';

@Injectable()
export class UserMapper extends BaseMapper<UserOrm, User> {
  constructor() {
    super(User, UserOrm);
  }
}
