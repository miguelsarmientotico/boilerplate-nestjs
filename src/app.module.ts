import { Module } from '@nestjs/common';

import { DatabaseModule } from './infrastructure/database/database.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UnitModule } from './modules/unit/unit.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './modules/user/user.module';
import { RoleModule } from './modules/role/role.module';
import { ProgramModule } from './modules/program/program.module';
import { CourseModule } from './modules/course/course.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    DatabaseModule,
    AuthModule,
    UserModule,
    RoleModule,
    UnitModule,
    ProgramModule,
    CourseModule,
  ],
})
export class AppModule {
  constructor(private configService: ConfigService) {
    console.log('DB_HOST: ', this.configService.get('DB_HOST'));
    console.log('DB_USERNAME: ', this.configService.get('DB_USERNAME'));
    console.log('DB_PASSWORD: ', this.configService.get('DB_PASSWORD'));
    console.log('DB_NAME: ', this.configService.get('DB_NAME'));
    console.log('DB_HOST: ', process.env.DB_HOST);
    console.log('DB_USERNAME: ', process.env.DB_USERNAME);
    console.log('DB_PASSWORD: ', process.env.DB_PASSWORD);
    console.log('DB_NAME: ', process.env.DB_NAME);
  }
}
