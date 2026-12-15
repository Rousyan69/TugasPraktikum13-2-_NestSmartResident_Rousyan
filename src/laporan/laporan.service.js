import {
  Dependencies,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { getRepositoryToken } from '@nestjs/typeorm';
import { existsSync } from 'node:fs';
import { Laporan } from './laporan.entity';
import { Fasilitas } from '../fasilitas/fasilitas.entity';
import { deleteStoredFile } from './upload.config';

@Injectable()
@Dependencies(getRepositoryToken(Laporan), getRepositoryToken(Fasilitas), ConfigService)
export class LaporanService {
  constructor(laporanRepository, fasilitasRepository, config) {
    this.laporanRepository = laporanRepository;
    this.fasilitasRepository = fasilitasRepository;
    this.config = config;
  }

  toResponse(item) {
    const appUrl = this.config.get('APP_URL') || 'http://localhost:3000';
    return {
      id: item.id,
      user_id: item.user_id,
      fasilitas_id: item.fasilitas_id,
      judul: item.judul,
      deskripsi: item.deskripsi,
      status: item.status,
      foto_name: item.foto_name,
      foto_url: item.foto_path ? `${appUrl}/api/laporan/${item.id}/foto` : null,
      created_at: item.created_at,
      updated_at: item.updated_at,
      user: item.user
        ? { id: item.user.id, name: item.user.name, email: item.user.email }
        : null,
      fasilitas: item.fasilitas
        ? {
            id: item.fasilitas.id,
            nama: item.fasilitas.nama,
            kategori: item.fasilitas.kategori,
            lokasi: item.fasilitas.lokasi,
            kondisi: item.fasilitas.kondisi,
          }
        : null,
    };
  }

  async findEntity(id) {
    const item = await this.laporanRepository.findOne({
      where: { id: Number(id) },
      relations: { user: true, fasilitas: true },
    });
    if (!item) throw new NotFoundException('Laporan tidak ditemukan');
    return item;
  }

  async findOwned(id, userId) {
    const item = await this.findEntity(id);
    if (item.user_id !== Number(userId)) {
      throw new ForbiddenException('Anda tidak memiliki izin untuk mengubah atau menghapus laporan ini');
    }
    return item;
  }

  async ensureFasilitasExists(fasilitasId) {
    const fasilitas = await this.fasilitasRepository.findOne({
      where: { id: Number(fasilitasId) },
    });
    if (!fasilitas) {
      throw new NotFoundException('Fasilitas yang dilaporkan tidak ditemukan');
    }
    return fasilitas;
  }

  async findAll() {
    const items = await this.laporanRepository.find({
      relations: { user: true, fasilitas: true },
      order: { created_at: 'DESC' },
    });
    return items.map((item) => this.toResponse(item));
  }

  async findOne(id) {
    return this.toResponse(await this.findEntity(id));
  }

  async create(data, userId, file) {
    try {
      await this.ensureFasilitasExists(data.fasilitas_id);
    } catch (error) {
      deleteStoredFile(file?.path);
      throw error;
    }

    const saved = await this.laporanRepository.save(
      this.laporanRepository.create({
        user_id: Number(userId),
        fasilitas_id: Number(data.fasilitas_id),
        judul: data.judul,
        deskripsi: data.deskripsi,
        status: 'Menunggu',
        foto_name: file ? file.originalname : null,
        foto_path: file ? file.path : null,
      }),
    );
    return this.findOne(saved.id);
  }

  async update(id, data, userId, file) {
    let item;
    try {
      item = await this.findOwned(id, userId);
      if (data.fasilitas_id !== undefined) {
        await this.ensureFasilitasExists(data.fasilitas_id);
        item.fasilitas_id = Number(data.fasilitas_id);
      }
    } catch (error) {
      deleteStoredFile(file?.path);
      throw error;
    }

    if (data.judul !== undefined) item.judul = data.judul;
    if (data.deskripsi !== undefined) item.deskripsi = data.deskripsi;
    if (data.status !== undefined) item.status = data.status;

    if (file) {
      deleteStoredFile(item.foto_path);
      item.foto_name = file.originalname;
      item.foto_path = file.path;
    } else if (data.remove_foto === '1') {
      deleteStoredFile(item.foto_path);
      item.foto_name = null;
      item.foto_path = null;
    }

    await this.laporanRepository.save(item);
    return this.findOne(item.id);
  }

  async remove(id, userId) {
    const item = await this.findOwned(id, userId);
    deleteStoredFile(item.foto_path);
    await this.laporanRepository.remove(item);
    return { message: 'Laporan berhasil dihapus' };
  }

  async findFoto(id) {
    const item = await this.findEntity(id);
    if (!item.foto_path || !existsSync(item.foto_path)) {
      throw new NotFoundException('Foto laporan tidak ditemukan');
    }
    return item;
  }
}