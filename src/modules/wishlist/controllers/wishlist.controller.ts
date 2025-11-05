import { Controller, Get, Post, Delete, Param, Query } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { WishlistService } from '../services/wishlist.service';

@ApiTags('wishlist')
@Controller('wishlist')
export class WishlistController {
  constructor(private readonly wishlistService: WishlistService) {}

  // 🟢 Thêm bài hát vào danh sách yêu thích
  @Post(':songId')
  @ApiOperation({ summary: 'Thêm bài hát vào danh sách yêu thích' })
  @ApiParam({ name: 'songId', type: Number, description: 'ID bài hát' })
  @ApiQuery({
    name: 'userId',
    required: false,
    type: Number,
    description: 'ID người dùng (tạm thời nếu chưa có module user)',
  })
  add(@Param('songId') songId: number, @Query('userId') userId?: number) {
    return this.wishlistService.addSong(songId, userId);
  }

  // 📋 Lấy danh sách bài hát yêu thích của người dùng
  @Get()
  @ApiOperation({ summary: 'Lấy danh sách bài hát yêu thích của người dùng' })
  @ApiQuery({
    name: 'userId',
    required: false,
    type: Number,
    description: 'ID người dùng (tạm thời nếu chưa có module user)',
  })
  findAll(@Query('userId') userId?: number) {
    return this.wishlistService.findAll(userId);
  }

  // ❌ Xoá một mục yêu thích (theo ID của wishlist)
  @Delete(':id')
  @ApiOperation({ summary: 'Xoá một bài hát khỏi danh sách yêu thích' })
  @ApiParam({ name: 'id', type: Number, description: 'ID mục trong wishlist' })
  remove(@Param('id') id: number) {
    return this.wishlistService.remove(id);
  }

  // ❌ Xoá tất cả bài hát yêu thích của một người dùng
  @Delete()
  @ApiOperation({ summary: 'Xoá toàn bộ danh sách yêu thích của người dùng' })
  @ApiQuery({
    name: 'userId',
    required: false,
    type: Number,
    description: 'ID người dùng cần xoá toàn bộ danh sách yêu thích',
  })
  clear(@Query('userId') userId?: number) {
    return this.wishlistService.clearAll(userId);
  }

  // ❌ Xoá toàn bộ mục yêu thích của một bài hát cụ thể (toàn bộ người dùng)
  @Delete('song/:songId')
  @ApiOperation({
    summary: 'Xoá toàn bộ mục yêu thích của một bài hát (mọi người dùng)',
  })
  @ApiParam({ name: 'songId', type: Number, description: 'ID bài hát' })
  removeBySong(@Param('songId') songId: number) {
    return this.wishlistService.removeBySong(songId);
  }
}
