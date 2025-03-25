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
import { StateService } from './state.service';
import { CreateStateDto } from './dto/create-state.dto';
import { UpdateStateDto } from './dto/update-state.dto';
import { Role } from '../auth/enums/role.enum';
import { Roles } from '../auth/decorators/roles.decorator';
import { Logger } from '@nestjs/common';
import { ApiResponse } from '../common/helpers/response.helper';

@ApiTags('States')
@ApiBearerAuth()
@Controller('states')
export class StateController {
  private readonly logger = new Logger(StateController.name);

  constructor(private readonly stateService: StateService) {}

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Create a new state' })
  @SwaggerApiResponse({
    status: HttpStatus.CREATED,
    description: 'State successfully created',
  })
  @SwaggerApiResponse({
    status: HttpStatus.BAD_REQUEST,
    description: 'State already exists or country not found',
  })
  async create(@Body() createStateDto: CreateStateDto) {
    try {
      this.logger.log('Creating a new state...');
      const state = await this.stateService.create(createStateDto);

      return ApiResponse.created('State created successfully', {
        id: state.id,
        name: state.name,
        state_code: state.state_code,
        is_active: state.is_active,
        countryId: state.country.id,
      });
    } catch (error) {
      this.logger.error(`Error creating state: ${error.message}`);
      throw error;
    }
  }

  @Get()
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get all states without pagination' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'List of all states',
  })
  async findAll() {
    try {
      this.logger.log('Fetching all states without pagination');
      return await this.stateService.findAll();
    } catch (error) {
      this.logger.error(`Error fetching states: ${error.message}`);
      throw error;
    }
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.USER)
  @ApiOperation({ summary: 'Get state by ID' })
  @SwaggerApiResponse({ status: HttpStatus.OK, description: 'State found' })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'State not found',
  })
  async findOne(@Param('id') id: string) {
    try {
      this.logger.log(`Fetching state with ID: ${id}`);
      return await this.stateService.findOne(id);
    } catch (error) {
      this.logger.error(`Error fetching state: ${error.message}`);
      throw error;
    }
  }

  @Put(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Update a state' })
  @SwaggerApiResponse({
    status: HttpStatus.OK,
    description: 'State successfully updated',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'State not found',
  })
  async update(
    @Param('id') id: string,
    @Body() updateStateDto: UpdateStateDto,
  ) {
    try {
      this.logger.log(`Updating state with ID: ${id}`);
      return await this.stateService.update(id, updateStateDto);
    } catch (error) {
      this.logger.error(`Error updating state: ${error.message}`);
      throw error;
    }
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Delete a state' })
  @SwaggerApiResponse({
    status: HttpStatus.NO_CONTENT,
    description: 'State successfully deleted',
  })
  @SwaggerApiResponse({
    status: HttpStatus.NOT_FOUND,
    description: 'State not found',
  })
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string) {
    try {
      this.logger.log(`Deleting state with ID: ${id}`);
      await this.stateService.remove(id);
    } catch (error) {
      this.logger.error(`Error deleting state: ${error.message}`);
      throw error;
    }
  }
}
