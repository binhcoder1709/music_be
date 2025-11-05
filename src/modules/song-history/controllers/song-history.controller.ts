import { Controller, Post, Get, Delete, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { SongHistoryService } from '../services/song-history.service';

@ApiTags('song-history')
@Controller('history')
export class SongHistoryController {
  constructor(private readonly historyService: SongHistoryService) {}

  // 🟢 Ghi lại lịch sử nghe nhạc
  @Post(':songId')
  @ApiOperation({ summary: 'Thêm bài hát vào lịch sử nghe nhạc' })
  @ApiParam({ name: 'songId', example: 1, description: 'ID bài hát đã nghe' })
  @ApiQuery({
    name: 'userId',
    required: false,
    example: 5,
    description: 'ID người dùng (tùy chọn)',
  })
  add(@Param('songId') songId: number, @Query('userId') userId?: number) {
    return this.historyService.add(songId, userId);
  }

  // 📋 Lấy lịch sử nghe nhạc của user
  @Get()
  @ApiOperation({ summary: 'Lấy toàn bộ lịch sử nghe nhạc' })
  @ApiQuery({
    name: 'userId',
    required: false,
    example: 5,
    description: 'ID người dùng để lọc',
  })
  findAll(@Query('userId') userId?: number) {
    return this.historyService.findAll(userId);
  }

  // ❌ Xoá toàn bộ lịch sử nghe nhạc của user
  @Delete()
  @ApiOperation({ summary: 'Xoá toàn bộ lịch sử nghe nhạc của người dùng' })
  @ApiQuery({
    name: 'userId',
    required: false,
    example: 5,
    description: 'ID người dùng (tùy chọn)',
  })
  clear(@Query('userId') userId?: number) {
    return this.historyService.clear(userId);
  }
}
