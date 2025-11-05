import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from 'src/shared/schemas/entities/user.entity';
import { Song } from '../entities/song.entity'; // nếu có bảng bài hát
import { forwardRef } from '@nestjs/common';
@Entity('playlists')
export class Playlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: false })
  isPublic: boolean;

  @ManyToOne(() => User, user => user.playlists, { eager: true })
  createdBy: User;

  @ManyToMany(() => Song, { cascade: true })
  @JoinTable()
  songs: Song[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
