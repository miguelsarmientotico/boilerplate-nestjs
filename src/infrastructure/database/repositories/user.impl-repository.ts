import { Injectable } from '@nestjs/common';
import { UserRepository } from 'src/core/contracts/user.repository';
import { User } from 'src/core/domain/entities/user.entity';
import { UserOrm } from 'src/infrastructure/database/entities/user.orm-entity';
import { FindOptionsWhere, Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { UserMapper } from 'src/infrastructure/database/mappers/user.mapper';
import {
  FilterOperator,
  FilterSuffix,
  paginate,
  Paginated,
  PaginateQuery,
} from 'nestjs-paginate';

@Injectable()
export class UserImplRepository implements UserRepository {
  constructor(
    @InjectRepository(UserOrm)
    private readonly userRepository: Repository<UserOrm>,
    private readonly userMapper: UserMapper,
  ) {}

  async create(user: Partial<User>): Promise<User> {
    const ormUser: Partial<UserOrm> = this.userRepository.create(
      this.userMapper.partialEntityToPartialOrm(user),
    );
    const savedUser: UserOrm = await this.userRepository.save(ormUser);
    return this.userMapper.ormToEntity(savedUser);
  }

  async save(user: Partial<User>): Promise<User> {
    const userOrm = await this.create(user);
    const savedUserOrm = await this.userRepository.save(userOrm);
    return this.userMapper.ormToEntity(savedUserOrm);
  }

  async update(id: number, partialUser: Partial<User>): Promise<User> {
    const partialUserOrm =
      this.userMapper.partialEntityToPartialOrm(partialUser);
    const updateResult: UpdateResult = await this.userRepository.update(
      id,
      partialUserOrm,
    );
    if (updateResult.affected === 0) {
      return null;
    }
    const updatedUserOrm = await this.userRepository.findOne({
      where: {
        id: id,
      } as Partial<FindOptionsWhere<UserOrm>>,
    });
    return updatedUserOrm ? this.userMapper.ormToEntity(updatedUserOrm) : null;
  }

  async delete(id: number): Promise<void> {
    await this.userRepository.delete(id);
  }

  async findById(id: number): Promise<User> {
    const userOrm = await this.userRepository.findOne({
      where: { id: id } as Partial<FindOptionsWhere<UserOrm>>,
    });
    return userOrm ? this.userMapper.ormToEntity(userOrm) : null;
  }
  async findAll(): Promise<User[]> {
    const usersOrm = await this.userRepository.find();
    return usersOrm.map((userOrm) => this.userMapper.ormToEntity(userOrm));
  }

  async findByUsername(username: string): Promise<User | null> {
    const userOrm = await this.userRepository.findOne({
      where: { username: username } as Partial<FindOptionsWhere<UserOrm>>,
    });
    return userOrm ? this.userMapper.ormToEntity(userOrm) : null;
  }

  async findOne(id: number, relations: string[] = []): Promise<User | null> {
    const userOrm = await this.userRepository.findOne({
      where: { id: id } as Partial<FindOptionsWhere<UserOrm>>,
      relations: relations,
    });
    return userOrm ? this.userMapper.ormToEntity(userOrm) : null;
  }
  async findOneByUsername(username: string, relations: string[] = []): Promise<User | null> {
    const userOrm = await this.userRepository.findOne({
      where: { username: username } as Partial<FindOptionsWhere<UserOrm>>,
      relations: relations,
    });
    return userOrm ? this.userMapper.ormToEntity(userOrm) : null;
  }

  async paginate(query: PaginateQuery): Promise<Paginated<User>> {
    return paginate(query, this.userRepository, {
      sortableColumns: ['id', 'name'],
      nullSort: 'last',
      defaultSortBy: [['id', 'DESC']],
      searchableColumns: ['name'],
      select: ['id', 'name', 'color', 'age', 'lastVetVisit'],
      filterableColumns: {
        name: [FilterOperator.EQ, FilterSuffix.NOT],
        age: true,
      },
    });
  }
}
