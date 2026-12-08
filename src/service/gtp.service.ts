import { Injectable } from '@nestjs/common';
import { OpenRouter } from '@openrouter/sdk';
import type { AiProvider } from './ai-provider.interface.js';

@Injectable()
export class GtpService implements AiProvider {
  async *chat(message: string): AsyncGenerator<string> {
    const stream = await new OpenRouter().chat.send({
      chatRequest: {
        model: 'openai/gpt-oss-20b',
        messages: [{ role: 'user', content: message }],
        stream: true,
      },
    });
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) yield content;
    }
  }
}
