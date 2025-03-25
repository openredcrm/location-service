import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsUUID,
} from 'class-validator';

export class CreateStateDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'State name' })
  name: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'State code', required: false })
  state_code?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ description: 'Is the state active', default: true })
  is_active: boolean;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({ description: 'ID of the country' })
  countryId: string;
}
