# Database Module - PrismaService

## O que é

O `DatabaseModule` é responsável por configurar e exportar o `PrismaService` globalmente na aplicação.

## Arquivos

### `prisma.service.ts`
Serviço principal que estende o `PrismaClient` e adiciona funcionalidades específicas:

**Funcionalidades:**
- ✅ Conexão automática ao banco
- ✅ Desconexão automática ao parar a aplicação
- ✅ Logs de queries (desenvolvimento)
- ✅ Métodos helper para soft delete
- ✅ Métodos helper para buscar registros ativos
- ✅ Suporte a transações
- ✅ Health check do banco

### `database.module.ts`
Módulo que exporta o `PrismaService` globalmente:

**Características:**
- `@Global()` - Disponível em toda a aplicação sem importar
- `providers: [PrismaService]` - Registra o serviço
- `exports: [PrismaService]` - Torna disponível para outros módulos

## Como usar

### 1. Importar o DatabaseModule no AppModule

```typescript
// app.module.ts
import { DatabaseModule } from './shared/database/database.module';

@Module({
  imports: [DatabaseModule],
  // ...
})
export class AppModule {}
```

### 2. Usar em qualquer lugar da aplicação

```typescript
// users.repository.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';

@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: any) {
    return this.prisma.user.create({ data });
  }
}
```

### 3. Métodos Helper Disponíveis

```typescript
// Soft delete
await this.prisma.softDelete('user', userId);

// Restaurar
await this.prisma.restore('user', userId);

// Buscar apenas ativos
const activeUsers = await this.prisma.findActive('user');

// Buscar ativo por ID
const user = await this.prisma.findActiveById('user', userId);

// Contar ativos
const count = await this.prisma.countActive('user');

// Transação
await this.prisma.transaction(async (prisma) => {
  await prisma.user.create({ data: userData });
  await prisma.ticket.create({ data: ticketData });
});

// Health check
const isHealthy = await this.prisma.isHealthy();
```

## Configuração de Logs

O PrismaService está configurado para logar:
- `query` - Queries SQL executadas
- `info` - Informações gerais
- `warn` - Avisos
- `error` - Erros

Em produção, você pode ajustar:

```typescript
super({
  log: process.env.NODE_ENV === 'development' 
    ? ['query', 'info', 'warn', 'error']
    : ['error'],
});
```

## Lifecycle

### onModuleInit
- Conecta automaticamente ao banco
- Exibe mensagem de sucesso

### onModuleDestroy
- Desconecta automaticamente do banco
- Exibe mensagem de desconexão

## Soft Delete Helpers

Os métodos helper facilitam o uso de soft delete:

```typescript
// Ao invés de:
await this.prisma.user.update({
  where: { id },
  data: { deletedAt: new Date() }
});

// Use:
await this.prisma.softDelete('user', id);
```

## Transações

Para operações que precisam ser atômicas:

```typescript
await this.prisma.transaction(async (prisma) => {
  // Criar usuário
  const user = await prisma.user.create({ data: userData });
  
  // Criar passagem
  const ticket = await prisma.ticket.create({
    data: {
      ...ticketData,
      userId: user.id
    }
  });
  
  // Atualizar assentos disponíveis
  await prisma.flight.update({
    where: { id: flightId },
    data: { availableSeats: { decrement: 1 } }
  });
  
  return { user, ticket };
});
```

## Health Check

Para verificar se o banco está funcionando:

```typescript
// Em um controller de health
@Get('health')
async health() {
  const dbHealthy = await this.prisma.isHealthy();
  
  return {
    status: dbHealthy ? 'ok' : 'error',
    database: dbHealthy ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  };
}
```

## Vantagens

1. **Global**: Disponível em toda a aplicação
2. **Lifecycle**: Conecta/desconecta automaticamente
3. **Helpers**: Métodos úteis para soft delete
4. **Logs**: Debug facilitado em desenvolvimento
5. **Transações**: Suporte nativo a transações
6. **Health Check**: Monitoramento da saúde do banco

## Próximos Passos

Agora que o DatabaseModule está configurado, podemos:
1. Importar no AppModule
2. Usar nos repositories dos módulos
3. Implementar os UseCases com factories
