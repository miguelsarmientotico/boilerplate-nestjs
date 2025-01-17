// unidades.service.ts
import { Injectable, NotFoundException, BadRequestException ,HttpStatus, Inject} from '@nestjs/common';
import { UnitRepository } from 'src/core/contracts/unit.repository';
import { UnitMapper } from '../mapper/unit.mapper';
import { Unit } from 'src/core/domain/entities/unit.entity';
import { CreateUnitDto } from '../dto/create-unit.dto';

@Injectable()
export class UnitService {
  constructor(
    @Inject('UnitRepository')
    private readonly unitRepository: UnitRepository,
    private readonly unitMapper: UnitMapper,
  ) {}

  async create(createUnitDto: CreateUnitDto): Promise<Unit> {
    const unit = this.unitMapper.dtoToEntity(createUnitDto);
    return await this.unitRepository.create(unit);
  }
}
