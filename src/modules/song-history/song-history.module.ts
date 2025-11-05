import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SongHistory } from 'src/shared/schemas/entities/song-history.entity';
import { Song } from 'src/shared/schemas/entities/song.entity';
import { SongHistoryController } from './controllers/song-history.controller';
import { SongHistoryService } from './services/song-history.service';

@Module({
  imports: [TypeOrmModule.forFeature([SongHistory, Song])],
  controllers: [SongHistoryController],
  providers: [SongHistoryService],
})
export class SongHistoryModule {}
