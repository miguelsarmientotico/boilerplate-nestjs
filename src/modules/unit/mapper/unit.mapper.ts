import { Unit } from 'src/core/domain/entities/unit.entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';
import { CreateUnitDto } from '../dto/create-unit.dto';

@Injectable()
export class UnitMapper extends BaseMapper<CreateUnitDto, Unit> {
  constructor() {
    super(Unit);
  }
}
