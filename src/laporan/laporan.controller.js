import {
  Bind,
  Body,
  Controller,
  Delete,
  Dependencies,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Patch,
  Post,
  Req,
  Res,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { resolve } from 'node:path';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { validationPipe } from '../common/validation.pipe';
import { CreateLaporanDto } from './dto/create-laporan.dto';
import { UpdateLaporanDto } from './dto/update-laporan.dto';
import { LaporanService } from './laporan.service';
import { laporanFotoOptions, validateFotoSize } from './upload.config';

@Controller(['laporan', 'laporans'])
@Dependencies(LaporanService)
export class LaporanController {
  constructor(laporanService) {
    this.laporanService = laporanService;
  }

  @Get()
  findAll() {
    return this.laporanService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return this.laporanService.findOne(id);
  }

  @Get(':id/foto')
  @Bind(Param('id'), Res())
  async showFoto(id, response) {
    const item = await this.laporanService.findFoto(id);
    response.setHeader(
      'Content-Disposition',
      `inline; filename="${encodeURIComponent(item.foto_name)}"`,
    );
    return response.sendFile(resolve(item.foto_path));
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', laporanFotoOptions))
  @Bind(Req(), Body(validationPipe(CreateLaporanDto)), UploadedFile())
  create(request, body, file) {
    validateFotoSize(file);
    return this.laporanService.create(body, request.user.sub, file);
  }

  @Post(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', laporanFotoOptions))
  @Bind(Req(), Param('id'), Body(validationPipe(UpdateLaporanDto)), UploadedFile())
  updateFromForm(request, id, body, file) {
    validateFotoSize(file);
    return this.laporanService.update(id, body, request.user.sub, file);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @UseInterceptors(FileInterceptor('foto', laporanFotoOptions))
  @Bind(Req(), Param('id'), Body(validationPipe(UpdateLaporanDto)), UploadedFile())
  update(request, id, body, file) {
    validateFotoSize(file);
    return this.laporanService.update(id, body, request.user.sub, file);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Param('id'))
  remove(request, id) {
    return this.laporanService.remove(id, request.user.sub);
  }
}