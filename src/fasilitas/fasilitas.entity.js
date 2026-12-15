import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Laporan } from '../laporan/laporan.entity';

@Entity('fasilitas')
export class Fasilitas {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'varchar', length: 150 })
  nama;

  @Column({ type: 'varchar', length: 100, nullable: true })
  kategori;

  @Column({ type: 'varchar', length: 200 })
  lokasi;

  @Column({ type: 'varchar', length: 50, default: 'Baik' })
  kondisi;

  @Column({ type: 'text', nullable: true })
  deskripsi;

  @Column({ type: 'int', nullable: true })
  user_id;

  @CreateDateColumn()
  created_at;

  @UpdateDateColumn()
  updated_at;

  @ManyToOne(() => User, (user) => user.fasilitas, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user;

  @OneToMany(() => Laporan, (laporan) => laporan.fasilitas)
  laporan;
}