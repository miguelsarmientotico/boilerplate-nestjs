import { Injectable } from '@nestjs/common';
import { ProgramRepository } from 'src/core/contracts/program.repository';
import { Program } from 'src/core/domain/entities/program.entity';
import { ProgramOrm } from 'src/infrastructure/database/entities/program.orm-entity';
import { FindOptionsWhere, Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ProgramMapper } from 'src/infrastructure/database/mappers/program.mapper';

@Injectable()
export class ProgramImplRepository implements ProgramRepository {
  constructor(
    @InjectRepository(ProgramOrm)
    private readonly programRepository: Repository<ProgramOrm>,
    private readonly programMapper: ProgramMapper,
  ) {}

  async create(program: Partial<Program>): Promise<Program> {
    const ormProgram: Partial<ProgramOrm> = this.programRepository.create(
      this.programMapper.partialEntityToPartialOrm(program),
    );
    const savedProgram: ProgramOrm = await this.programRepository.save(ormProgram);
    return this.programMapper.ormToEntity(savedProgram);
  }

  async update(id: number, partialProgram: Partial<Program>): Promise<Program> {
    const partialProgramOrm =
      this.programMapper.partialEntityToPartialOrm(partialProgram);
    const updateResult: UpdateResult = await this.programRepository.update(
      id,
      partialProgramOrm,
    );
    if (updateResult.affected === 0) {
      return null;
    }
    const updatedProgramOrm = await this.programRepository.findOne({
      where: {
        id: id,
      } as Partial<FindOptionsWhere<ProgramOrm>>,
    });
    return updatedProgramOrm ? this.programMapper.ormToEntity(updatedProgramOrm) : null;
  }

  async delete(id: number): Promise<void> {
    await this.programRepository.delete(id);
  }

  async findById(id: number): Promise<Program> {
    const programOrm = await this.programRepository.findOne({
      where: { id: id } as Partial<FindOptionsWhere<ProgramOrm>>,
    });
    return programOrm ? this.programMapper.ormToEntity(programOrm) : null;
  }
  async findAll(): Promise<Program[]> {
    const programsOrm = await this.programRepository.find();
    return programsOrm.map((programOrm) => this.programMapper.ormToEntity(programOrm));
  }
}
