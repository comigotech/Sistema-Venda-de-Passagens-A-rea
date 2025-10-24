# Fase 1.3 - Modelagem do Banco de Dados - COMPLETA

## O que foi feito

### 1. Validação do Schema
O schema criado na Fase 1.2 foi revisado e está completo com:
- ✅ 4 tabelas principais (users, airlines, flights, tickets)
- ✅ 3 enums (FlightStatus, TicketClass, TicketStatus)
- ✅ Relacionamentos bem definidos (1:N com CASCADE)
- ✅ Constraints de unicidade e integridade referencial
- ✅ Índices automáticos em chaves primárias e únicas

### 2. Script de Seed Criado
Arquivo `prisma/seed.ts` que popula o banco com dados de exemplo:

**Dados criados:**
- ✅ 2 usuários de teste
- ✅ 3 companhias aéreas (LATAM, GOL, AZUL)
- ✅ 5 voos de exemplo
- ✅ 2 passagens vendidas

### 3. Scripts NPM Adicionados
Novos comandos úteis no `package.json`:

```bash
npm run prisma:generate  # Gera o Prisma Client
npm run prisma:migrate   # Cria e aplica migrations
npm run prisma:seed      # Popula o banco com dados de teste
npm run prisma:studio    # Abre interface visual
```

### 4. Seed Executado com Sucesso
O banco foi populado com dados de exemplo e está pronto para desenvolvimento!

## Dados de Exemplo Criados

### Usuários
1. **João Silva**
   - Email: `joao@exemplo.com`
   - Senha: `senha123`
   - CPF: `12345678900`

2. **Maria Santos**
   - Email: `maria@exemplo.com`
   - Senha: `senha123`
   - CPF: `98765432100`

### Companhias Aéreas
- LATAM Airlines (código: LATAM)
- GOL Linhas Aéreas (código: GOL)
- Azul Linhas Aéreas (código: AZUL)

### Voos Disponíveis
1. **LA3090** - LATAM
   - São Paulo (GRU) → Rio de Janeiro (GIG)
   - Amanhã, 08:00
   - Econômica: R$ 350,00 | Executiva: R$ 850,00

2. **G31050** - GOL
   - São Paulo (GRU) → Brasília (BSB)
   - Amanhã, 14:30
   - Econômica: R$ 420,00 | Executiva: R$ 920,00

3. **AD4521** - AZUL
   - Rio de Janeiro (GIG) → Salvador (SSA)
   - Depois de amanhã, 10:00
   - Econômica: R$ 480,00 | Executiva: R$ 1.050,00

4. **LA8012** - LATAM
   - São Paulo (GRU) → Fortaleza (FOR)
   - Próxima semana, 07:30
   - Econômica: R$ 550,00 | Executiva: R$ 1.200,00

5. **G32180** - GOL
   - Brasília (BSB) → Manaus (MAO)
   - Próxima semana, 16:00
   - Econômica: R$ 680,00 | Executiva: R$ 1.380,00

### Passagens Vendidas
1. João Silva comprou assento 12A no voo LA3090 (Econômica)
2. Maria Santos comprou assento 8B no voo G31050 (Executiva)

## Verificar os Dados

### Opção 1: pgAdmin (http://localhost:5050)
1. Conecte no servidor "RennerFly Local"
2. Navegue: `rennerfly_db` → `Schemas` → `public` → `Tables`
3. Clique com botão direito em qualquer tabela → "View/Edit Data" → "All Rows"

### Opção 2: Prisma Studio (Recomendado!)
```bash
cd /home/ti/Documentos/RennerFly/renner-fly
npm run prisma:studio
```
Abre em: http://localhost:5555

Interface visual moderna e fácil de usar!

### Opção 3: Queries SQL no pgAdmin
```sql
-- Ver todos os usuários
SELECT * FROM users;

-- Ver todas as companhias aéreas
SELECT * FROM airlines;

-- Ver todos os voos com companhia aérea
SELECT 
  f.flight_number,
  a.name as airline,
  f.origin,
  f.destination,
  f.departure_time,
  f.price_economic,
  f.available_seats
FROM flights f
JOIN airlines a ON f.airline_id = a.id
ORDER BY f.departure_time;

-- Ver todas as passagens com detalhes
SELECT 
  t.passenger_name,
  t.seat_number,
  t.class,
  t.price,
  f.flight_number,
  f.origin,
  f.destination
FROM tickets t
JOIN flights f ON t.flight_id = f.id;
```

## Comandos Úteis

### Popular o banco novamente (recria todos os dados)
```bash
npm run prisma:seed
```

### Resetar o banco completamente
```bash
npx prisma migrate reset
```
Isso vai:
1. Dropar o banco
2. Recriar o banco
3. Aplicar todas as migrations
4. Executar o seed automaticamente

### Ver status das migrations
```bash
npx prisma migrate status
```

## Estrutura Final de Arquivos

```
renner-fly/
├── prisma/
│   ├── migrations/
│   │   └── 20251023135000_init/
│   │       └── migration.sql
│   ├── schema.prisma          (Schema do banco)
│   └── seed.ts                (Dados de exemplo)
├── prisma.config.ts           (Configuração Prisma)
├── docs/
│   ├── FASE-1.1-COMPLETA.md
│   ├── FASE-1.2-COMPLETA.md
│   ├── FASE-1.3-COMPLETA.md
│   ├── DIAGRAMA-ER.md         (Diagrama do banco)
│   └── COMO-CONECTAR-PGADMIN.md
├── docker-compose.yml         (PostgreSQL + pgAdmin)
├── .env                       (Variáveis de ambiente)
└── package.json               (Com novos scripts)
```

## Modelagem - Pontos Importantes

### Normalização
O banco está na **3ª Forma Normal (3FN)**:
- Sem redundância de dados
- Dependências funcionais bem definidas
- Relacionamentos claros

### Escalabilidade
- UUIDs permitem distribuição futura
- Índices automáticos em chaves
- Enums garantem consistência de dados

### Integridade
- Foreign Keys com CASCADE
- Unique constraints em campos críticos
- Validações no nível do banco

### Performance
- Tipos de dados adequados
- Relacionamentos otimizados
- Preparado para índices adicionais quando necessário

## Princípios Aplicados

### Clean Architecture
A modelagem reflete o domínio do negócio:
- **Users**: Camada de Identity/Authentication
- **Airlines**: Entidade de domínio
- **Flights**: Core do negócio
- **Tickets**: Transações/Vendas

### SOLID - Database Design
- **SRP**: Cada tabela tem uma responsabilidade única
- **OCP**: Schema extensível via migrations
- **LSP**: Enums substituíveis dentro do domínio
- **ISP**: Tabelas focadas, sem campos desnecessários
- **DIP**: Prisma abstrai o banco, permitindo trocar SGBD

## Status
- ✅ Fase 1.3 concluída com sucesso!
- ✅ Schema validado e documentado
- ✅ Seed criado e executado
- ✅ Banco populado com dados de exemplo
- ✅ Scripts NPM configurados
- ✅ Diagrama ER documentado

## Próximos Passos
**Fase 2.1**: Criar estrutura de pastas seguindo Clean Architecture
- Organizar src/ em camadas
- Criar módulos base (common, shared, modules)

