import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { State } from '../../state/entities/state.entity';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsUUID,
  IsNumber,
} from 'class-validator';

@Entity('cities')
export class City {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ description: 'Unique identifier for the city' })
  id: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'City name' })
  name: string;

  @Column({ nullable: true })
  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'City code', required: false })
  cityCode?: string;

  @Column({ default: true })
  @IsBoolean()
  @ApiProperty({ description: 'Is the city active', default: true })
  isActive: boolean;

  @Column({ type: 'decimal', precision: 10, scale: 6, nullable: true })
  @IsNumber()
  @IsOptional()
  @ApiProperty({ description: 'Latitude of the city', required: false })
  latitude?: number;

  @Column({ type: 'decimal', precision: 10, scale: 6, nullable: true })
  @IsNumber()
  @IsOptional()
  @ApiProperty({ description: 'Longitude of the city', required: false })
  longitude?: number;

  @ManyToOne(() => State, (state) => state.cities)
  @ApiProperty({ description: 'State the city belongs to' })
  state: State;

  @Column()
  @IsUUID()
  @ApiProperty({ description: 'ID of the state' })
  stateId: string;
}

// DTO for creating a city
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

// DTO for updating a city
export class UpdateCityDto {
  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'City name', required: false })
  name?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'City code', required: false })
  cityCode?: string;

  @IsBoolean()
  @IsOptional()
  @ApiProperty({ description: 'Is the city active', required: false })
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
  @IsOptional()
  @ApiProperty({ description: 'ID of the state', required: false })
  stateId?: string;
}
