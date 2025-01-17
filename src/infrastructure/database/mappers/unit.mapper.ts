import { Unit } from 'src/core/domain/entities/unit.entity';
import { UnitOrm } from '../entities/unit.orm-entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';

@Injectable()
export class UnitMapper extends BaseMapper<UnitOrm, Unit> {
  constructor() {
    super(Unit, UnitOrm);
  }
}
