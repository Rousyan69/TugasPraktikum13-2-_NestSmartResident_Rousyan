import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Fasilitas } from '../fasilitas/fasilitas.entity';
import { Laporan } from '../laporan/laporan.entity';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'varchar', length: 100 })
  name;

  @Column({ type: 'varchar', length: 150, unique: true })
  email;

  @Column({ type: 'varchar', length: 255 })
  password;

  @OneToMany(() => Fasilitas, (fasilitas) => fasilitas.user)
  fasilitas;

  @OneToMany(() => Laporan, (laporan) => laporan.user)
  laporan;
}