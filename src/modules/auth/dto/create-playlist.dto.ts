import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, IsBoolean, IsArray } from 'class-validator';

export class CreatePlaylistDto {
  @ApiProperty({ example: 'My Chill Mix', description: 'Tên playlist' })
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty({ example: 'Nhạc chill nghe buổi tối', required: false })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: true, description: 'Playlist công khai hay riêng tư', required: false })
  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;

  @ApiProperty({ example: [1, 2, 3], description: 'Danh sách ID bài hát', required: false })
  @IsOptional()
  @IsArray()
  songIds?: number[];
}
