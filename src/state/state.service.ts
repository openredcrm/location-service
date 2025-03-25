import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { State } from './entities/state.entity';
import { Country } from '../country/entities/country.entity';
import { CreateStateDto } from './dto/create-state.dto';
import { UpdateStateDto } from './dto/update-state.dto';

@Injectable()
export class StateService {
  private readonly logger = new Logger(StateService.name);

  constructor(
    @InjectRepository(State)
    private readonly stateRepository: Repository<State>,

    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
  ) {}

  async create(createStateDto: CreateStateDto): Promise<State> {
    try {
      this.logger.log('Creating a new state', 'StateService');

      const country = await this.countryRepository.findOne({
        where: { id: createStateDto.countryId },
      });

      if (!country) {
        throw new NotFoundException(
          `Country with ID ${createStateDto.countryId} not found`,
        );
      }

      const existingState = await this.stateRepository.findOne({
        where: {
          name: createStateDto.name,
          country: { id: createStateDto.countryId },
        },
      });

      if (existingState) {
        throw new Error(
          `State with name ${createStateDto.name} already exists in this country`,
        );
      }

      const state = this.stateRepository.create({
        name: createStateDto.name,
        stateCode: createStateDto.stateCode,
        isActive: createStateDto.isActive ?? true,
        country: country,
      });

      const savedState = await this.stateRepository.save(state);

      this.logger.log(
        `State created successfully: ${savedState.name}`,
        'StateService',
      );

      return savedState;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'StateService',
      );
      throw error;
    }
  }

  async findAll(): Promise<{ data: State[] }> {
    try {
      this.logger.log('Fetching all states without pagination', 'StateService');

      const data = await this.stateRepository.find({
        relations: ['country', 'cities'],
      });

      return { data };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'StateService',
      );
      throw error;
    }
  }

  async findOne(id: string): Promise<State> {
    try {
      this.logger.log(`Fetching state with ID: ${id}`, 'StateService');

      const state = await this.stateRepository.findOne({
        where: { id },
        relations: ['country', 'cities'],
      });

      if (!state) {
        this.logger.warn(`State with ID ${id} not found`, 'StateService');
        throw new NotFoundException(`State with ID ${id} not found`);
      }

      this.logger.log(`State found: ${state.name}`, 'StateService');
      return state;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'StateService',
      );
      throw error;
    }
  }

  async update(id: string, updateStateDto: UpdateStateDto): Promise<State> {
    try {
      this.logger.log(`Updating state with ID: ${id}`, 'StateService');

      const state = await this.findOne(id);

      if (updateStateDto.countryId) {
        const country = await this.countryRepository.findOne({
          where: { id: updateStateDto.countryId },
        });

        if (!country) {
          throw new NotFoundException(
            `Country with ID ${updateStateDto.countryId} not found`,
          );
        }
        state.country = country;
      }

      if (updateStateDto.name) {
        const existingState = await this.stateRepository.findOne({
          where: {
            name: updateStateDto.name,
            country: { id: state.country.id },
          },
        });

        if (existingState && existingState.id !== id) {
          throw new Error(
            `State with name ${updateStateDto.name} already exists in this country`,
          );
        }
      }

      Object.assign(state, updateStateDto);
      const updatedState = await this.stateRepository.save(state);

      this.logger.log(
        `State updated successfully: ${updatedState.id}`,
        'StateService',
      );
      return updatedState;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'StateService',
      );
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      this.logger.log(`Deleting state with ID: ${id}`, 'StateService');

      const state = await this.findOne(id);

      if (state.cities && state.cities.length > 0) {
        throw new Error('Cannot delete state with associated cities');
      }

      await this.stateRepository.remove(state);

      this.logger.log(`State deleted successfully: ${id}`, 'StateService');
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'StateService',
      );
      throw error;
    }
  }
}
