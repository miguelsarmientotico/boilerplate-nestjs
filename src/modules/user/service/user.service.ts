import { Injectable, Inject } from '@nestjs/common';
import { UserRepository } from 'src/core/contracts/user.repository';
import { UserMapper } from '../mapper/user.mapper';
import { User } from 'src/core/domain/entities/user.entity';
import { CreateUserDto } from '../dto/create-user.dto';
import { AssignRoleDto } from '../dto/assign-role.dto';
import { RoleRepository } from 'src/core/contracts/role.repository';

@Injectable()
export class UserService {
  constructor(
    @Inject('UserRepository')
    private readonly userRepository: UserRepository,
    @Inject('RoleRepository')
    private readonly roleRepository: RoleRepository,
    private readonly userMapper: UserMapper,
  ) {}

  async create(createUserDto: CreateUserDto): Promise<User> {
    const user = this.userMapper.dtoToEntity(createUserDto);
    return await this.userRepository.create(user);
  }

  async findById(id: number): Promise<User> {
    return null;
  }

  async findByUsername(username: string): Promise<User> {
    return this.userRepository.findOneByUsername(username, ['roles']);
  }

  async assignRole(assignRoleDto: AssignRoleDto): Promise<User> {
    const user: User = await this.userRepository.findOne(
      assignRoleDto.user_id,
      ['roles'],
    );
    const role = await this.roleRepository.findById(assignRoleDto.role_id);
    if (!user || !role) {
      throw new Error('User or Role not found');
    }
    user.roles.push(role);
    return await this.userRepository.create(user);
  }
}
