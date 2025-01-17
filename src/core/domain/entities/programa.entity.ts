import { Role } from './role.entity';

export class User {
  constructor(
    public readonly id: number,
    public readonly username: string,
    public readonly email: string,
    public readonly name: string,
    public readonly paternalSurname: string,
    public readonly maternalSurname: string,
    public readonly password: string,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt?: Date,
    public readonly deletedAt?: Date,
    public readonly roles: Role[] = [],
  ) {}
}
