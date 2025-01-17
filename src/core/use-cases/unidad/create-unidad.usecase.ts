import { Unit } from 'src/core/domain/entities/unit.entity';
import { UnitRepository } from 'src/core/contracts/unit.repository';

interface CreateUnitDTO {
  nombre: string;
}

export class CreateUnitUseCase {
  constructor(private readonly unitRepository: UnitRepository) {}

  async execute(createUnitDTO: CreateUnitDTO): Promise<Unit> {
    const unit = new Unit(null, createUnitDTO.nombre)
    return this.unitRepository.create(unit);
  }
}
