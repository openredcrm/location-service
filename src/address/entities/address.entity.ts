import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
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
import { City } from '../../city/entities/city.entity';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ description: 'Unique identifier for the address' })
  id: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @ApiProperty({ description: 'Street address line 1' })
  street: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({ description: 'Postal code' })
  postalCode: string;

  @Column({ default: true })
  @IsBoolean()
  @ApiProperty({ description: 'Is the address active', default: true })
  isActive: boolean;

  @Column({ nullable: true })
  @IsString()
  @IsOptional()
  @MaxLength(255)
  @ApiProperty({ description: 'Additional address details', required: false })
  additionalDetails?: string;

  @ManyToOne(() => City, (state) => state.cities, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'city_id' })
  city: City;
}
