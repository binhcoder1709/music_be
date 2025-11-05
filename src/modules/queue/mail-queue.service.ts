import { Injectable } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import { Queue } from 'bull';

@Injectable()
export class MailQueueService {
  constructor(@InjectQueue('email') private readonly mailQueue: Queue) {}

  async addMailJob(emailData: any) {
    await this.mailQueue.add('sendMail', emailData, {
      attempts: 3,
      backoff: 5000,
    });
  }
}
