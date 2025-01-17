import {
  Entity,
  Column,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import { RoleOrm } from './role.orm-entity';

@Entity('user')
export class UserOrm {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 50 })
  username: string;

  @Column({ length: 50 })
  email: string;

  @Column({ length: 50 })
  name: string;

  @Column({
    name: 'paternal_surname',
    length: 50,
  })
  paternalSurname: string;

  @Column({
    name: 'maternal_surname',
    length: 50,
  })
  maternalSurname: string;

  @Column()
  password: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @ManyToMany(() => RoleOrm, (role) => role.users)
  @JoinTable()
  roles: RoleOrm[];
}
