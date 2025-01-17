import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { UnitOrm } from './unit.orm-entity';
import { CourseOrm } from './course.orm-entity';

//enum para el tipo de programa
export enum ProgramType {
  PRESENCIAL = 'PRESENCIAL',
  VIRTUAL = 'VIRTUAL',
  SEMIPRESENCIAL = 'SEMIPRESENCIAL',
}

//enum para el estado de programa
export enum State {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  PENDIENTE = 'PENDIENTE',
  CORREGIDO = 'CORREGIDO',
  EN_REVISION = 'EN REVISION',
  OBSERVADO = 'OBSERVADO',
}

@Entity('programs')
@Unique(['code', 'name'])
export class ProgramOrm {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar', length: 4, nullable: false })
  code: string;

  @Column({ nullable: false })
  name: string;

  @Column({ name: 'plan_year', nullable: false })
  planYear: number;

  @Column({
    name: 'program_type',
    type: 'enum',
    enum: ProgramType,
    nullable: false,
  })
  programType: ProgramType;

  @Column({
    type: 'enum',
    enum: State,
    nullable: false,
  })
  state: State;

  @Column()
  observation: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @ManyToOne(() => UnitOrm, (unit) => unit.programs)
  unit: UnitOrm;

  @OneToMany(() => CourseOrm, (course) => course.program)
  courses: CourseOrm;
}
