# Guia de Soft Delete - RennerFly

## O que é Soft Delete?

**Soft Delete** (exclusão lógica) é uma prática onde ao invés de deletar fisicamente um registro do banco de dados, apenas marcamos ele como deletado usando um campo `deleted_at`.

### Vantagens:

1. ✅ **Auditoria**: Mantém histórico completo de todas as operações
2. ✅ **Recuperação**: Permite restaurar dados deletados acidentalmente
3. ✅ **Conformidade Legal**: LGPD/GDPR exigem rastreabilidade
4. ✅ **Integridade Referencial**: Evita problemas com FKs
5. ✅ **Análise de Dados**: Permite análise histórica

### Desvantagens:

1. ⚠️ **Espaço em Disco**: Dados nunca são removidos
2. ⚠️ **Performance**: Queries precisam filtrar `deleted_at IS NULL`
3. ⚠️ **Complexidade**: Lógica adicional em todas as queries

## Schema Atualizado

Todas as tabelas agora têm o campo `deleted_at`:

```prisma
model User {
  id        String    @id @default(uuid())
  // ... outros campos
  createdAt DateTime  @default(now()) @map("created_at")
  updatedAt DateTime  @updatedAt @map("updated_at")
  deletedAt DateTime? @map("deleted_at") // Soft delete
}
```

O campo é **opcional** (`DateTime?`):
- `NULL` = registro ativo
- `Data/Hora` = registro deletado naquele momento

## Como Usar no Prisma

### ❌ NÃO faça assim (hard delete):
```typescript
// Isso deleta fisicamente do banco
await prisma.user.delete({
  where: { id: userId }
});
```

### ✅ FAÇA assim (soft delete):
```typescript
// Soft delete - marca como deletado
await prisma.user.update({
  where: { id: userId },
  data: { deletedAt: new Date() }
});
```

## Exemplos Práticos

### 1. Soft Delete em um Usuário
```typescript
// Deletar (marcar como deletado)
const deletedUser = await prisma.user.update({
  where: { id: userId },
  data: { deletedAt: new Date() }
});

console.log(`Usuário deletado em: ${deletedUser.deletedAt}`);
```

### 2. Buscar Apenas Registros Ativos
```typescript
// Buscar todos os usuários ATIVOS
const activeUsers = await prisma.user.findMany({
  where: {
    deletedAt: null // Apenas não deletados
  }
});
```

### 3. Buscar Apenas Registros Deletados
```typescript
// Buscar todos os usuários DELETADOS
const deletedUsers = await prisma.user.findMany({
  where: {
    deletedAt: { not: null } // Apenas deletados
  }
});
```

### 4. Restaurar um Registro Deletado
```typescript
// Restaurar usuário (undelete)
const restoredUser = await prisma.user.update({
  where: { id: userId },
  data: { deletedAt: null }
});
```

### 5. Buscar Incluindo Deletados
```typescript
// Buscar TODOS (ativos + deletados)
const allUsers = await prisma.user.findMany({
  // Sem filtro de deletedAt
});
```

### 6. Soft Delete em Cascata
```typescript
// Deletar um voo e todas as suas passagens
const flight = await prisma.flight.update({
  where: { id: flightId },
  data: { 
    deletedAt: new Date(),
    // Também deletar todas as passagens deste voo
    tickets: {
      updateMany: {
        where: { deletedAt: null },
        data: { deletedAt: new Date() }
      }
    }
  }
});
```

## Queries Complexas

### Buscar Voos Ativos com Companhia Aérea Ativa
```typescript
const activeFlights = await prisma.flight.findMany({
  where: {
    deletedAt: null,
    airline: {
      deletedAt: null
    }
  },
  include: {
    airline: true
  }
});
```

### Contar Passagens Ativas de um Voo
```typescript
const activeTicketsCount = await prisma.ticket.count({
  where: {
    flightId: flightId,
    deletedAt: null
  }
});
```

### Buscar com Múltiplos Filtros
```typescript
const results = await prisma.ticket.findMany({
  where: {
    deletedAt: null, // Apenas ativos
    status: 'CONFIRMED',
    flight: {
      deletedAt: null, // Voo ativo
      departureTime: {
        gte: new Date() // Voos futuros
      }
    },
    user: {
      deletedAt: null // Usuário ativo
    }
  },
  include: {
    flight: true,
    user: true
  }
});
```

