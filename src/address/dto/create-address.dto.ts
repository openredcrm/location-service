import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsUUID,
  IsNumber,
  MaxLength,
} from 'class-validator';

export class CreateAddressDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({ description: 'Street address line 1' })
  street: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({ description: 'Postal code' })
  postalCode: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ description: 'Is the address active', default: true })
  isActive?: boolean;

  @IsString()
  @IsOptional()
  @MaxLength(255)
  @ApiProperty({ description: 'Additional address details', required: false })
  additionalDetails?: string;

  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({ description: 'ID of the city' })
  cityId: string;
}
