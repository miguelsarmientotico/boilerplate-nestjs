import { Module } from '@nestjs/common';
import { DatabaseModule } from 'src/infrastructure/database/database.module';
import { CourseController } from './controller/course.controller';
import { CourseService } from './service/course.service';
import { CourseMapper } from './mapper/course.mapper';

@Module({
  imports: [DatabaseModule],
  controllers: [CourseController],
  providers: [CourseService, CourseMapper],
  exports: [CourseService]
})
export class CourseModule {}
