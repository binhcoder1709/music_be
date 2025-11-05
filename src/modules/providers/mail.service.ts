import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';

@Injectable()
export class MailQueueService {
  private readonly logger = new Logger(MailQueueService.name);

  constructor(@InjectQueue('email') private readonly emailQueue: Queue) {}

  async sendMail(data: {
    to: string;
    subject: string;
    template: string;
    context: Record<string, any>;
  }): Promise<void> {
    this.logger.log(`📬 Adding job to email queue for ${data.to}...`);

    await this.emailQueue.add('send-verification', data, {
      attempts: 3,
      backoff: { type: 'exponential', delay: 5000 },
    });

    this.logger.log(`✅ Job added to queue for ${data.to}`);
  }
}
