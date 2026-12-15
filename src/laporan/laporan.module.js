import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Fasilitas } from '../fasilitas/fasilitas.entity';
import { Laporan } from './laporan.entity';
import { LaporanController } from './laporan.controller';
import { LaporanService } from './laporan.service';

@Module({
  imports: [TypeOrmModule.forFeature([Laporan, Fasilitas]), AuthModule],
  controllers: [LaporanController],
  providers: [LaporanService],
})
export class LaporanModule {}
