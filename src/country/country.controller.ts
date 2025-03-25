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
import { CountryService } from './country.service';
import { CreateCountryDto } from './dto/create-country.dto';
import { UpdateCountryDto } from './dto/update-country.dto';
import { Role } from '../auth/enums/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { Logger } from '@nestjs/common';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('Countries')
@ApiBearerAuth()
@Controller('countries')
export class CountryController {
  private readonly logger = new Logger(CountryController.name);

  constructor(private readonly countryService: CountryService) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new country' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'Country successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Country already exists',
  })
  async create(@Body() createCountryDto: CreateCountryDto) {
    try {
      this.logger.log('Creating a new country...');
      const country = await this.countryService.create(createCountryDto);

      return ApiResponse.created('Country created successfully', {
        id: country.id,
        name: country.name,
        countryCode: country.country_code,
        is_active: country.is_active,
      });
    } catch (error) {
      this.logger.error(`Error creating country: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get all countries without pagination' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of all countries',
  })
  async findAll() {
    try {
      this.logger.log('Fetching all countries without pagination');
      return await this.countryService.findAll();
    } catch (error) {
      this.logger.error(`Error fetching countries: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get country by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'Country found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Country not found',
  })
  async findOne(@Param('id') id: string) {
    try {
      this.logger.log(`Fetching country with ID: ${id}`);
      return await this.countryService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching country: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update a country' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'Country successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Country not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateCountryDto: UpdateCountryDto,
  ) {
    try {
      this.logger.log(`Updating country with ID: ${id}`);
      return await this.countryService.update(id, updateCountryDto);
    } catch (error) {
      this.logger.error(`Error updating country: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete a country' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'Country successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'Country not found',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    try {
      this.logger.log(`Deleting country with ID: ${id}`);
      await this.countryService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting country: ${error.message}`);
      throw error;
    }
  }
}
