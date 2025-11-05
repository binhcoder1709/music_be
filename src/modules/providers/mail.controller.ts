import { Controller, Get } from '@nestjs/common';
import { MailQueueService } from './mail.service';
import { ApiTags } from '@nestjs/swagger';
@ApiTags('mail') 
@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailQueueService) {}

  @Get('test')
  async sendTestMail() {
    await this.mailService.sendMail({
      to: 'nguyenduca355@gmail.com', // ✅ thay bằng email thật của bạn
      subject: 'Test mail from Music Online 🎵',
      template: './verify-email',
      context: {
        name: 'Đức Anh',
        code: '123456',
      },
    });

    return { message: '✅ Test mail sent successfully!' };
  }
}
