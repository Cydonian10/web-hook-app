import { Injectable } from '@nestjs/common';
import { Groq } from 'groq-sdk';
import type { AiProvider } from './ai-provider.interface.js';

@Injectable()
export class GroqService implements AiProvider {

  async *chat(
    message: string,
    model = 'qwen/qwen3.8-27b',
  ): AsyncGenerator<string> {
    const completion = await new Groq().chat.completions.create({
      messages: [{ role: 'user', content: message }],
      model,
      temperature: 0.6,
      max_completion_tokens: 2048,
      top_p: 0.95,
      stream: true,
    });

    for await (const chunk of completion) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) yield content;
    }
  }
}
