import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';
import { ProgramOrm } from './program.orm-entity';

@Entity('courses')
@Unique(['code', 'name'])
export class CourseOrm {
  @PrimaryGeneratedColumn('increment')
  id: number;

  @Column({ type: 'varchar', length: 4, nullable: false })
  code: string;

  @Column()
  name: string;

  @Column()
  credits: number;

  @Column({ name: 'total_hours' })
  totalHours: number;

  @Column()
  semester: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date;

  @ManyToOne(() => ProgramOrm, (program) => program.courses)
  program: ProgramOrm;

  @ManyToMany(() => CourseOrm, (course) => course.prerequisites)
  @JoinTable()
  prerequisites: CourseOrm;
}
