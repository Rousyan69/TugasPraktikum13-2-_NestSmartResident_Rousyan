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
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { validationPipe } from '../common/validation.pipe';
import { CreateFasilitasDto } from './dto/create-fasilitas.dto';
import { UpdateFasilitasDto } from './dto/update-fasilitas.dto';
import { FasilitasService } from './fasilitas.service';

@Controller('fasilitas')
@Dependencies(FasilitasService)
export class FasilitasController {
  constructor(fasilitasService) {
    this.fasilitasService = fasilitasService;
  }

  @Get()
  findAll() {
    return this.fasilitasService.findAll();
  }

  @Get(':id')
  @Bind(Param('id'))
  findOne(id) {
    return this.fasilitasService.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Body(validationPipe(CreateFasilitasDto)))
  create(request, body) {
    return this.fasilitasService.create(body, request.user.sub);
  }

  @Post(':id')
  @HttpCode(HttpStatus.OK)
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Param('id'), Body(validationPipe(UpdateFasilitasDto)))
  updateFromForm(request, id, body) {
    return this.fasilitasService.update(id, body, request.user.sub);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Param('id'), Body(validationPipe(UpdateFasilitasDto)))
  update(request, id, body) {
    return this.fasilitasService.update(id, body, request.user.sub);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @Bind(Req(), Param('id'))
  remove(request, id) {
    return this.fasilitasService.remove(id, request.user.sub);
  }
}