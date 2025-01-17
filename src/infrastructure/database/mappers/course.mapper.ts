import { Course } from 'src/core/domain/entities/course.entity';
import { CourseOrm } from '../entities/course.orm-entity';
import { Injectable } from '@nestjs/common';
import { BaseMapper } from './base.mapper';

@Injectable()
export class CourseMapper extends BaseMapper<CourseOrm, Course> {
  constructor() {
    super(Course, CourseOrm);
  }
}
