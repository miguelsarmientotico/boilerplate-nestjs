import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { ProgramController } from './controller/program.controller';
import { ProgramService } from './service/program.service';
import { ProgramMapper } from './mapper/program.mapper';

@Module({
  imports: [DatabaseModule],
  controllers: [ProgramController],
  providers: [ProgramService, ProgramMapper],
  exports: [ProgramService]
})
export class ProgramModule {}
