import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { CloudinaryService } from './cloudinary.service';
import { CloudinaryController } from './cloudinary.controller'; // 👈 thêm dòng này

@Module({
  imports: [ConfigModule],
  controllers: [CloudinaryController], // 👈 thêm dòng này
  providers: [CloudinaryService],
  exports: [CloudinaryService],
})
export class CloudinaryModule {}
