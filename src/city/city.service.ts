import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { City } from './entities/city.entity';
import { State } from '../state/entities/state.entity';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';

@Injectable()
export class CityService {
  private readonly logger = new Logger(CityService.name);

  constructor(
    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,

    @InjectRepository(State)
    private readonly stateRepository: Repository<State>,
  ) {}

  async create(createCityDto: CreateCityDto): Promise<City> {
    try {
      this.logger.log('Creating a new city', 'CityService');

      const state = await this.stateRepository.findOne({
        where: { id: createCityDto.stateId },
      });

      if (!state) {
        throw new NotFoundException(
          `State with ID ${createCityDto.stateId} not found`,
        );
      }

      const existingCity = await this.cityRepository.findOne({
        where: {
          name: createCityDto.name,
          state: { id: createCityDto.stateId },
        },
      });

      if (existingCity) {
        throw new Error(
          `City with name ${createCityDto.name} already exists in this state`,
        );
      }

      const city = this.cityRepository.create({
        name: createCityDto.name,
        cityCode: createCityDto.cityCode,
        isActive: createCityDto.isActive ?? true,
        state: state,
      });

      const savedCity = await this.cityRepository.save(city);

      this.logger.log(
        `City created successfully: ${savedCity.name}`,
        'CityService',
      );

      return savedCity;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'CityService',
      );
      throw error;
    }
  }

  async findAll(): Promise<{ data: City[] }> {
    try {
      this.logger.log('Fetching all cities without pagination', 'CityService');

      const data = await this.cityRepository.find({
        relations: ['state', 'state.country'],
      });

      return { data };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'CityService',
      );
      throw error;
    }
  }

  async findOne(id: string): Promise<City> {
    try {
      this.logger.log(`Fetching city with ID: ${id}`, 'CityService');

      const city = await this.cityRepository.findOne({
        where: { id },
        relations: ['state', 'state.country'],
      });

      if (!city) {
        this.logger.warn(`City with ID ${id} not found`, 'CityService');
        throw new NotFoundException(`City with ID ${id} not found`);
      }

      this.logger.log(`City found: ${city.name}`, 'CityService');
      return city;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'CityService',
      );
      throw error;
    }
  }

  async update(id: string, updateCityDto: UpdateCityDto): Promise<City> {
    try {
      this.logger.log(`Updating city with ID: ${id}`, 'CityService');

      const city = await this.findOne(id);

      if (updateCityDto.stateId) {
        const state = await this.stateRepository.findOne({
          where: { id: updateCityDto.stateId },
        });

        if (!state) {
          throw new NotFoundException(
            `State with ID ${updateCityDto.stateId} not found`,
          );
        }
        city.state = state;
      }

      if (updateCityDto.name) {
        const existingCity = await this.cityRepository.findOne({
          where: {
            name: updateCityDto.name,
            state: { id: city.state.id },
          },
        });

        if (existingCity && existingCity.id !== id) {
          throw new Error(
            `City with name ${updateCityDto.name} already exists in this state`,
          );
        }
      }

      Object.assign(city, updateCityDto);
      const updatedCity = await this.cityRepository.save(city);

      this.logger.log(
        `City updated successfully: ${updatedCity.id}`,
        'CityService',
      );
      return updatedCity;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'CityService',
      );
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      this.logger.log(`Deleting city with ID: ${id}`, 'CityService');

      const city = await this.findOne(id);

      await this.cityRepository.remove(city);

      this.logger.log(`City deleted successfully: ${id}`, 'CityService');
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'CityService',
      );
      throw error;
    }
  }
}
