import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  JoinColumn,
} from 'typeorm';
import { State } from '../../state/entities/state.entity';
import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsOptional, IsBoolean } from 'class-validator';

@Entity('countries')
export class Country {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ description: 'Unique identifier for the country' })
  id: string;

  @Column({ unique: true })
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Country name' })
  name: string;

  @Column({ unique: true, nullable: true })
  @IsString()
  @IsOptional()
  @ApiProperty({
    description: 'Country code (ISO 3166-1 alpha-2)',
    required: false,
  })
  country_code?: string;

  @Column({ default: true })
  @IsBoolean()
  @ApiProperty({ description: 'Is the country active', default: true })
  is_active: boolean;

  @OneToMany(() => State, (state) => state.country)
  @ApiProperty({ description: 'States/Provinces in the country' })
  states: State[];
}
