import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
  Res,
} from '@nestjs/common';
import type { Response } from 'express';
import { AppService } from './app.service.js';
import { GroqService } from './service/groq.service.js';
import { AiRouterService } from './service/ai-router.service.js';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly groqService: GroqService,
    private readonly aiRouter: AiRouterService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('groq')
  async probarGroq(): Promise<string> {
    let respuesta = '';

    for await (const fragmento of this.groqService.chat('Hola, ¿cómo estás?')) {
      respuesta += fragmento;
    }

    return respuesta;
  }

  @Post('chat')
  async chat(@Body() body: unknown, @Res() response: Response): Promise<void> {
    if (
      !body ||
      typeof body !== 'object' ||
      !('message' in body) ||
      typeof body.message !== 'string' ||
      !body.message.trim() ||
      body.message.length > 4000
    ) {
      throw new BadRequestException(
        'El mensaje debe tener entre 1 y 4000 caracteres.',
      );
    }
    response.setHeader('Content-Type', 'application/x-ndjson; charset=utf-8');
    response.setHeader('Cache-Control', 'no-cache, no-transform');
    response.setHeader('X-Accel-Buffering', 'no');
    try {
      for await (const fragment of this.aiRouter.chat(body.message.trim())) {
        if (response.destroyed) return;
        response.write(JSON.stringify({ text: fragment }) + '\n');
      }
      response.end(JSON.stringify({ done: true }) + '\n');
    } catch {
      if (!response.destroyed)
        response.end(
          JSON.stringify({
            error: 'No se pudo completar la respuesta del proveedor de IA.',
          }) + '\n',
        );
    }
  }
}
