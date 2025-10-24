# Fase 2.2 - Configurar módulo Database - COMPLETA

## O que foi feito

### 1. PrismaService Criado
**Arquivo:** `src/shared/database/prisma.service.ts`

**Funcionalidades implementadas:**
- ✅ Estende `PrismaClient` com funcionalidades customizadas
- ✅ Lifecycle automático (conecta/desconecta)
- ✅ Logs de queries para desenvolvimento
- ✅ Métodos helper para soft delete
- ✅ Métodos helper para buscar registros ativos
- ✅ Suporte a transações
- ✅ Health check do banco

### 2. DatabaseModule Criado
**Arquivo:** `src/shared/database/database.module.ts`

**Características:**
- ✅ `@Global()` - Disponível em toda a aplicação
- ✅ Exporta `PrismaService` para outros módulos
- ✅ Configuração centralizada

### 3. AppModule Atualizado
**Arquivo:** `src/app.module.ts`

**Mudanças:**
- ✅ Importa `DatabaseModule`
- ✅ PrismaService disponível globalmente

### 4. Documentação Criada
- ✅ `src/shared/database/README.md` - Documentação completa
- ✅ `src/shared/database/example-usage.ts` - Exemplos de uso

## Funcionalidades do PrismaService

### Lifecycle Automático
```typescript
// onModuleInit - Conecta automaticamente
async onModuleInit() {
  await this.$connect();
  console.log('✅ Database connected successfully');
}

// onModuleDestroy - Desconecta automaticamente
async onModuleDestroy() {
  await this.$disconnect();
  console.log('🔌 Database disconnected');
}
```

### Métodos Helper para Soft Delete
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
```

### Transações
```typescript
await this.prisma.transaction(async (prisma) => {
  const user = await prisma.user.create({ data: userData });
  const ticket = await prisma.ticket.create({ data: ticketData });
  return { user, ticket };
});
```

### Health Check
```typescript
const isHealthy = await this.prisma.isHealthy();
```

## Verificação de Funcionamento

### ✅ Build Executado com Sucesso
```bash
npm run build
# ✓ Compilou sem erros
```

### ✅ Aplicação Inicia e Conecta ao Banco
```bash
npm run start
# [Nest] Starting Nest application...
# [Nest] DatabaseModule dependencies initialized
# prisma:info Starting a postgresql pool with 9 connections.
# ✅ Database connected successfully
# [Nest] Nest application successfully started
```

## Estrutura Criada

```
src/shared/database/
├── prisma.service.ts          # Serviço principal com helpers
├── database.module.ts         # Módulo global
├── README.md                  # Documentação completa
└── example-usage.ts          # Exemplos de uso
```

## Como Usar em Outros Módulos

### 1. Em um Repository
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

  async findById(id: string) {
    return this.prisma.findActiveById('user', id);
  }

  async softDelete(id: string) {
    await this.prisma.softDelete('user', id);
  }
}
```

### 2. Em um UseCase
```typescript
// create-user.usecase.ts
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';

@Injectable()
export class CreateUserUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(data: any) {
    // Regras de negócio aqui
    return this.prisma.user.create({ data });
  }
}
```

### 3. Em um Controller
```typescript
// users.controller.ts
import { Controller, Post, Body } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';

@Controller('users')
export class UsersController {
  constructor(private readonly prisma: PrismaService) {}

  @Post()
  async create(@Body() data: any) {
    return this.prisma.user.create({ data });
  }
}
```

## Configuração de Logs

O PrismaService está configurado para logar em desenvolvimento:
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

## Vantagens Alcançadas

### 1. Global Availability
- PrismaService disponível em toda a aplicação
- Não precisa importar em cada módulo
- Configuração centralizada

### 2. Soft Delete Helpers
- Métodos simplificados para soft delete
- Consistência em toda a aplicação
- Menos código repetitivo

### 3. Lifecycle Management
- Conexão automática ao iniciar
- Desconexão automática ao parar
- Logs informativos

### 4. Developer Experience
- Logs de queries para debug
- Métodos helper úteis
- Documentação completa

### 5. Production Ready
- Health check para monitoramento
- Transações para operações complexas
- Configuração flexível de logs

## Exemplo de Uso Completo

### Repository com Soft Delete
```typescript
@Injectable()
export class UsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: CreateUserDto): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async findById(id: string): Promise<User | null> {
    return this.prisma.findActiveById('user', id);
  }

  async findAll(): Promise<User[]> {
    return this.prisma.findActive('user');
  }

  async update(id: string, data: UpdateUserDto): Promise<User> {
    return this.prisma.user.update({
      where: { id },
      data
    });
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.softDelete('user', id);
  }

  async restore(id: string): Promise<void> {
    await this.prisma.restore('user', id);
  }
}
```

### UseCase com Transação
```typescript
@Injectable()
export class CreateUserWithTicketUseCase {
  constructor(private readonly prisma: PrismaService) {}

  async execute(userData: any, ticketData: any) {
    return this.prisma.transaction(async (prisma) => {
      // Criar usuário
      const user = await prisma.user.create({ data: userData });
      
      // Criar passagem
      const ticket = await prisma.ticket.create({
        data: { ...ticketData, userId: user.id }
      });
      
      // Atualizar assentos
      await prisma.flight.update({
        where: { id: ticketData.flightId },
        data: { availableSeats: { decrement: 1 } }
      });
      
      return { user, ticket };
    });
  }
}
```

## Status
- ✅ Fase 2.2 concluída com sucesso!
- ✅ PrismaService configurado e funcionando
- ✅ DatabaseModule global
- ✅ Conexão com banco verificada
- ✅ Documentação completa
- ✅ Exemplos de uso criados

## Próximos Passos

**Fase 2.3**: Configuração Global
- ValidationPipe global em `main.ts`
- Exception filters
- Interceptors
- Swagger documentation

**Depois**: Implementar módulos
- Users module com factories
- Airlines module com factories
- Flights module com factories
- Tickets module com factories
- Auth module com factories

## Observações Importantes

### Por que PrismaService estende PrismaClient?

1. **Herança**: Herda todos os métodos do PrismaClient
2. **Customização**: Adiciona métodos específicos da aplicação
3. **Lifecycle**: Implementa hooks do NestJS (OnModuleInit, OnModuleDestroy)
4. **Helpers**: Adiciona métodos úteis para soft delete

### Por que @Global()?

1. **Disponibilidade**: PrismaService usado em muitos lugares
2. **Simplicidade**: Não precisa importar em cada módulo
3. **Performance**: Uma única instância na aplicação
4. **Configuração**: Configuração centralizada

### Por que métodos helper?

1. **Consistência**: Soft delete padronizado
2. **Simplicidade**: Menos código repetitivo
3. **Manutenibilidade**: Mudanças centralizadas
4. **Testabilidade**: Fácil mockar métodos

---

**DatabaseModule está pronto e funcionando!** 🎉

Agora podemos implementar os repositories dos módulos usando o PrismaService com todas as funcionalidades de soft delete e helpers!
