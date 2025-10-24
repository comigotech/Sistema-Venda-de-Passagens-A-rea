# Diagrama Entidade-Relacionamento - RennerFly

## Visão Geral do Banco de Dados

```
┌─────────────────────┐
│       USERS         │
├─────────────────────┤
│ id (PK)             │
│ email (UNIQUE)      │
│ password            │
│ name                │
│ cpf (UNIQUE)        │
│ phone               │
│ created_at          │
│ updated_at          │
└──────────┬──────────┘
           │
           │ 1:N
           │
           │
┌──────────▼──────────┐
│      TICKETS        │
├─────────────────────┤
│ id (PK)             │
│ flight_id (FK)      │◄────────┐
│ user_id (FK)        │         │
│ passenger_name      │         │
│ passenger_cpf       │         │
│ seat_number         │         │
│ class (ENUM)        │         │ 1:N
│ price               │         │
│ status (ENUM)       │         │
│ purchase_date       │         │
│ created_at          │         │
│ updated_at          │         │
└─────────────────────┘         │
                                │
                                │
                   ┌────────────┴────────────┐
                   │       FLIGHTS           │
                   ├─────────────────────────┤
                   │ id (PK)                 │
                   │ flight_number (UNIQUE)  │
                   │ airline_id (FK)         │◄────────┐
                   │ origin                  │         │
                   │ destination             │         │
                   │ departure_time          │         │
                   │ arrival_time            │         │
                   │ available_seats         │         │ 1:N
                   │ price_economic          │         │
                   │ price_executive         │         │
                   │ status (ENUM)           │         │
                   │ created_at              │         │
                   │ updated_at              │         │
                   └─────────────────────────┘         │
                                                       │
                                                       │
                                          ┌────────────┴────────────┐
                                          │      AIRLINES           │
                                          ├─────────────────────────┤
                                          │ id (PK)                 │
                                          │ name                    │
                                          │ code (UNIQUE)           │
                                          │ created_at              │
                                          │ updated_at              │
                                          └─────────────────────────┘
```

## Relacionamentos

### 1. User → Ticket (1:N)
- Um usuário pode comprar várias passagens
- Uma passagem pertence a um único usuário
- **ON DELETE CASCADE**: Se deletar o usuário, deleta todas as suas passagens

### 2. Airline → Flight (1:N)
- Uma companhia aérea opera vários voos
- Um voo pertence a uma única companhia aérea
- **ON DELETE CASCADE**: Se deletar a companhia, deleta todos os seus voos

### 3. Flight → Ticket (1:N)
- Um voo pode ter várias passagens vendidas
- Uma passagem é de um único voo
- **ON DELETE CASCADE**: Se deletar o voo, deleta todas as passagens vendidas

## Constraints e Índices

### Unique Constraints
- `users.email` - Email único por usuário
- `users.cpf` - CPF único por usuário
- `airlines.code` - Código único por companhia aérea
- `flights.flight_number` - Número de voo único
- `tickets(flight_id, seat_number)` - Não pode vender o mesmo assento duas vezes no mesmo voo

### Foreign Keys
- `flights.airline_id` → `airlines.id` (ON DELETE CASCADE)
- `tickets.flight_id` → `flights.id` (ON DELETE CASCADE)
- `tickets.user_id` → `users.id` (ON DELETE CASCADE)

### Primary Keys
- Todas as tabelas usam UUID como chave primária
- Vantagens: distribuição, segurança, não sequencial

## Enums

### FlightStatus
```
SCHEDULED  → Voo agendado
BOARDING   → Embarque em andamento
DEPARTED   → Voo partiu
ARRIVED    → Voo chegou
CANCELLED  → Voo cancelado
DELAYED    → Voo atrasado
```

### TicketClass
```
ECONOMIC   → Classe econômica
EXECUTIVE  → Classe executiva
```

### TicketStatus
```
CONFIRMED  → Passagem confirmada
CANCELLED  → Passagem cancelada
CHECKED_IN → Check-in realizado
BOARDED    → Passageiro embarcou
COMPLETED  → Viagem concluída
```

## Tipos de Dados

### String
- IDs: `UUID` (gerados automaticamente)
- Textos: `TEXT` (sem limite)
- Emails, CPFs, códigos: `TEXT` com UNIQUE constraint

### Numérico
- Preços: `DOUBLE PRECISION` (Float)
- Assentos disponíveis: `INTEGER`

### Temporal
- Todas as datas/horas: `TIMESTAMP(3)` (precisão de milissegundos)
- `created_at`: valor padrão `CURRENT_TIMESTAMP`
- `updated_at`: atualizado automaticamente pelo Prisma

## Regras de Negócio no Banco

1. **Integridade Referencial**: Todas as FKs têm ON DELETE CASCADE
2. **Unicidade de Assento**: Constraint único em (flight_id, seat_number)
3. **Unicidade de Email/CPF**: Previne duplicatas
4. **Valores Padrão**: 
   - Status de voo inicia como SCHEDULED
   - Status de ticket inicia como CONFIRMED
   - Datas de criação/atualização automáticas

## Estimativa de Tamanho

Considerando um sistema com:
- 10.000 usuários
- 5 companhias aéreas
- 1.000 voos/mês
- 50.000 passagens/mês

**Estimativa por tabela/ano:**
- users: ~1 MB
- airlines: < 1 KB
- flights: ~12 MB (12.000 voos/ano)
- tickets: ~60 MB (600.000 passagens/ano)

**Total estimado/ano: ~73 MB**

PostgreSQL lida facilmente com esse volume.

## Índices Sugeridos para Performance (futuro)

```sql
-- Busca de voos por origem/destino
CREATE INDEX idx_flights_origin_destination ON flights(origin, destination);

-- Busca de voos por data
CREATE INDEX idx_flights_departure_time ON flights(departure_time);

-- Busca de passagens por usuário
CREATE INDEX idx_tickets_user_id ON tickets(user_id);

-- Busca de passagens por voo
CREATE INDEX idx_tickets_flight_id ON tickets(flight_id);
```

Esses índices podem ser adicionados conforme necessário após análise de performance.

