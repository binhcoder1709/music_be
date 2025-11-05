
import { Module, forwardRef } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Song } from '../../shared/schemas/entities/song.entity';
import { SongService } from './song.service';
import { SongController } from './song.controller';
import { PlaylistModule } from '../playlist/playlist.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Song]),
    forwardRef(() => PlaylistModule),
  ],
  controllers: [],
  providers: [SongService],
  exports: [SongService],
  
})
export class SongModule {}
