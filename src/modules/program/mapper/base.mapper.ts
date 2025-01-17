import { plainToClass } from 'class-transformer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class BaseMapper<T, V> {
  constructor(
    private readonly entityClass: { new (...args: any[]): V },
  ) {}

  dtoToEntity(dto: T): V {
    return plainToClass(this.entityClass, dto);
  }

  entityToDto(entity: V, dtoClass: { new (): T }): T {
    return plainToClass(dtoClass, entity);
  }
}

