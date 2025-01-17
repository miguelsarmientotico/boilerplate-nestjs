import { User } from 'src/core/domain/entities/user.entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';
import { CreateUserDto } from '../dto/create-user.dto';

@Injectable()
export class UserMapper extends BaseMapper<CreateUserDto, User> {
  constructor() {
    super(User);
  }
}
