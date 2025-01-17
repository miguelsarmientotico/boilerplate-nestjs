import { Body, Controller, Post } from '@nestjs/common';
import { UnitService } from '../service/unit.service';
import { CreateUnitDto } from '../dto/create-unit.dto';
import { Unit } from 'src/core/domain/entities/unit.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('units')
@Controller('unit')
export class UnitController {
  constructor(private readonly unitService: UnitService) {}

  @Post()
  createUnit(@Body() createUnitDto: CreateUnitDto): Promise<Unit> {
    return this.unitService.create(createUnitDto);
  }
}
