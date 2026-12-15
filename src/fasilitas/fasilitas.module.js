import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Fasilitas } from './fasilitas.entity';
import { FasilitasController } from './fasilitas.controller';
import { FasilitasService } from './fasilitas.service';

@Module({
  imports: [TypeOrmModule.forFeature([Fasilitas]), AuthModule],
  controllers: [FasilitasController],
  providers: [FasilitasService],
  exports: [FasilitasService],
})
export class FasilitasModule {}