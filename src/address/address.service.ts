import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from './entities/address.entity';
import { City } from '../city/entities/city.entity';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  private readonly logger = new Logger(AddressService.name);

  constructor(
    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,

    @InjectRepository(City)
    private readonly cityRepository: Repository<City>,
  ) {}

  async create(createAddressDto: CreateAddressDto): Promise<Address> {
    try {
      this.logger.log('Creating a new address', 'AddressService');

      const city = await this.cityRepository.findOne({
        where: { id: createAddressDto.cityId },
      });

      if (!city) {
        throw new NotFoundException(
          `City with ID ${createAddressDto.cityId} not found`,
        );
      }

      const address = this.addressRepository.create({
        ...createAddressDto,
        city: city,
        isActive: createAddressDto.isActive ?? true,
      });

      const savedAddress = await this.addressRepository.save(address);

      this.logger.log(
        `Address created successfully: ${savedAddress.id}`,
        'AddressService',
      );

      return savedAddress;
    } catch (error) {
      this.logger.error(
        `Error in create(): ${error.message}`,
        error.stack,
        'AddressService',
      );
      throw error;
    }
  }

  async findAll(): Promise<{ data: Address[] }> {
    try {
      this.logger.log(
        'Fetching all addresses without pagination',
        'AddressService',
      );

      const data = await this.addressRepository.find({
        relations: ['city', 'city.state', 'city.state.country'], // Incluir relaciones completas
      });

      return { data };
    } catch (error) {
      this.logger.error(
        `Error in findAll(): ${error.message}`,
        error.stack,
        'AddressService',
      );
      throw error;
    }
  }

  async findOne(id: string): Promise<Address> {
    try {
      this.logger.log(`Fetching address with ID: ${id}`, 'AddressService');

      const address = await this.addressRepository.findOne({
        where: { id },
        relations: ['city', 'city.state', 'city.state.country'], // Incluir relaciones completas
      });

      if (!address) {
        this.logger.warn(`Address with ID ${id} not found`, 'AddressService');
        throw new NotFoundException(`Address with ID ${id} not found`);
      }

      return address;
    } catch (error) {
      this.logger.error(
        `Error in findOne(): ${error.message}`,
        error.stack,
        'AddressService',
      );
      throw error;
    }
  }

  async update(
    id: string,
    updateAddressDto: UpdateAddressDto,
  ): Promise<Address> {
    try {
      this.logger.log(`Updating address with ID: ${id}`, 'AddressService');

      // Buscar la dirección existente
      const address = await this.findOne(id);

      // Si se proporciona un nuevo cityId, verificar su existencia
      if (updateAddressDto.cityId) {
        const city = await this.cityRepository.findOne({
          where: { id: updateAddressDto.cityId },
        });

        if (!city) {
          throw new NotFoundException(
            `City with ID ${updateAddressDto.cityId} not found`,
          );
        }
        address.city = city;
      }

      // Actualizar campos
      Object.assign(address, updateAddressDto);

      const updatedAddress = await this.addressRepository.save(address);

      this.logger.log(
        `Address updated successfully: ${updatedAddress.id}`,
        'AddressService',
      );
      return updatedAddress;
    } catch (error) {
      this.logger.error(
        `Error in update(): ${error.message}`,
        error.stack,
        'AddressService',
      );
      throw error;
    }
  }

  async remove(id: string): Promise<void> {
    try {
      this.logger.log(`Deleting address with ID: ${id}`, 'AddressService');

      const address = await this.findOne(id);
      await this.addressRepository.remove(address);

      this.logger.log(`Address deleted successfully: ${id}`, 'AddressService');
    } catch (error) {
      this.logger.error(
        `Error in remove(): ${error.message}`,
        error.stack,
        'AddressService',
      );
      throw error;
    }
  }
}
