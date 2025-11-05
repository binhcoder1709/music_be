import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { MailerModule } from '@nestjs-modules/mailer';
import { join } from 'path';

import { MailQueueService } from './mail.service';
import { MailProcessor } from './mail.processor';
import { MailController } from './mail.controller';

@Module({
	imports: [
		BullModule.registerQueue({ name: 'email' }),
		MailerModule.forRoot({
			transport: {
				host: process.env.MAIL_HOST || 'smtp.example.com',
				port: Number(process.env.MAIL_PORT) || 587,
				secure: false,
				auth: {
					user: process.env.MAIL_USER || '',
					pass: process.env.MAIL_PASS || '',
				},
			},
			defaults: {
				from: process.env.MAIL_FROM || 'no-reply@example.com',
			},
			template: {
				dir: join(process.cwd(), 'src', 'templates', 'emails'),
				// Use handlebars if available at runtime. Using require to avoid import type issues in some setups.
				adapter: (() => {
					try {
						// eslint-disable-next-line @typescript-eslint/no-var-requires
						const { HandlebarsAdapter } = require('@nestjs-modules/mailer/dist/adapters/handlebars.adapter');
						return new HandlebarsAdapter();
					} catch (e) {
						return undefined as any;
					}
				})(),
				options: {
					strict: true,
				},
			},
		}),
	],
	controllers: [MailController],
	providers: [MailQueueService, MailProcessor],
	exports: [MailQueueService],
})
export class MailModule {}
