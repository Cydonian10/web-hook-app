import { Injectable } from '@nestjs/common';
import type { AiProvider } from './ai-provider.interface.js';
import { GroqService } from './groq.service.js';
import { GtpService } from './gtp.service.js';

@Injectable()
export class AiRouterService {
  private nextProvider = 0;
  private readonly providers: AiProvider[];

  constructor(groq: GroqService, gtp: GtpService) {
    this.providers = [groq, gtp];
  }

  chat(message: string): AsyncGenerator<string> {
    const provider = this.providers[this.nextProvider];
    this.nextProvider = (this.nextProvider + 1) % this.providers.length;
    console.log(this.nextProvider);
    return provider.chat(message);
  }
}
