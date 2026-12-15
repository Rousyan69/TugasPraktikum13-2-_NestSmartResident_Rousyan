import { Transform } from 'class-transformer';
import { IsIn, IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);

export class UpdateFasilitasDto {
  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Nama fasilitas harus berupa teks' })
  @IsNotEmpty({ message: 'Nama fasilitas wajib diisi' })
  @MaxLength(150, { message: 'Nama fasilitas maksimal 150 karakter' })
  nama;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Kategori harus berupa teks' })
  @MaxLength(100, { message: 'Kategori maksimal 100 karakter' })
  kategori;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Lokasi harus berupa teks' })
  @IsNotEmpty({ message: 'Lokasi wajib diisi' })
  @MaxLength(200, { message: 'Lokasi maksimal 200 karakter' })
  lokasi;

  @IsOptional()
  @Transform(trim)
  @IsIn(['Baik', 'Rusak Ringan', 'Rusak Berat'], {
    message: 'Kondisi harus Baik, Rusak Ringan, atau Rusak Berat',
  })
  kondisi;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Deskripsi harus berupa teks' })
  deskripsi;

  @IsOptional()
  @IsIn(['PATCH'])
  _method;
}