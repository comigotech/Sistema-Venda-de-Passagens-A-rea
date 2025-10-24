import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { Public } from './common/decorators/public.decorator';

@ApiTags('Health')
@Controller()
export class AppController {
  @Get()
  @Public()
  @ApiOperation({ summary: 'Health check da aplicação' })
  @ApiResponse({ 
    status: 200, 
    description: 'Aplicação funcionando corretamente',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            message: { type: 'string', example: 'RennerFly API está funcionando!' },
            version: { type: 'string', example: '1.0.0' },
            timestamp: { type: 'string', example: '2025-10-23T14:30:00.000Z' }
          }
        },
        timestamp: { type: 'string', example: '2025-10-23T14:30:00.000Z' },
        path: { type: 'string', example: '/api/v1/' }
      }
    }
  })
  getHello() {
    return {
      message: 'RennerFly API está funcionando!',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('health')
  @Public()
  @ApiOperation({ summary: 'Health check detalhado' })
  @ApiResponse({ 
    status: 200, 
    description: 'Status detalhado da aplicação',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            status: { type: 'string', example: 'ok' },
            database: { type: 'string', example: 'connected' },
            timestamp: { type: 'string', example: '2025-10-23T14:30:00.000Z' },
            uptime: { type: 'number', example: 123.456 }
          }
        },
        timestamp: { type: 'string', example: '2025-10-23T14:30:00.000Z' },
        path: { type: 'string', example: '/api/v1/health' }
      }
    }
  })
  getHealth() {
    return {
      status: 'ok',
      database: 'connected',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
    };
  }
}
