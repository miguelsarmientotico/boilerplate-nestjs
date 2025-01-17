import { Entity, Column, PrimaryGeneratedColumn, ManyToMany } from 'typeorm';
import { UserOrm } from './user.orm-entity';

@Entity('roles')
export class RoleOrm {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  name: string;

  @ManyToMany(() => UserOrm, (user) => user.roles)
  users: UserOrm[];
}
