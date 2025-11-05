import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Wishlist } from 'src/shared/schemas/entities/wishlist.entity';
import { Song } from 'src/shared/schemas/entities/song.entity';
import { WishlistController } from './controllers/wishlist.controller';
import { WishlistService } from './services/wishlist.service';

@Module({
  imports: [TypeOrmModule.forFeature([Wishlist, Song])],
  controllers: [WishlistController],
  providers: [WishlistService],
})
export class WishlistModule {}
