import { Controller, Get } from '@nestjs/common';

@Controller('webhook')
export class WebHookController {
  @Get()
  handler() {
    return {
      message: 'Generando repuesta del web hook',
    };
  }
}
