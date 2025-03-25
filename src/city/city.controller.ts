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
import { CityService } from './city.service';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { Role } from '../auth/enums/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { Logger } from '@nestjs/common';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('Cities')
@ApiBearerAuth()
@Controller('cities')
export class CityController {
  private readonly logger = new Logger(CityController.name);

  constructor(private readonly cityService: CityService) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new city' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'City successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'City already exists or state not found',
  })
  async create(@Body() createCityDto: CreateCityDto) {
    try {
      this.logger.log('Creating a new city...');
      const city = await this.cityService.create(createCityDto);

      return ApiResponse.created('City created successfully', {
        id: city.id,
        name: city.name,
        city_code: city.city_code,
        is_active: city.is_active,
        stateId: city.state.id,
      });
    } catch (error) {
      this.logger.error(`Error creating city: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get all cities without pagination' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of all cities',
  })
  async findAll() {
    try {
      this.logger.log('Fetching all cities without pagination');
      return await this.cityService.findAll();
    } catch (error) {
      this.logger.error(`Error fetching cities: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get city by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'City found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'City not found',
  })
  async findOne(@Param('id') id: string) {
    try {
      this.logger.log(`Fetching city with ID: ${id}`);
      return await this.cityService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching city: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update a city' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'City successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'City not found',
  })
  async update(@Param('id') id: string, @Body() updateCityDto: UpdateCityDto) {
    try {
      this.logger.log(`Updating city with ID: ${id}`);
      const updatedCity = await this.cityService.update(id, updateCityDto);

      return ApiResponse.success('City updated successfully', {
        id: updatedCity.id,
        name: updatedCity.name,
        cityCode: updatedCity.city_code,
        isActive: updatedCity.is_active,
        stateId: updatedCity.state.id,
      });
    } catch (error) {
      this.logger.error(`Error updating city: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete a city' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'City successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'City not found',
  })
  @SwaggerApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'Cannot delete city with associated entities',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    try {
      this.logger.log(`Deleting city with ID: ${id}`);
      await this.cityService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting city: ${error.message}`);
      throw error;
    }
  }
}
