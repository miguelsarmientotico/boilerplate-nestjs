import { Body, Controller, Delete, Get, Param, Patch, Post, Query, UseGuards,  UploadedFile,UseInterceptors} from '@nestjs/common';
import { ProgramService } from '../service/program.service';
import { CreateProgramDto } from '../dto/create-program.dto';
import { Program } from 'src/core/domain/entities/program.entity';

@Controller('program')
export class ProgramController {
  constructor(private readonly programService: ProgramService) {}

  @Post()
  createProgram(@Body() createProgramDto: CreateProgramDto): Promise<Program> {
    return this.programService.create(createProgramDto);
  }
}
