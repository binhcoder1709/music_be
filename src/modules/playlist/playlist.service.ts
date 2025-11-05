import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Playlist } from '../../shared/schemas/entities/playlist.entity';
import { CreatePlaylistDto } from '../auth/dto/create-playlist.dto';
import { UpdatePlaylistDto } from '../auth/dto/update-playlist.dto';

@Injectable()
export class PlaylistService {
  constructor(
    @InjectRepository(Playlist)
    private readonly playlistRepository: Repository<Playlist>,
  ) {}

  async create(dto: CreatePlaylistDto) {
    const playlist = this.playlistRepository.create(dto);
    return await this.playlistRepository.save(playlist);
  }

  async findAll() {
    return await this.playlistRepository.find({ relations: ['songs'] });
  }

  async findOne(id: number) {
    return await this.playlistRepository.findOne({
      where: { id },
      relations: ['songs'],
    });
  }

  async update(id: number, dto: UpdatePlaylistDto) {
    await this.playlistRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return await this.playlistRepository.delete(id);
  }
}
