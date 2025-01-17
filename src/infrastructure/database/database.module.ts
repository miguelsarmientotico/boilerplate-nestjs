import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';
import { getDatabaseConfig } from '../config/database.config';
import { UserOrm } from './entities/user.orm-entity';
import { UnitOrm } from './entities/unit.orm-entity';
import { UnitImplRepository } from './repositories/unit.impl-repository';
import { UserImplRepository } from './repositories/user.impl-repository';
import { UserMapper } from './mappers/user.mapper';
import { UnitMapper } from './mappers/unit.mapper';
import { RoleOrm } from './entities/role.orm-entity';
import { ProgramOrm } from './entities/program.orm-entity';
import { CourseOrm } from './entities/course.orm-entity';
import { RoleMapper } from './mappers/role.mapper';
import { ProgramMapper } from './mappers/program.mapper';
import { CourseMapper } from './mappers/course.mapper';
import { RoleImplRepository } from './repositories/role.impl-repository';
import { ProgramImplRepository } from './repositories/program.impl-repository';
import { CourseImplRepository } from './repositories/course.impl-repository';

@Module({
  imports: [
    TypeOrmModule.forRootAsync({
      useFactory: async (configService: ConfigService) =>
        getDatabaseConfig(configService),
      inject: [ConfigService],
    }),
    TypeOrmModule.forFeature([
      UserOrm,
      RoleOrm,
      UnitOrm,
      ProgramOrm,
      CourseOrm,
    ]),
  ],
  providers: [
    UserMapper,
    RoleMapper,
    UnitMapper,
    ProgramMapper,
    CourseMapper,
    {
      provide: 'UserRepository',
      useClass: UserImplRepository,
    },
    {
      provide: 'RoleRepository',
      useClass: RoleImplRepository,
    },
    {
      provide: 'UnitRepository',
      useClass: UnitImplRepository,
    },
    {
      provide: 'ProgramRepository',
      useClass: ProgramImplRepository,
    },
    {
      provide: 'CourseRepository',
      useClass: CourseImplRepository,
    },
  ],
  exports: [
    TypeOrmModule,
    'UserRepository',
    UserMapper,
    'RoleRepository',
    RoleMapper,
    'UnitRepository',
    UnitMapper,
    'ProgramRepository',
    ProgramMapper,
    'CourseRepository',
    CourseMapper,
  ],
})
export class DatabaseModule {}
