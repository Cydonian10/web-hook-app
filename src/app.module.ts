import { Module } from '@nestjs/common';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { GroqService } from './service/groq.service.js';
import { GtpService } from './service/gtp.service.js';
import { AiRouterService } from './service/ai-router.service.js';
import { WebhookModule } from './webhook/webhook.module.js';

@Module({
  imports: [WebhookModule],
  controllers: [AppController],
  providers: [AppService, GroqService, GtpService, AiRouterService],
})
export class AppModule {}
