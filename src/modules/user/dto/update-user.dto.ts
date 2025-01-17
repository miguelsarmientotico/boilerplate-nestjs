import { OmitType, PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';

export class UpdateCatDto extends PartialType(
  OmitType(CreateUserDto, ['username', 'email'] as const),
) {}

