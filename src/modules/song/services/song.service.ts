import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, IsNull } from 'typeorm';
import { Song } from 'src/shared/schemas/entities/song.entity';
import { CreateSongDto } from '../dtos/create-song.dto';
import { UpdateSongDto } from '../dtos/update-song.dto';
import * as mm from 'music-metadata';
import { join } from 'path';
import * as fs from 'fs';

@Injectable()
export class SongService {
  constructor(
    @InjectRepository(Song)
    private readonly songRepo: Repository<Song>,
  ) {}

  /** 🟢 Tạo bài hát mới (upload nhạc & ảnh bìa hoặc dùng link online) */
  async create(
    data: CreateSongDto,
    file?: Express.Multer.File,
    coverFile?: Express.Multer.File,
  ) {
    // 🔧 Đảm bảo thư mục uploads tồn tại
    const uploadDir = join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    let duration: number | undefined = undefined;

    // 🎵 Nếu có file nhạc upload → lấy metadata & link local
    if (file) {
      const filePath = join(process.cwd(), file.path);
      try {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        const metadata = await mm.parseFile(filePath);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
        duration = metadata.format.duration ?? undefined;
      } catch {
        console.warn(`⚠️ Không thể đọc metadata của file: ${file.filename}`);
      }
      data.fileUrl = `http://localhost:3000/uploads/${file.filename}`;
    }

    // 🖼️ Nếu có ảnh upload → dùng đường dẫn cục bộ
    if (coverFile) {
      data.coverImage = `http://localhost:3000/uploads/${coverFile.filename}`;
    }

    const song = this.songRepo.create({
      ...data,
      duration,
      playCount: 0,
    });

    return this.songRepo.save(song);
  }

  /** 📋 Lấy danh sách bài hát */
  async findAll(
    sortBy?: string,
    artistId?: number,
    albumId?: number,
    genreId?: number, // ✅ thêm tham số
  ) {
    const where: any = { deletedAt: null };

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (artistId) where.artistId = artistId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (albumId) where.albumId = albumId;
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (genreId) where.genreId = genreId; // ✅ thêm điều kiện lọc theo thể loại

    const order: any = {};
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    if (sortBy === 'playCount') order.playCount = 'DESC';
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    else if (sortBy === 'releaseDate') order.releaseDate = 'DESC';

    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
    return this.songRepo.find({ where, order });
  }

  /** 🔍 Lấy chi tiết 1 bài hát */
  async findOne(id: number) {
    const song = await this.songRepo.findOne({
      where: { id, deletedAt: IsNull() },
    });
    if (!song) throw new NotFoundException('Song not found');
    return song;
  }

  /** ✏️ Cập nhật bài hát (có thể đổi file nhạc, ảnh bìa hoặc dùng link ảnh online) */
  async update(
    id: number,
    data: UpdateSongDto,
    file?: Express.Multer.File,
    coverFile?: Express.Multer.File,
  ) {
    const song = await this.findOne(id);

    const uploadDir = join(process.cwd(), 'uploads');
    if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

    // 🎵 Nếu có file nhạc mới → cập nhật duration & URL, xoá file cũ nếu khác
    if (file) {
      const filePath = join(process.cwd(), file.path);
      try {
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
        const metadata = await mm.parseFile(filePath);
        // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-member-access
        data.duration = metadata.format.duration ?? song.duration;
      } catch {
        console.warn(`⚠️ Không thể đọc metadata của file: ${file.filename}`);
      }
      data.fileUrl = `http://localhost:3000/uploads/${file.filename}`;

      if (
        song.fileUrl &&
        song.fileUrl.includes('/uploads/') &&
        !song.fileUrl.endsWith(file.filename)
      ) {
        const oldFile = join(
          process.cwd(),
          'uploads',
          song.fileUrl.split('/').pop()!,
        );
        if (fs.existsSync(oldFile)) fs.unlinkSync(oldFile);
      }
    }

    // 🖼️ Nếu có ảnh mới (upload) → cập nhật, xoá ảnh cũ nếu có
    if (coverFile) {
      data.coverImage = `http://localhost:3000/uploads/${coverFile.filename}`;

      if (
        song.coverImage &&
        song.coverImage.includes('/uploads/') &&
        !song.coverImage.endsWith(coverFile.filename)
      ) {
        const oldImg = join(
          process.cwd(),
          'uploads',
          song.coverImage.split('/').pop()!,
        );
        if (fs.existsSync(oldImg)) fs.unlinkSync(oldImg);
      }
    } else if (
      data.coverImage &&
      !data.coverImage.startsWith('http://localhost:3000/uploads/')
    ) {
      // Nếu là link ảnh mạng → giữ nguyên, không xóa local file
      song.coverImage = data.coverImage;
    }

    Object.assign(song, data);
    return this.songRepo.save(song);
  }

  /** 🧹 Xoá mềm bài hát */
  async remove(id: number) {
    const song = await this.findOne(id);
    await this.songRepo.softRemove(song);
    return { message: '🧹 Song soft deleted successfully' };
  }

  /** ♻️ Khôi phục bài hát */
  async restore(id: number) {
    await this.songRepo.restore(id);
    return { message: '♻️ Song restored successfully' };
  }

  /** ▶️ Tăng lượt phát */
  async incrementPlayCount(id: number) {
    const song = await this.findOne(id);
    song.playCount++;
    return this.songRepo.save(song);
  }
}
