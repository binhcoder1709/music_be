import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { MailQueueService } from './mail-queue.service';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'email',
    }),
  ],
  providers: [MailQueueService],
  exports: [MailQueueService],
})
export class QueueModule {}
