import { IsNotEmpty, IsOptional, IsString, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateSongDto {
  @IsString()
  @IsNotEmpty({ message: 'Title is required' })
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  fileUrl?: string; // ✅ cho phép nếu dùng link nhạc (trường hợp không upload file)

  @IsString()
  @IsOptional()
  coverImage?: string; // ✅ cho phép dùng link ảnh mạng

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  duration?: number; // ✅ hệ thống tự lấy khi upload file

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  albumId?: number;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  genreId?: number;

  @IsNumber()
  @Type(() => Number)
  @IsOptional()
  artistId?: number;

  // ✅ Chuyển sang kiểu Date, không cần ISO strict
  @Type(() => Date)
  @IsOptional()
  releaseDate?: Date;
}
