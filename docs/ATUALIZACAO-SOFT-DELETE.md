# Atualização: Soft Delete Implementado

## O que mudou?

Foi adicionado o campo `deleted_at` em todas as tabelas do banco de dados para implementar **soft delete** (exclusão lógica).

## Tabelas Atualizadas

✅ **users** - Campo `deleted_at` adicionado  
✅ **airlines** - Campo `deleted_at` adicionado  
✅ **flights** - Campo `deleted_at` adicionado  
✅ **tickets** - Campo `deleted_at` adicionado  

## Migration Aplicada

**Migration:** `20251023140301_add_soft_delete`

```sql
ALTER TABLE "users" ADD COLUMN "deleted_at" TIMESTAMP(3);
ALTER TABLE "airlines" ADD COLUMN "deleted_at" TIMESTAMP(3);
ALTER TABLE "flights" ADD COLUMN "deleted_at" TIMESTAMP(3);
ALTER TABLE "tickets" ADD COLUMN "deleted_at" TIMESTAMP(3);
```

## Como o campo funciona?

- **`deleted_at = NULL`**: Registro está ativo
- **`deleted_at = data/hora`**: Registro foi deletado naquele momento

## Exemplo de Uso

### Antes (Hard Delete - NÃO use mais):
```typescript
// Deleta fisicamente do banco
await prisma.user.delete({ where: { id: userId }});
```

### Agora (Soft Delete - USE sempre):
```typescript
// Marca como deletado
await prisma.user.update({
  where: { id: userId },
  data: { deletedAt: new Date() }
});
```

### Buscar apenas registros ativos:
```typescript
// Sempre filtre por deletedAt: null
const activeUsers = await prisma.user.findMany({
  where: {
    deletedAt: null
  }
});
```

### Restaurar um registro:
```typescript
// Undelete
await prisma.user.update({
  where: { id: userId },
  data: { deletedAt: null }
});
```

## Por que Soft Delete?

1. **Auditoria**: Mantém histórico completo
2. **Recuperação**: Pode restaurar dados deletados por engano
3. **LGPD/GDPR**: Conformidade legal
4. **Integridade**: Evita problemas com relacionamentos
5. **Análise**: Permite análise de dados históricos

## Dados Existentes

Todos os dados já existentes no banco têm `deleted_at = NULL`, ou seja, estão todos **ativos**.

## Próximos Passos

Na implementação dos Repositories, vamos criar métodos helper:
- `softDelete(id)` - Marcar como deletado
- `restore(id)` - Restaurar registro
- `findAllActive()` - Buscar apenas ativos
- `hardDelete(id)` - Deletar fisicamente (usar com cuidado!)

## Documentação Completa

Veja o guia completo: `docs/SOFT-DELETE-GUIDE.md`

## Verificar no Banco

### No pgAdmin:
```sql
-- Ver estrutura da tabela
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'users';

-- Ver dados com status
SELECT 
  name, 
  email, 
  CASE 
    WHEN deleted_at IS NULL THEN 'Ativo'
    ELSE 'Deletado'
  END as status
FROM users;
```

### No Prisma Studio:
```bash
npm run prisma:studio
```
Você verá a nova coluna `deletedAt` em todas as tabelas!

---

**Status**: ✅ Implementado e pronto para uso
**Migration**: ✅ Aplicada com sucesso
**Documentação**: ✅ Completa

