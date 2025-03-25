import {
  Controller,
  Get,
  Post,
  Body,
  Put,
  Param,
  Delete,
  HttpStatus,
  HttpCode,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse as SwaggerApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { Role } from '../auth/enums/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { Logger } from '@nestjs/common';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('Addresses')
@ApiBearerAuth()
@Controller('addresses')
export class AddressController {
  private readonly logger = new Logger(AddressController.name);

  constructor(private readonly addressService: AddressService) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new address' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'Address successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'City not found or invalid data',
  })
  async create(@Body() createAddressDto: CreateAddressDto) {
    try {
      this.logger.log('Creating a new address...');
      const address = await this.addressService.create(createAddressDto);

      return ApiResponse.created('Address created successfully', {
        id: address.id,
        street: address.street,
        postalCode: address.postalCode,
        cityId: address.city,
        isActive: address.isActive,
      });
    } catch (error) {
      this.logger.error(`Error creating address: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get all addresses without pagination' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of all addresses',
  })
  async findAll() {
    try {
      this.logger.log('Fetching all addresses without pagination');
      return await this.addressService.findAll();
    } catch (error) {
      this.logger.error(`Error fetching addresses: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get address by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'Address found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Address not found',
  })
  async findOne(@Param('id') id: string) {
    try {
      this.logger.log(`Fetching address with ID: ${id}`);
      return await this.addressService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching address: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update an address' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'Address successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Address not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateAddressDto: UpdateAddressDto,
  ) {
    try {
      this.logger.log(`Updating address with ID: ${id}`);
      return await this.addressService.update(id, updateAddressDto);
    } catch (error) {
      this.logger.error(`Error updating address: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete an address' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Address successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Address not found',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    try {
      this.logger.log(`Deleting address with ID: ${id}`);
      await this.addressService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting address: ${error.message}`);
      throw error;
    }
  }
}
