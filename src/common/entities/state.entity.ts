import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { Country } from '../../country/entities/country.entity';
import { City } from './city.entity';
import { ApiProperty } from '@nestjs/swagger';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsBoolean,
  IsUUID,
} from 'class-validator';

@Entity('states')
export class State {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty({ description: 'Unique identifier for the state' })
  id: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'State name' })
  name: string;

  @Column({ nullable: true })
  @IsString()
  @IsOptional()
  @ApiProperty({ description: 'State code', required: false })
  stateCode?: string;

  @Column({ default: true })
  @IsBoolean()
  @ApiProperty({ description: 'Is the state active', default: true })
  isActive: boolean;

  // @ManyToOne(() => Country, (country) => country.states)
  // @ApiProperty({ description: 'Country the state belongs to' })
  // country: Country;

  // @Column()
  // @IsUUID()
  // @ApiProperty({ description: 'ID of the country' })
  // countryId: string;

  // @OneToMany(() => City, (city) => city.state)
  // @ApiProperty({ description: 'Cities in the state' })
  // cities: City[];
}
