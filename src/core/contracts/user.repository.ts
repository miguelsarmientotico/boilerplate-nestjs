import { Paginated, PaginateQuery } from 'nestjs-paginate';
import { User } from '../domain/entities/user.entity';

export interface UserRepository {
  create(user: Partial<User>): Promise<User>;
  update(id: number, user: Partial<User>): Promise<User>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<User | null>;
  findByUsername(username: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  findOne(userId: number, relations?: string[]): Promise<User | null>;
  findOneByUsername(username: string, relations?: string[]): Promise<User | null>;
  paginate(query: PaginateQuery): Promise<Paginated<User>>;
  save(user: Partial<User>): Promise<User>;
}
