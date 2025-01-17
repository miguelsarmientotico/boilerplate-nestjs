import { Course } from 'src/core/domain/entities/course.entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';
import { CreateCourseDto } from '../dto/create-course.dto';

@Injectable()
export class CourseMapper extends BaseMapper<CreateCourseDto, Course> {
  constructor() {
    super(Course);
  }
}
