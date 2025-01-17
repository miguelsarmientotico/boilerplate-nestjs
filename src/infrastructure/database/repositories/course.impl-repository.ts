import { Injectable } from '@nestjs/common';
import { CourseRepository } from 'src/core/contracts/course.repository';
import { Course } from 'src/core/domain/entities/course.entity';
import { CourseOrm } from 'src/infrastructure/database/entities/course.orm-entity';
import { FindOptionsWhere, Repository, UpdateResult } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CourseMapper } from 'src/infrastructure/database/mappers/course.mapper';

@Injectable()
export class CourseImplRepository implements CourseRepository {
  constructor(
    @InjectRepository(CourseOrm)
    private readonly courseRepository: Repository<CourseOrm>,
    private readonly courseMapper: CourseMapper,
  ) {}

  async create(course: Partial<Course>): Promise<Course> {
    const ormCourse: Partial<CourseOrm> = this.courseRepository.create(
      this.courseMapper.partialEntityToPartialOrm(course),
    );
    const savedCourse: CourseOrm = await this.courseRepository.save(ormCourse);
    return this.courseMapper.ormToEntity(savedCourse);
  }

  async update(id: number, partialCourse: Partial<Course>): Promise<Course> {
    const partialCourseOrm =
      this.courseMapper.partialEntityToPartialOrm(partialCourse);
    const updateResult: UpdateResult = await this.courseRepository.update(
      id,
      partialCourseOrm,
    );
    if (updateResult.affected === 0) {
      return null;
    }
    const updatedCourseOrm = await this.courseRepository.findOne({
      where: {
        id: id,
      } as Partial<FindOptionsWhere<CourseOrm>>,
    });
    return updatedCourseOrm
      ? this.courseMapper.ormToEntity(updatedCourseOrm)
      : null;
  }

  async delete(id: number): Promise<void> {
    await this.courseRepository.delete(id);
  }

  async findById(id: number): Promise<Course> {
    const courseOrm = await this.courseRepository.findOne({
      where: { id: id } as Partial<FindOptionsWhere<CourseOrm>>,
    });
    return courseOrm ? this.courseMapper.ormToEntity(courseOrm) : null;
  }
  async findAll(): Promise<Course[]> {
    const coursesOrm = await this.courseRepository.find();
    return coursesOrm.map((courseOrm) =>
      this.courseMapper.ormToEntity(courseOrm),
    );
  }
}
