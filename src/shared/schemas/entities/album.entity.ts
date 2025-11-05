import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { User } from 'src/shared/schemas/entities/user.entity';
import { Song } from '../entities/song.entity'; // nếu có bảng bài hát

@Entity('albums')
export class Album {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  cover_image: string;

  @ManyToOne(() => User, user => user.albums, { eager: true })
  createdBy: User;

  @ManyToMany(() => Song, { cascade: true })
  @JoinTable()
  songs: Song[];

  @CreateDateColumn()
  created_at: Date;

  @UpdateDateColumn()
  updated_at: Date;
}
