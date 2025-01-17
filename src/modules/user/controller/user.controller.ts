import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards,  UploadedFile,UseInterceptors} from '@nestjs/common';
import { UserService } from '../service/user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { User } from 'src/core/domain/entities/user.entity';
import { AssignRoleDto } from '../dto/assign-role.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('users')
@Controller('user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post()
  createUser(@Body() createUserDto: CreateUserDto): Promise<User> {
    return this.userService.create(createUserDto);
  }

  @Post('/assign-role')
  assignRole(@Body() assignRoleDto: AssignRoleDto): Promise<User> {
    return this.userService.assignRole(assignRoleDto);
  }
}
