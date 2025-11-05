import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Album } from '../../shared/schemas/entities/album.entity';
import { CreateAlbumDto } from '../auth/dto/create-album.dto';
import { UpdateAlbumDto } from '../auth/dto/update-album.dto';
import { Song } from '../../shared/schemas/entities/song.entity';

@Injectable()
export class AlbumService {
  constructor(
    @InjectRepository(Album) private albumRepo: Repository<Album>,
    @InjectRepository(Song) private songRepo: Repository<Song>,
  ) {}

  async create(dto: CreateAlbumDto) {
    const songs = dto.songIds?.length
      ? await this.songRepo.findBy({ id: In(dto.songIds) })
      : [];
    const album = this.albumRepo.create({ ...dto, songs });
    return this.albumRepo.save(album);
  }

  findAll() {
    return this.albumRepo.find({ relations: ['songs', 'createdBy'] });
  }

  async findOne(id: number) {
    const album = await this.albumRepo.findOne({ where: { id }, relations: ['songs', 'createdBy'] });
    if (!album) throw new NotFoundException('Album not found');
    return album;
  }

  async update(id: number, dto: UpdateAlbumDto) {
    const album = await this.findOne(id);
    Object.assign(album, dto);
    return this.albumRepo.save(album);
  }

  async remove(id: number) {
    const album = await this.findOne(id);
    return this.albumRepo.remove(album);
  }
}
