import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  timestamp: string;
  path: string;
}

@Injectable()
export class TransformInterceptor<T> implements NestInterceptor<T, ApiResponse<T>> {
  private readonly logger = new Logger(TransformInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<ApiResponse<T>> {
    const request = context.switchToHttp().getRequest();
    const { method, url } = request;

    this.logger.log(`${method} ${url} - Request iniciada`);

    return next.handle().pipe(
      map((data) => {
        const response = {
          success: true,
          data,
          timestamp: new Date().toISOString(),
          path: url,
        };

        this.logger.log(`${method} ${url} - Response enviada com sucesso`);
        return response;
      }),
    );
  }
}
