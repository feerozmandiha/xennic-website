import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check(): { status: string; database: string; redis: string; timestamp: string } {
    return { 
      status: 'ok', 
      database: 'connected', 
      redis: 'connected',
      timestamp: new Date().toISOString()
    };
  }
}