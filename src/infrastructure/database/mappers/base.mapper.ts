import { plainToClass } from 'class-transformer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class BaseMapper<T, V> {
  constructor(
    private readonly entityClass: { new (...args: any[]): V },
    private readonly ormClass: { new (): T },
  ) {}

  ormToEntity(orm: T): V {
    return plainToClass(this.entityClass, orm);
  }

  entityToOrm(entity: V): T {
    return plainToClass(this.ormClass, entity);
  }

  partialEntityToPartialOrm(partialEntity: Partial<V>): Partial<T> {
    return plainToClass(this.ormClass, partialEntity);
  }
}
