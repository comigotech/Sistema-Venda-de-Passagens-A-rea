import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { PrismaClient } from '@prisma/client';

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
  constructor() {
    super({
      log: ['query', 'info', 'warn', 'error'],
    });
  }

  async onModuleInit() {
    await this.$connect();
    console.log('✅ Database connected successfully');
  }

  async onModuleDestroy() {
    await this.$disconnect();
    console.log('🔌 Database disconnected');
  }

  /**
   * Método helper para soft delete
   * Marca um registro como deletado sem removê-lo fisicamente
   */
  async softDelete(model: string, id: string): Promise<void> {
    await (this as any)[model].update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }

  /**
   * Método helper para restaurar um registro deletado
   */
  async restore(model: string, id: string): Promise<void> {
    await (this as any)[model].update({
      where: { id },
      data: { deletedAt: null },
    });
  }

  /**
   * Método helper para buscar apenas registros ativos
   */
  async findActive(model: string, where: any = {}): Promise<any[]> {
    return (this as any)[model].findMany({
      where: {
        ...where,
        deletedAt: null,
      },
    });
  }

  /**
   * Método helper para buscar um registro ativo por ID
   */
  async findActiveById(model: string, id: string): Promise<any | null> {
    return (this as any)[model].findFirst({
      where: {
        id,
        deletedAt: null,
      },
    });
  }

  /**
   * Método helper para contar registros ativos
   */
  async countActive(model: string, where: any = {}): Promise<number> {
    return (this as any)[model].count({
      where: {
        ...where,
        deletedAt: null,
      },
    });
  }

  /**
   * Método helper para transações
   */
  async transaction<T>(fn: (prisma: PrismaService) => Promise<T>): Promise<T> {
    return this.$transaction(fn);
  }

  /**
   * Método helper para health check
   */
  async isHealthy(): Promise<boolean> {
    try {
      await this.$queryRaw`SELECT 1`;
      return true;
    } catch (error) {
      console.error('❌ Database health check failed:', error);
      return false;
    }
  }
}
