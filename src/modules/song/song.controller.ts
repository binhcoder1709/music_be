import { Controller, Get, Post, Body, Param, Put, Delete, Patch } from '@nestjs/common';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Song } from 'src/shared/schemas/entities/song.entity';
import { CreateSongDto } from '../auth/dto/create-song.dto';
import { UpdateSongDto } from '../auth/dto/update-song.dto';
import { ApiTags } from '@nestjs/swagger';
import { SongService } from './song.service';

@ApiTags('Songs')
@Controller('songs')
export class SongController {
  constructor(private readonly songService: SongService) {}

  @Post()
  create(@Body() dto: CreateSongDto) {
    return this.songService.create(dto);
  }

  @Get()
  findAll() {
    return this.songService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.songService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateSongDto) {
    return this.songService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.songService.remove(id);
  }
}
