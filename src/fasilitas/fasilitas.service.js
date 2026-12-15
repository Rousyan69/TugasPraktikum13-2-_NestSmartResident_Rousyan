import {
  Dependencies,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Fasilitas } from './fasilitas.entity';

@Injectable()
@Dependencies(getRepositoryToken(Fasilitas))
export class FasilitasService {
  constructor(fasilitasRepository) {
    this.fasilitasRepository = fasilitasRepository;
  }

  toResponse(item) {
    return {
      id: item.id,
      user_id: item.user_id,
      nama: item.nama,
      kategori: item.kategori,
      lokasi: item.lokasi,
      kondisi: item.kondisi,
      deskripsi: item.deskripsi,
      created_at: item.created_at,
      updated_at: item.updated_at,
      user: item.user
        ? { id: item.user.id, name: item.user.name, email: item.user.email }
        : null,
    };
  }

  async findEntity(id) {
    const item = await this.fasilitasRepository.findOne({
      where: { id: Number(id) },
      relations: { user: true },
    });
    if (!item) throw new NotFoundException('Fasilitas tidak ditemukan');
    return item;
  }

  async findOwned(id, userId) {
    const item = await this.findEntity(id);
    if (item.user_id !== Number(userId)) {
      throw new ForbiddenException('Anda tidak memiliki izin untuk mengubah atau menghapus fasilitas ini');
    }
    return item;
  }

  async findAll() {
    const items = await this.fasilitasRepository.find({
      relations: { user: true },
      order: { created_at: 'DESC' },
    });
    return items.map((item) => this.toResponse(item));
  }

  async findOne(id) {
    return this.toResponse(await this.findEntity(id));
  }

  async create(data, userId) {
    const saved = await this.fasilitasRepository.save(
      this.fasilitasRepository.create({
        nama: data.nama,
        kategori: data.kategori ?? 'Umum',
        lokasi: data.lokasi,
        kondisi: data.kondisi ?? 'Baik',
        deskripsi: data.deskripsi ?? null,
        user_id: Number(userId),
      }),
    );
    return this.findOne(saved.id);
  }

  async update(id, data, userId) {
    const item = await this.findOwned(id, userId);

    if (data.nama !== undefined) item.nama = data.nama;
    if (data.kategori !== undefined) item.kategori = data.kategori;
    if (data.lokasi !== undefined) item.lokasi = data.lokasi;
    if (data.kondisi !== undefined) item.kondisi = data.kondisi;
    if (data.deskripsi !== undefined) item.deskripsi = data.deskripsi;

    await this.fasilitasRepository.save(item);
    return this.findOne(item.id);
  }

  async remove(id, userId) {
    const item = await this.findOwned(id, userId);
    await this.fasilitasRepository.remove(item);
    return { message: 'Fasilitas berhasil dihapus' };
  }
}