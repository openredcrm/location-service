import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Country } from './entities/country.entity';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';

@Injectable()
export class CountryService {
  private readonly logger = new Logger(CountryService.name);

  constructor(
    @InjectRepository(Country)
    private readonly countryRepository: Repository<Country>,
  ) {}

  async create(createCountryDto: CreateCountryDto): Promise<Country> {
    try {
      this.logger.log('Creating a new country', 'CountryService');

      const existingCountry = await this.countryRepository.findOne({
        where: { name: createCountryDto.name },
      });

      if (existingCountry) {
        throw new Error(
          `Country with name ${createCountryDto.name} already exists`,
        );
      }

      const country = this.countryRepository.create({
        name: createCountryDto.name,
        countryCode: createCountryDto.countryCode,
        isActive: createCountryDto.isActive ?? true,
      });

      const savedCountry = await this.countryRepository.save(country);

      this.logger.log(
        `Country created successfully: ${savedCountry.name}`,
        'CountryService',
      );

      return savedCountry;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'CountryService',
      );
      throw error;
    }
  }

  async findAll(): Promise<{ data: Country[] }> {
    try {
      this.logger.log(
        'Fetching all countries without pagination',
        'CountryService',
      );

      const data = await this.countryRepository.find({
        relations: ['states'],
      });

      return { data };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'CountryService',
      );
      throw error;
    }
  }

  async findOne(id: string): Promise<Country> {
    try {
      this.logger.log(`Fetching country with ID: ${id}`, 'CountryService');

      const country = await this.countryRepository.findOne({
        where: { id },
        relations: ['states'],
      });

      if (!country) {
        this.logger.warn(`Country with ID ${id} not found`, 'CountryService');
        throw new NotFoundException(`Country with ID ${id} not found`);
      }

      this.logger.log(`Country found: ${country.name}`, 'CountryService');
      return country;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'CountryService',
      );
      throw error;
    }
  }

  async update(
    id: string,
    updateCountryDto: UpdateCountryDto,
  ): Promise<Country> {
    try {
      this.logger.log(`Updating country with ID: ${id}`, 'CountryService');

      const country = await this.findOne(id);

      if (updateCountryDto.name) {
        const existingCountry = await this.countryRepository.findOne({
          where: { name: updateCountryDto.name },
        });

        if (existingCountry && existingCountry.id !== id) {
          throw new Error(
            `Country with name ${updateCountryDto.name} already exists`,
          );
        }
      }

      Object.assign(country, updateCountryDto);
      const updatedCountry = await this.countryRepository.save(country);

      this.logger.log(
        `Country updated successfully: ${updatedCountry.id}`,
        'CountryService',
      );
      return updatedCountry;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'CountryService',
      );
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      this.logger.log(`Deleting country with ID: ${id}`, 'CountryService');

      const country = await this.findOne(id);

      // Opcional: Verificar si el país tiene estados antes de eliminar
      // if (country.states && country.states.length > 0) {
      //   throw new Error('Cannot delete country with associated states');
      // }

      await this.countryRepository.remove(country);

      this.logger.log(`Country deleted successfully: ${id}`, 'CountryService');
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'CountryService',
      );
      throw error;
    }
  }
}
