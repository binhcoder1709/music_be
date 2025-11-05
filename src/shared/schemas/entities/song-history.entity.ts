import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('song_history')
export class SongHistory {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  songId: number;

  @Column({ nullable: true })
  userId: number;

  @CreateDateColumn()
  playedAt: Date; // thời gian nghe bài hát
}
