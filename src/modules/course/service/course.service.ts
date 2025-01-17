import { Injectable, Inject } from '@nestjs/common';
import { CourseRepository } from 'src/core/contracts/course.repository';
import { CourseMapper } from '../mapper/course.mapper';
import { Course } from 'src/core/domain/entities/course.entity';
import { CreateCourseDto } from '../dto/create-course.dto';

@Injectable()
export class CourseService {
  constructor(
    @Inject('CourseRepository')
    private readonly courseRepository: CourseRepository,
    private readonly courseMapper: CourseMapper,
  ) {}

  async create(createCourseDto: CreateCourseDto): Promise<Course> {
    const course = this.courseMapper.dtoToEntity(createCourseDto);
    return await this.courseRepository.create(course);
  }

  async findById(id: number): Promise<Course> {
    return null;
  }
}
