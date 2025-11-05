import { Process, Processor } from '@nestjs/bull';
import type { Job } from 'bull';
import { MailerService } from '@nestjs-modules/mailer';
import { Logger } from '@nestjs/common';

@Processor('email')
export class MailProcessor {
  private readonly logger = new Logger(MailProcessor.name);

  constructor(private readonly mailerService: MailerService) {}

  @Process('send-verification')
  async handleVerification(job: Job<{
    to: string;
    subject: string;
    template: string;
    context: Record<string, any>;
  }>): Promise<void> {
    const { to, subject, template, context } = job.data;

    this.logger.log(`📩 Sending mail to ${to}...`);

    await this.mailerService.sendMail({
      to,
      subject,
      template,
      context,
    });

    this.logger.log(`✅ Mail sent to ${to}`);
  }
}
