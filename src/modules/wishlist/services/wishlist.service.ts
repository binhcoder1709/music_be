import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Wishlist } from 'src/shared/schemas/entities/wishlist.entity';
import { Song } from 'src/shared/schemas/entities/song.entity';

@Injectable()
export class WishlistService {
  constructor(
    @InjectRepository(Wishlist)
    private wishlistRepo: Repository<Wishlist>,
    @InjectRepository(Song)
    private songRepo: Repository<Song>,
  ) {}

  async addSong(songId: number, userId?: number) {
    const song = await this.songRepo.findOne({ where: { id: songId } });
    if (!song) throw new NotFoundException('Song not found');
    const item = this.wishlistRepo.create({ songId, userId });
    return this.wishlistRepo.save(item);
  }

  async findAll(userId?: number) {
    const where: any = {};
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (userId) where.userId = userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    return this.wishlistRepo.find({ where, order: { addedAt: 'DESC' } });
  }

  async remove(id: number) {
    const item = await this.wishlistRepo.findOneBy({ id });
    if (!item) throw new NotFoundException('Wishlist item not found');
    await this.wishlistRepo.remove(item);
    return { success: true, message: 'Removed from wishlist' };
  }

  /** ❌ Xoá toàn bộ danh sách yêu thích của người dùng */
  async clearAll(userId?: number) {
    const where: any = {};
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (userId) where.userId = userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    await this.wishlistRepo.delete(where);
    return { success: true, message: 'Wishlist cleared successfully' };
  }

  /** ❌ Xoá toàn bộ mục yêu thích của một bài hát (mọi người dùng) */
  async removeBySong(songId: number) {
    const count = await this.wishlistRepo.count({ where: { songId } });
    if (count === 0) {
      throw new NotFoundException('No wishlist entries found for this song');
    }
    await this.wishlistRepo.delete({ songId });
    return {
      success: true,
      message: `Removed ${count} wishlist entries for song ID ${songId}`,
    };
  }
}
