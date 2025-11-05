import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from 'src/shared/schemas/entities/song.entity';
import { CreateSongDto } from '../auth/dto/create-song.dto';
import { UpdateSongDto } from '../auth/dto/update-song.dto';

@Injectable()
export class SongService {
  constructor(
    @InjectRepository(Song)
    private songRepository: Repository<Song>,
  ) {}

  create(dto: CreateSongDto) {
    const song = this.songRepository.create(dto);
    return this.songRepository.save(song);
  }

  findAll() {
    return this.songRepository.find();
  }

  findOne(id: number) {
    return this.songRepository.findOne({ where: { id } });
  }

  async update(id: number, dto: UpdateSongDto) {
    await this.songRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const song = await this.findOne(id);
    if (song) {
      await this.songRepository.remove(song);
      return { message: 'Đã xóa bài hát thành công' };
    }
    return { message: 'Không tìm thấy bài hát' };
  }
}
