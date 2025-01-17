import { Program } from 'src/core/domain/entities/program.entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';
import { CreateProgramDto } from '../dto/create-program.dto';

@Injectable()
export class ProgramMapper extends BaseMapper<CreateProgramDto, Program> {
  constructor() {
    super(Program);
  }
}
