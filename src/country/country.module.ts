import { Module } from '@nestjs/common';
import { CountryService } from './country.service';
import { CountryController } from './country.controller';
import { AuthModule } from '../auth/auth.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Country } from './entities/country.entity';
import { State } from '../common/entities/state.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Country, State]), // Incluir entidades relacionadas
    AuthModule,
  ],
  controllers: [CountryController],
  providers: [CountryService],
  exports: [CountryService], // Opcional: exportar servicio si se necesita en otros módulos
})
export class CountryModule {}
