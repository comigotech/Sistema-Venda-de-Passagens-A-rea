import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { Prisma } from '@prisma/client';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(PrismaExceptionFilter.name);

  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status: number;
    let message: string;
    let error: string;

    switch (exception.code) {
      case 'P2002':
        // Violação de constraint único
        status = HttpStatus.CONFLICT;
        message = 'Registro já existe com os dados fornecidos';
        error = 'Conflict';
        break;

      case 'P2025':
        // Registro não encontrado
        status = HttpStatus.NOT_FOUND;
        message = 'Registro não encontrado';
        error = 'Not Found';
        break;

      case 'P2003':
        // Violação de foreign key
        status = HttpStatus.BAD_REQUEST;
        message = 'Referência inválida fornecida';
        error = 'Bad Request';
        break;

      case 'P2014':
        // Violação de relacionamento
        status = HttpStatus.BAD_REQUEST;
        message = 'Operação inválida devido a relacionamentos existentes';
        error = 'Bad Request';
        break;

      default:
        status = HttpStatus.INTERNAL_SERVER_ERROR;
        message = 'Erro interno do banco de dados';
        error = 'Database Error';
    }

    const errorResponse = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      method: request.method,
      message: [message],
      error,
      prismaCode: exception.code,
    };

    this.logger.error(
      `Prisma Error: ${exception.code} - ${request.method} ${request.url} - ${JSON.stringify(errorResponse)}`
    );

    response.status(status).json(errorResponse);
  }
}
