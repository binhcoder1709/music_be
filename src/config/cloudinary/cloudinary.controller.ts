import {
    Controller,
    Post,
    UploadedFile,
    UploadedFiles,
    UseInterceptors,
    Delete,
    Body,
  } from '@nestjs/common';
  import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
  import { CloudinaryService } from './cloudinary.service';
  import {
    ApiTags,
    ApiConsumes,
    ApiBody,
    ApiOperation,
    ApiResponse,
  } from '@nestjs/swagger';
  
  @ApiTags('Cloudinary') // 👈 Nhóm hiển thị trên Swagger
  @Controller('cloudinary')
  export class CloudinaryController {
    constructor(private readonly cloudinaryService: CloudinaryService) {}
  
    // -------------------- UPLOAD SINGLE --------------------
    @Post('upload')
    @ApiOperation({ summary: 'Upload single image to Cloudinary' })
    @ApiConsumes('multipart/form-data') // 👈 Quan trọng để hiện form upload
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          file: {
            type: 'string',
            format: 'binary', // 👈 Cho phép chọn file
          },
        },
      },
    })
    @ApiResponse({
      status: 201,
      description: 'Image uploaded successfully',
      schema: {
        example: {
          public_id: 'uploads/sample_image',
          secure_url: 'https://res.cloudinary.com/demo/image/upload/sample.jpg',
        },
      },
    })
    @UseInterceptors(FileInterceptor('file'))
    async uploadFile(@UploadedFile() file: Express.Multer.File) {
      return this.cloudinaryService.uploadImage(file);
    }
  
    // -------------------- UPLOAD MULTIPLE --------------------
    @Post('uploads')
    @ApiOperation({ summary: 'Upload multiple images to Cloudinary' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          files: {
            type: 'array',
            items: {
              type: 'string',
              format: 'binary',
            },
          },
        },
      },
    })
    @ApiResponse({
      status: 201,
      description: 'Multiple images uploaded successfully',
      schema: {
        example: [
          {
            public_id: 'uploads/image_1',
            secure_url:
              'https://res.cloudinary.com/demo/image/upload/v123456/image_1.jpg',
          },
          {
            public_id: 'uploads/image_2',
            secure_url:
              'https://res.cloudinary.com/demo/image/upload/v123456/image_2.jpg',
          },
        ],
      },
    })
    @UseInterceptors(FilesInterceptor('files'))
    async uploadMultiple(@UploadedFiles() files: Express.Multer.File[]) {
      return Promise.all(
        files.map((file) => this.cloudinaryService.uploadImage(file)),
      );
    }
  
    // -------------------- DELETE IMAGE --------------------
    @Delete('remove')
    @ApiOperation({ summary: 'Delete image from Cloudinary' })
    @ApiBody({
      schema: {
        type: 'object',
        properties: {
          public_id: {
            type: 'string',
            example: 'uploads/sample_image',
          },
        },
      },
    })
    @ApiResponse({
      status: 200,
      description: 'Image deleted successfully',
      schema: {
        example: {
          result: 'ok',
        },
      },
    })
    async removeImage(@Body('public_id') publicId: string) {
      return this.cloudinaryService.deleteImage(publicId);
    }
  }
  