import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards,  UploadedFile,UseInterceptors} from '@nestjs/common';
import { CourseService } from '../service/course.service';
import { CreateCourseDto } from '../dto/create-course.dto';
import { Course } from 'src/core/domain/entities/course.entity';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('courses')
@Controller('course')
export class CourseController {
  constructor(private readonly courseService: CourseService) {}

  @Post()
  createCourse(@Body() createCourseDto: CreateCourseDto): Promise<Course> {
    return this.courseService.create(createCourseDto);
  }
}
