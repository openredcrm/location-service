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

  @IsNumber()
  @IsOptional()
  @ApiProperty({ description: 'Latitude of the city', required: false })
  latitude?: number;

  @IsNumber()
  @IsOptional()
  @ApiProperty({ description: 'Longitude of the city', required: false })
  longitude?: number;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({ description: 'ID of the state' })
  stateId: string;
}
