import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
} from 'typeorm';

@Entity('wishlist')
export class Wishlist {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  songId: number;

  @Column({ nullable: true })
  userId: number; // có thể null nếu chưa có user module

  @CreateDateColumn()
  addedAt: Date;
}
