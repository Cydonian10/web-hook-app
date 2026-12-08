import { Module } from '@nestjs/common';
import { WebHookController } from './controllers/web-hook.controller.js';

@Module({
  controllers: [WebHookController],
})
export class WebhookModule {}
