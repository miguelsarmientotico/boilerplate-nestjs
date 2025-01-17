import { Program } from 'src/core/domain/entities/program.entity';
import { ProgramOrm } from '../entities/program.orm-entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';

@Injectable()
export class ProgramMapper extends BaseMapper<ProgramOrm, Program> {
  constructor() {
    super(Program, ProgramOrm);
  }
}
