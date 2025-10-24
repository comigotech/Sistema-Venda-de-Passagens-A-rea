/**
 * EXEMPLO DE USO DO PRISMA SERVICE
 * 
 * Este arquivo demonstra como usar o PrismaService em diferentes cenários.
 * Este arquivo é apenas para documentação e pode ser deletado.
 */

import { Injectable } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Injectable()
export class ExampleUsageService {
  constructor(private readonly prisma: PrismaService) {}

  // Exemplo 1: Buscar todos os usuários ativos
  async findAllActiveUsers() {
    return this.prisma.findActive('user');
  }

  // Exemplo 2: Buscar usuário ativo por ID
  async findUserById(id: string) {
    return this.prisma.findActiveById('user', id);
  }

  // Exemplo 3: Soft delete de um usuário
  async deleteUser(id: string) {
    await this.prisma.softDelete('user', id);
  }

  // Exemplo 4: Restaurar usuário deletado
  async restoreUser(id: string) {
    await this.prisma.restore('user', id);
  }

  // Exemplo 5: Contar usuários ativos
  async countActiveUsers() {
    return this.prisma.countActive('user');
  }

  // Exemplo 6: Buscar com filtros
  async findUsersByEmail(email: string) {
    return this.prisma.findActive('user', { email });
  }

  // Exemplo 7: Transação complexa (criar usuário + passagem)
  async createUserWithTicket(userData: any, ticketData: any) {
    return this.prisma.transaction(async (prisma) => {
      // Criar usuário
      const user = await prisma.user.create({
        data: userData
      });

      // Criar passagem
      const ticket = await prisma.ticket.create({
        data: {
          ...ticketData,
          userId: user.id
        }
      });

      // Atualizar assentos disponíveis
      await prisma.flight.update({
        where: { id: ticketData.flightId },
        data: { availableSeats: { decrement: 1 } }
      });

      return { user, ticket };
    });
  }

  // Exemplo 8: Health check
  async checkDatabaseHealth() {
    const isHealthy = await this.prisma.isHealthy();
    return {
      database: isHealthy ? 'connected' : 'disconnected',
      timestamp: new Date().toISOString()
    };
  }

  // Exemplo 9: Query complexa com relacionamentos
  async findUserWithTickets(userId: string) {
    return this.prisma.user.findFirst({
      where: {
        id: userId,
        deletedAt: null
      },
      include: {
        tickets: {
          include: {
            flight: {
              include: {
                airline: true
              }
            }
          }
        }
      }
    });
  }

  // Exemplo 10: Paginação
  async findUsersPaginated(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;
    
    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where: { deletedAt: null },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' }
      }),
      this.prisma.user.count({
        where: { deletedAt: null }
      })
    ]);

    return {
      data: users,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    };
  }
}
