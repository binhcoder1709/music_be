import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
  import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
  import { PlaylistService } from './playlist.service';
  import { CreatePlaylistDto } from '../auth/dto/create-playlist.dto';
  import { UpdatePlaylistDto } from '../auth/dto/update-playlist.dto';
  import { Playlist } from 'src/shared/schemas/entities/playlist.entity';
  
  @ApiTags('Playlists')
  @Controller('playlists')
  export class PlaylistController {
    constructor(private readonly playlistService: PlaylistService) {}
  
    @Post()
    @ApiOperation({ summary: 'Tạo playlist mới' })
    @ApiResponse({ status: 201, description: 'Playlist đã được tạo', type: Playlist })
    create(@Body() dto: CreatePlaylistDto) {
      return this.playlistService.create(dto);
    }
  
    @Get()
    @ApiOperation({ summary: 'Lấy danh sách tất cả playlist' })
    @ApiResponse({ status: 200, description: 'Danh sách playlist', type: [Playlist] })
    findAll() {
      return this.playlistService.findAll();
    }
  
    @Get(':id')
    @ApiOperation({ summary: 'Lấy chi tiết playlist theo ID' })
    @ApiResponse({ status: 200, description: 'Thông tin playlist', type: Playlist })
    findOne(@Param('id', ParseIntPipe) id: number) {
      return this.playlistService.findOne(id);
    }
  
    @Patch(':id')
    @ApiOperation({ summary: 'Cập nhật playlist' })
    @ApiResponse({ status: 200, description: 'Playlist đã được cập nhật', type: Playlist })
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePlaylistDto) {
      return this.playlistService.update(id, dto);
    }
  
    @Delete(':id')
    @ApiOperation({ summary: 'Xóa playlist' })
    @ApiResponse({ status: 200, description: 'Playlist đã bị xóa' })
    remove(@Param('id', ParseIntPipe) id: number) {
      return this.playlistService.remove(id);
    }
  }

export { Playlist };
  