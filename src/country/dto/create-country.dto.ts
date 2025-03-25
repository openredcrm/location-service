import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsOptional, IsString } from 'class-validator';

export class CreateCountryDto {
  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'Country name', required: false })
  name?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'Country code (ISO 3166-1 alpha-2)',
    required: false,
  })
  countryCode?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ description: 'Is the country active', required: false })
  isActive?: boolean;
}
