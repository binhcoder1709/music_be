import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Artist } from './artist.entity';
import { Genre } from './genre.entity';
import { User } from './user.entity';

@Entity()
export class Song {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ length: 100 })
  title: string;

  @Column({ nullable: true })
  description: string;

  @ManyToOne(() => Artist, (artist) => artist.songs, { eager: true })
  artist: Artist;

  @ManyToOne(() => Genre, (genre) => genre.songs, { eager: true })
  genre: Genre;

  @ManyToOne(() => User, (user) => user.songs, { eager: true })
  createdBy: User;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
