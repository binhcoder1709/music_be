import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SongHistory } from 'src/shared/schemas/entities/song-history.entity';
import { Song } from 'src/shared/schemas/entities/song.entity';

@Injectable()
export class SongHistoryService {
  constructor(
    @InjectRepository(SongHistory)
    private historyRepo: Repository<SongHistory>,
    @InjectRepository(Song)
    private songRepo: Repository<Song>,
  ) {}

  async add(songId: number, userId?: number) {
    const song = await this.songRepo.findOne({
      where: { id: songId },
    });
    if (!song) throw new NotFoundException('Song not found');
    const record = this.historyRepo.create({ songId, userId });
    return this.historyRepo.save(record);
  }

  async findAll(userId?: number) {
    const where: any = {};
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (userId) where.userId = userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    return this.historyRepo.find({ where, order: { playedAt: 'DESC' } });
  }

  async clear(userId?: number) {
    const where: any = {};
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (userId) where.userId = userId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    await this.historyRepo.delete(where);
    return { success: true };
  }
}