## Helpers Recomendados

Vamos criar helpers na camada de Repository para facilitar:

### Exemplo de Repository com Soft Delete

```typescript
// src/shared/database/repositories/base.repository.ts
export abstract class BaseRepository<T> {
  constructor(protected prisma: PrismaService) {}

  // Soft delete
  async softDelete(id: string): Promise<T> {
    return this.model.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }

  // Restore (undelete)
  async restore(id: string): Promise<T> {
    return this.model.update({
      where: { id },
      data: { deletedAt: null }
    });
  }

  // Find only active
  async findAllActive(): Promise<T[]> {
    return this.model.findMany({
      where: { deletedAt: null }
    });
  }

  // Find by ID (only if active)
  async findByIdActive(id: string): Promise<T | null> {
    return this.model.findFirst({
      where: { 
        id,
        deletedAt: null 
      }
    });
  }

  // Hard delete (use com cuidado!)
  async hardDelete(id: string): Promise<T> {
    return this.model.delete({
      where: { id }
    });
  }
}
```

## Boas Práticas

### ✅ SEMPRE:
1. Filtrar `deletedAt: null` em queries de listagem
2. Verificar se relacionamentos estão ativos
3. Documentar motivo da exclusão (considerar campo `deletedReason`)
4. Ter permissão especial para restaurar registros
5. Ter permissão de admin para hard delete

### ❌ NUNCA:
1. Fazer hard delete sem necessidade
2. Esquecer de filtrar por `deletedAt` em queries
3. Permitir usuários comuns verem registros deletados
4. Deletar dados que precisam estar disponíveis para auditoria

## Quando Usar Hard Delete?

Use hard delete apenas em:
1. Dados temporários (tokens, sessões)
2. Duplicatas/dados de teste
3. Requisição LGPD de esquecimento (direito ao esquecimento)
4. Limpeza de dados muito antigos (com backup)

## Conformidade com LGPD

O soft delete ajuda com:
- **Direito ao Acesso**: Ver histórico de alterações
- **Direito à Retificação**: Restaurar dados incorretamente deletados
- **Direito ao Esquecimento**: Implementar hard delete após período legal

Implemente uma rotina de limpeza:
```typescript
// Deletar definitivamente após 5 anos (exemplo)
async function cleanupOldData() {
  const fiveYearsAgo = new Date();
  fiveYearsAgo.setFullYear(fiveYearsAgo.getFullYear() - 5);

  await prisma.user.deleteMany({
    where: {
      deletedAt: {
        lt: fiveYearsAgo
      }
    }
  });
}
```

## Middleware do Prisma (Automático)

Podemos criar um middleware para filtrar automaticamente registros deletados:

```typescript
// prisma.service.ts
prisma.$use(async (params, next) => {
  // Apenas em operações de leitura
  if (params.action === 'findMany' || params.action === 'findFirst') {
    // Adicionar filtro automático
    if (!params.args) params.args = {};
    if (!params.args.where) params.args.where = {};
    
    // Adicionar deletedAt: null se não especificado
    if (params.args.where.deletedAt === undefined) {
      params.args.where.deletedAt = null;
    }
  }
  
  return next(params);
});
```

Com isso, não precisa filtrar manualmente!

## Migração de Dados Existentes

Os dados já existentes terão `deleted_at = NULL` automaticamente, então estão todos ativos.

## Visualizar no pgAdmin

```sql
-- Ver todos os registros (ativos e deletados)
SELECT 
  name,
  email,
  created_at,
  deleted_at,
  CASE 
    WHEN deleted_at IS NULL THEN 'Ativo'
    ELSE 'Deletado'
  END as status
FROM users;

-- Ver apenas deletados
SELECT * FROM users WHERE deleted_at IS NOT NULL;

-- Ver apenas ativos
SELECT * FROM users WHERE deleted_at IS NULL;
```

## Resumo

| Operação | Query |
|----------|-------|
| Soft Delete | `update({ data: { deletedAt: new Date() }})` |
| Restore | `update({ data: { deletedAt: null }})` |
| Buscar Ativos | `findMany({ where: { deletedAt: null }})` |
| Buscar Deletados | `findMany({ where: { deletedAt: { not: null }}})` |
| Hard Delete | `delete()` - usar apenas quando necessário |

O soft delete está implementado e pronto para uso! Na próxima fase, vamos criar os repositories com esses métodos já incluídos.

