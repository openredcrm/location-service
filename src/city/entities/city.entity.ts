import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { State } from '../../state/entities/state.entity';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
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

  @ManyToOne(() => State, (state) => state.cities, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'state_id' })
  state: State;
}
