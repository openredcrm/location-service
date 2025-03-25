import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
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
import { Address } from 'src/address/entities/address.entity';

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
  city_code?: string;

  @Column({ default: true })
  @IsBoolean()
  @ApiProperty({ description: 'Is the city active', default: true })
  is_active: boolean;

  @ManyToOne(() => State, (state) => state.cities, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'state_id' })
  state: State;

  @OneToMany(() => Address, (address) => address.city)
  @ApiProperty({ description: 'Cities in the state' })
  cities: Address[];
}
