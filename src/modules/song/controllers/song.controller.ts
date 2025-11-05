import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import * as fs from 'fs';
import {
  ApiTags,
  ApiConsumes,
  ApiBody,
  ApiQuery,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import { SongService } from '../services/song.service';
import { CreateSongDto } from '../dtos/create-song.dto';
import { UpdateSongDto } from '../dtos/update-song.dto';

@ApiTags('songs')
@Controller('songs')
export class SongController {
  constructor(private readonly songService: SongService) {}

  // 🟢 Tạo bài hát mới (file nhạc + ảnh bìa hoặc link ảnh)
  @Post()
  @UseInterceptors(
    FilesInterceptor('files', 2, {
      storage: diskStorage({
        destination: (req, file, cb) => {
          const uploadPath = './uploads';
          if (!fs.existsSync(uploadPath)) {
            fs.mkdirSync(uploadPath, { recursive: true });
          }
          cb(null, uploadPath);
        },
        filename: (req, file, cb) => {
          const originalName = file.originalname.replace(/\s+/g, '_');
          const filePath = `./uploads/${originalName}`;

          // Nếu file đã tồn tại => giữ nguyên (không upload lại)
          if (fs.existsSync(filePath)) {
            console.log(
              `⚠️ File "${originalName}" đã tồn tại, không upload lại.`,
            );
            return cb(null, originalName);
          }
          cb(null, originalName);
        },
      }),
    }),
  )
  @ApiOperation({
    summary: 'Tạo bài hát mới',
    description:
      'Tạo mới bài hát bằng cách upload file nhạc (.mp3) và (tuỳ chọn) ảnh bìa. Hoặc chỉ nhập link ảnh bìa online.',
  })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
          description: 'File nhạc (.mp3) và ảnh bìa (tuỳ chọn)',
        },
        title: { type: 'string', example: 'Perfect' },
        description: { type: 'string', example: 'Song by Ed Sheeran' },
        coverImage: {
          type: 'string',
          example: 'https://example.com/cover.jpg',
          description: 'Link ảnh online (nếu không upload ảnh)',
        },
        artistId: { type: 'integer', example: 1 },
        albumId: { type: 'integer', example: 2 },
        genreId: { type: 'integer', example: 3 },
        releaseDate: { type: 'string', example: '2025-06-01' },
      },
      required: ['title'],
    },
  })
  async create(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: CreateSongDto,
  ) {
    const file = files?.[0]; // file nhạc
    const cover = files?.[1]; // ảnh upload (tuỳ chọn)
    return this.songService.create(dto, file, cover);
  }
  // 📋 Lấy danh sách bài hát
  @Get()
  @ApiOperation({
    summary: 'Lấy danh sách bài hát',
    description:
      'Trả về danh sách bài hát (chưa bị xoá), có thể lọc theo nghệ sĩ, album, thể loại hoặc sắp xếp theo lượt phát.',
  })
  @ApiQuery({
    name: 'sortBy',
    required: false,
    description: 'Sắp xếp theo: playCount hoặc releaseDate',
    example: 'playCount',
  })
  @ApiQuery({
    name: 'artistId',
    required: false,
    description: 'Lọc theo nghệ sĩ (artistId)',
    example: 1,
  })
  @ApiQuery({
    name: 'albumId',
    required: false,
    description: 'Lọc theo album (albumId)',
    example: 2,
  })
  @ApiQuery({
    name: 'genreId',
    required: false,
    description: 'Lọc theo thể loại (genreId)',
    example: 3,
  })
  findAll(
    @Query('sortBy') sortBy?: string,
    @Query('artistId') artistId?: number,
    @Query('albumId') albumId?: number,
    @Query('genreId') genreId?: number, // ✅ thêm dòng này
  ) {
    return this.songService.findAll(sortBy, artistId, albumId, genreId);
  }

  // 🔍 Xem chi tiết
  @Get(':id')
  @ApiOperation({ summary: 'Xem chi tiết bài hát' })
  @ApiParam({ name: 'id', example: 1 })
  findOne(@Param('id') id: number) {
    return this.songService.findOne(id);
  }

  // ✏️ Cập nhật bài hát (cho phép upload file nhạc/ảnh mới hoặc link ảnh)
  @Put(':id')
  @UseInterceptors(FilesInterceptor('files', 2, { dest: './uploads' }))
  @ApiConsumes('multipart/form-data')
  @ApiOperation({
    summary: 'Cập nhật bài hát',
    description:
      'Có thể cập nhật thông tin, đổi file nhạc, đổi ảnh bìa (upload mới hoặc dùng link online).',
  })
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: { type: 'string', format: 'binary' },
          description: 'File nhạc mới hoặc ảnh bìa mới (tuỳ chọn)',
        },
        title: { type: 'string', example: 'Perfect (Remix)' },
        description: { type: 'string', example: 'Remix version' },
        coverImage: {
          type: 'string',
          example: 'https://example.com/new-cover.jpg',
          description: 'Link ảnh online (nếu không upload ảnh)',
        },
        releaseDate: { type: 'string', example: '2025-06-02' },
      },
    },
  })
  async update(
    @Param('id') id: number,
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UpdateSongDto,
  ) {
    const file = files?.[0];
    const cover = files?.[1];
    return this.songService.update(id, dto, file, cover);
  }

  // 🧹 Xoá mềm
  @Delete(':id')
  @ApiOperation({ summary: 'Xoá mềm bài hát' })
  remove(@Param('id') id: number) {
    return this.songService.remove(id);
  }

  // ♻️ Khôi phục
  @Put(':id/restore')
  @ApiOperation({ summary: 'Khôi phục bài hát đã xoá' })
  restore(@Param('id') id: number) {
    return this.songService.restore(id);
  }

  // ▶️ Tăng lượt phát
  @Post(':id/play')
  @ApiOperation({ summary: 'Tăng lượt phát bài hát' })
  incrementPlay(@Param('id') id: number) {
    return this.songService.incrementPlayCount(id);
  }
}
