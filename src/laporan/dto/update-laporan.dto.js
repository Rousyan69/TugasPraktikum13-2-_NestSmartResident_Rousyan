import { Transform } from 'class-transformer';
import { IsIn, IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
const toInt = ({ value }) =>
  value === '' || value === undefined || value === null ? undefined : Number(value);

export class UpdateLaporanDto {
  @IsOptional()
  @Transform(toInt)
  @IsInt({ message: 'ID fasilitas harus berupa angka' })
  @Min(1, { message: 'Fasilitas wajib dipilih' })
  fasilitas_id;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Judul laporan harus berupa teks' })
  @IsNotEmpty({ message: 'Judul laporan wajib diisi' })
  @MaxLength(150, { message: 'Judul laporan maksimal 150 karakter' })
  judul;

  @IsOptional()
  @Transform(trim)
  @IsString({ message: 'Deskripsi laporan harus berupa teks' })
  @IsNotEmpty({ message: 'Deskripsi laporan wajib diisi' })
  deskripsi;

  @IsOptional()
  @Transform(trim)
  @IsIn(['Menunggu', 'Diproses', 'Selesai'], {
    message: 'Status harus Menunggu, Diproses, atau Selesai',
  })
  status;

  @IsOptional()
  @IsIn(['PATCH'])
  _method;

  @IsOptional()
  @IsIn(['0', '1'])
  remove_foto;
}