import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsNumber,
  IsUUID,
} from 'class-validator';

export class CreateCityDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'City name' })
  name: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'City code', required: false })
  cityCode?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ description: 'Is the city active', default: true })
  isActive?: boolean;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({ description: 'ID of the state' })
  stateId: string;
}
