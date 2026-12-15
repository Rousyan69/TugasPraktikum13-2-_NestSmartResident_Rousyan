import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { User } from '../users/user.entity';
import { Fasilitas } from '../fasilitas/fasilitas.entity';

@Entity('laporan')
export class Laporan {
  @PrimaryGeneratedColumn()
  id;

  @Column({ type: 'int' })
  user_id;

  @Column({ type: 'int' })
  fasilitas_id;

  @Column({ type: 'varchar', length: 150 })
  judul;

  @Column({ type: 'text' })
  deskripsi;

  @Column({ type: 'varchar', length: 50, default: 'Menunggu' })
  status;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_name;

  @Column({ type: 'varchar', length: 255, nullable: true })
  foto_path;

  @CreateDateColumn()
  created_at;

  @UpdateDateColumn()
  updated_at;

  @ManyToOne(() => User, (user) => user.laporan, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user;

  @ManyToOne(() => Fasilitas, (fasilitas) => fasilitas.laporan, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'fasilitas_id' })
  fasilitas;
}