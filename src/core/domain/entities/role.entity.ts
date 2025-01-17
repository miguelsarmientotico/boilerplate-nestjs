import { User } from './user.entity';

export class Role {
  constructor(
    public readonly id: number,
    public readonly name: string,
    public readonly users: User[] = [],
  ) {}
}
