import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards,  UploadedFile,UseInterceptors} from '@nestjs/common';
import { RoleService } from '../service/role.service';
import { CreateRoleDto } from '../dto/create-role.dto';
import { Role } from 'src/core/domain/entities/role.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('roles')
@Controller('role')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @Post()
  createRole(@Body() createRoleDto: CreateRoleDto): Promise<Role> {
    return this.roleService.create(createRoleDto);
  }
}
