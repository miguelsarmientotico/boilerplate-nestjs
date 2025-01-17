import { Course } from '../domain/entities/course.entity';

export interface CourseRepository {
  create(course: Partial<Course>): Promise<Course>;
  update(id: number, course: Partial<Course>): Promise<Course>;
  delete(id: number): Promise<void>;
  findById(id: number): Promise<Course | null>;
  findAll(): Promise<Course[]>;
}
