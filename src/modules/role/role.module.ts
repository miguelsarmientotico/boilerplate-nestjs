import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { RoleController } from './controller/role.controller';
import { RoleService } from './service/role.service';
import { RoleMapper } from './mapper/role.mapper';

@Module({
  imports: [DatabaseModule],
  controllers: [RoleController],
  providers: [RoleService, RoleMapper],
  exports: [RoleService],
})
export class RoleModule {}
