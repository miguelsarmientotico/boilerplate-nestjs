import { Injectable, Inject } from '@nestjs/common';
import { ProgramRepository } from 'src/core/contracts/program.repository';
import { ProgramMapper } from '../mapper/program.mapper';
import { Program } from 'src/core/domain/entities/program.entity';
import { CreateProgramDto } from '../dto/create-program.dto';

@Injectable()
export class ProgramService {
  constructor(
    @Inject('ProgramRepository')
    private readonly programRepository: ProgramRepository,
    private readonly programMapper: ProgramMapper,
  ) {}

  async create(createProgramDto: CreateProgramDto): Promise<Program> {
    const program = this.programMapper.dtoToEntity(createProgramDto);
    return await this.programRepository.create(program);
  }

  async findById(id: number): Promise<Program> {
    return null;
  }
}
