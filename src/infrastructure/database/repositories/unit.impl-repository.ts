import { Injectable } from '@nestjs/common';
import { UnitRepository } from 'src/core/contracts/unit.repository';
import { Unit } from 'src/core/domain/entities/unit.entity';
import { UnitOrm } from 'src/infrastructure/database/entities/unit.orm-entity';
import { FindOptionsWhere, Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UnitMapper } from 'src/infrastructure/database/mappers/unit.mapper';

@Injectable()
export class UnitImplRepository implements UnitRepository {
  constructor(
    @InjectRepository(UnitOrm)
    private readonly unitRepository: Repository<UnitOrm>,
    private readonly unitMapper: UnitMapper,
  ) {}

  async create(unit: Partial<Unit>): Promise<Unit> {
    const ormUnit: Partial<UnitOrm> = this.unitRepository.create(
      this.unitMapper.partialEntityToPartialOrm(unit),
    );
    const savedUnit: UnitOrm = await this.unitRepository.save(ormUnit);
    return this.unitMapper.ormToEntity(savedUnit);
  }

  async update(id: number, partialUnit: Partial<Unit>): Promise<Unit> {
    const partialUnitOrm =
      this.unitMapper.partialEntityToPartialOrm(partialUnit);
    const updateResult: UpdateResult = await this.unitRepository.update(
      id,
      partialUnitOrm,
    );
    if (updateResult.affected === 0) {
      return null;
    }
    const updatedUnitOrm = await this.unitRepository.findOne({
      where: {
        id: id,
      } as Partial<FindOptionsWhere<UnitOrm>>,
    });
    return updatedUnitOrm ? this.unitMapper.ormToEntity(updatedUnitOrm) : null;
  }

  async delete(id: number): Promise<void> {
    await this.unitRepository.delete(id);
  }

  async findById(id: number): Promise<Unit> {
    const unitOrm = await this.unitRepository.findOne({
      where: { id: id } as Partial<FindOptionsWhere<UnitOrm>>,
    });
    return unitOrm ? this.unitMapper.ormToEntity(unitOrm) : null;
  }
  async findAll(): Promise<Unit[]> {
    const unitsOrm = await this.unitRepository.find();
    return unitsOrm.map((unitOrm) => this.unitMapper.ormToEntity(unitOrm));
  }
}
