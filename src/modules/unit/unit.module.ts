import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { UnitController } from './controller/unit.controller';
import { UnitService } from './service/unit.service';
import { UnitMapper } from './mapper/unit.mapper';

@Module({
  imports: [DatabaseModule],
  controllers: [UnitController],
  providers: [UnitService, UnitMapper],
})
export class UnitModule {}
