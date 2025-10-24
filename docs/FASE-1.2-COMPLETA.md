# Fase 1.2 - Setup do Prisma - COMPLETA

## O que foi feito

### 1. Dependências Instaladas

#### Dependências de Produção:
- `prisma` - ORM para trabalhar com banco de dados
- `@prisma/client` - Cliente do Prisma para queries
- `bcrypt` - Para hash de senhas
- `@nestjs/jwt` - JWT authentication para NestJS
- `@nestjs/passport` - Passport integration para NestJS
- `passport` - Estratégia de autenticação
- `passport-jwt` - JWT strategy para Passport
- `class-validator` - Validação de DTOs
- `class-transformer` - Transformação de dados
- `dotenv` - Carregar variáveis de ambiente

#### Dependências de Desenvolvimento:
- `@types/bcrypt` - Types do TypeScript para bcrypt
- `@types/passport-jwt` - Types do TypeScript para passport-jwt

### 2. Prisma Inicializado

Foram criados:
- `prisma/schema.prisma` - Schema do banco de dados
- `prisma.config.ts` - Configuração do Prisma
- `prisma/migrations/` - Pasta para migrations

### 3. Schema do Banco de Dados Criado

O schema inclui 4 tabelas principais e 3 enums:

#### Tabelas:

**users** - Usuários do sistema
- id (UUID)
- email (único)
- password (hash)
- name
- cpf (único)
- phone
- created_at
- updated_at

**airlines** - Companhias Aéreas
- id (UUID)
- name
- code (único) - Ex: "LATAM", "GOL", "AZUL"
- created_at
- updated_at

**flights** - Voos
- id (UUID)
- flight_number (único) - Ex: "LA3090"
- airline_id (FK → airlines)
- origin (cidade origem)
- destination (cidade destino)
- departure_time
- arrival_time
- available_seats
- price_economic
- price_executive
- status (enum FlightStatus)
- created_at
- updated_at

**tickets** - Passagens Vendidas
- id (UUID)
- flight_id (FK → flights)
- user_id (FK → users)
- passenger_name
- passenger_cpf
- seat_number
- class (enum TicketClass)
- price
- status (enum TicketStatus)
- purchase_date
- created_at
- updated_at
- UNIQUE (flight_id, seat_number) - Não pode vender o mesmo assento duas vezes

#### Enums:

**FlightStatus**
- SCHEDULED (Agendado)
- BOARDING (Embarcando)
- DEPARTED (Partiu)
- ARRIVED (Chegou)
- CANCELLED (Cancelado)
- DELAYED (Atrasado)

**TicketClass**
- ECONOMIC (Econômica)
- EXECUTIVE (Executiva)

**TicketStatus**
- CONFIRMED (Confirmada)
- CANCELLED (Cancelada)
- CHECKED_IN (Check-in realizado)
- BOARDED (Embarcado)
- COMPLETED (Viagem concluída)

#### Relacionamentos:

```
User 1 ──── N Ticket
Airline 1 ──── N Flight
Flight 1 ──── N Ticket
```

- Um usuário pode comprar várias passagens
- Uma companhia aérea tem vários voos
- Um voo pode ter várias passagens vendidas
- CASCADE: ao deletar airline, deleta os flights; ao deletar flight, deleta os tickets

### 4. Migration Aplicada

A migration `20251023135000_init` foi criada e aplicada com sucesso no banco de dados PostgreSQL.

Todas as tabelas, índices e foreign keys foram criadas.

### 5. Prisma Client Gerado

O Prisma Client foi gerado em `node_modules/@prisma/client` e está pronto para uso.

## Verificar no pgAdmin

Agora você pode abrir o pgAdmin (http://localhost:5050) e verificar:

1. Conecte no servidor "RennerFly Local"
2. Expanda: `Databases` → `rennerfly_db` → `Schemas` → `public` → `Tables`
3. Você verá as 4 tabelas:
   - users
   - airlines
   - flights
   - tickets

## Comandos Úteis do Prisma

### Ver o banco de dados visualmente (Prisma Studio)
```bash
npx prisma studio
```
Abre em: http://localhost:5555

### Criar uma nova migration após alterar o schema
```bash
npx prisma migrate dev --name nome_da_migration
```

### Aplicar migrations em produção
```bash
npx prisma migrate deploy
```

### Resetar o banco de dados (CUIDADO - apaga tudo!)
```bash
npx prisma migrate reset
```

### Gerar o Prisma Client após alterar o schema
```bash
npx prisma generate
```

### Formatar o schema.prisma
```bash
npx prisma format
```

### Visualizar o SQL que será executado
```bash
npx prisma migrate dev --create-only --name nome_migration
```

## Exemplo de Uso do Prisma Client

```typescript
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Criar um usuário
const user = await prisma.user.create({
  data: {
    email: 'teste@exemplo.com',
    password: 'hash_da_senha',
    name: 'João Silva',
    cpf: '12345678900',
    phone: '11999999999',
  },
});

// Buscar todos os voos
const flights = await prisma.flight.findMany({
  include: {
    airline: true, // Incluir dados da companhia aérea
  },
});

// Criar uma passagem
const ticket = await prisma.ticket.create({
  data: {
    flightId: 'id_do_voo',
    userId: 'id_do_usuario',
    passengerName: 'João Silva',
    passengerCpf: '12345678900',
    seatNumber: '12A',
    class: 'ECONOMIC',
    price: 350.00,
  },
});
```

## Estrutura de Arquivos Criada

```
renner-fly/
├── node_modules/
│   └── @prisma/client/  (Prisma Client gerado)
├── prisma/
│   ├── migrations/
│   │   └── 20251023135000_init/
│   │       └── migration.sql
│   └── schema.prisma
├── prisma.config.ts
├── package.json (atualizado com novas dependências)
└── .env (já existia com DATABASE_URL)
```

## Princípios Aplicados

### Clean Architecture
- O Prisma atua como camada de infraestrutura
- Vamos criar repositories que abstraem o Prisma
- As entidades de domínio serão separadas das entidades do Prisma

### SOLID
- **Dependency Inversion Principle (DIP)**: Vamos criar interfaces (contracts) para repositories, e o Prisma será apenas uma implementação
- **Single Responsibility Principle (SRP)**: Cada tabela tem uma responsabilidade clara

## Status
- ✅ Fase 1.2 concluída com sucesso!
- ✅ Prisma configurado e funcionando
- ✅ Schema do banco de dados criado
- ✅ Migration aplicada
- ✅ Tabelas criadas no PostgreSQL
- ✅ Prisma Client gerado e pronto para uso

## Próximos Passos
Fase 2: Estrutura Base do Projeto
- Criar estrutura de pastas seguindo Clean Architecture
- Configurar módulo Database com PrismaService
- Configurar validação global

