import { Controller, Get, Post, Body, Param, Patch, Delete } from '@nestjs/common';
import { AlbumService } from './album.service';
import { CreateAlbumDto } from '../auth/dto/create-album.dto';
import { UpdateAlbumDto } from '../auth/dto/update-album.dto';
@Controller('albums')
export class AlbumController {
  constructor(private readonly albumService: AlbumService) {}

  @Post()
  create(@Body() dto: CreateAlbumDto) {
    return this.albumService.create(dto);
  }

  @Get()
  findAll() {
    return this.albumService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.albumService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: number, @Body() dto: UpdateAlbumDto) {
    return this.albumService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.albumService.remove(id);
  }
}
