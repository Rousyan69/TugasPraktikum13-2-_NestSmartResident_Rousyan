import { Transform } from 'class-transformer';
import { IsInt, IsNotEmpty, IsString, MaxLength, Min } from 'class-validator';

const trim = ({ value }) => (typeof value === 'string' ? value.trim() : value);
const toInt = ({ value }) =>
  value === '' || value === undefined || value === null ? undefined : Number(value);

export class CreateLaporanDto {
  @Transform(toInt)
  @IsInt({ message: 'ID fasilitas harus berupa angka' })
  @Min(1, { message: 'Fasilitas wajib dipilih' })
  fasilitas_id;

  @Transform(trim)
  @IsString({ message: 'Judul laporan harus berupa teks' })
  @IsNotEmpty({ message: 'Judul laporan wajib diisi' })
  @MaxLength(150, { message: 'Judul laporan maksimal 150 karakter' })
  judul;

  @Transform(trim)
  @IsString({ message: 'Deskripsi laporan harus berupa teks' })
  @IsNotEmpty({ message: 'Deskripsi laporan wajib diisi' })
  deskripsi;
}