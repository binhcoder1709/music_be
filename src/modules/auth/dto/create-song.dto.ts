import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsOptional, IsNumber } from 'class-validator';

export class CreateSongDto {
  @ApiProperty({ example: 'Shape of You', description: 'Tên bài hát' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Ed Sheeran', description: 'Tên ca sĩ hoặc nghệ sĩ' })
  @IsString()
  @IsOptional()
  artist?: string;

  @ApiProperty({ example: 'Divide', description: 'Tên album' })
  @IsString()
  @IsOptional()
  album?: string;

  @ApiProperty({ example: 210, description: 'Thời lượng bài hát (giây)' })
  @IsNumber()
  @IsOptional()
  duration?: number;

  @ApiProperty({ example: 'pop', description: 'Thể loại nhạc' })
  @IsString()
  @IsOptional()
  genre?: string;

  @ApiProperty({ example: 'https://example.com/song.mp3', description: 'URL bài hát' })
  @IsString()
  @IsOptional()
  url?: string;
}
