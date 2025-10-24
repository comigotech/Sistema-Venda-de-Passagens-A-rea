# Sistema de Vendas de Passagens Aéreas - RennerFly

## Visão Geral

Implementar um sistema completo de vendas de passagens aéreas com CRUD, autenticação, validações e relacionamentos, seguindo Clean Architecture e princípios SOLID.

## Estrutura do Projeto

A arquitetura será organizada em camadas:

- **Presentation Layer**: Controllers e DTOs
- **Application Layer**: UseCases (regras de negócio)
- **Domain Layer**: Entities e Contracts (interfaces)
- **Infrastructure Layer**: Repositories e Prisma

## Fase 1: Configuração da Infraestrutura ✅ COMPLETA

### 1.1 Setup do PostgreSQL com Docker ✅ COMPLETA

- ✅ Criar `docker-compose.yml` na raiz do projeto com PostgreSQL e pgAdmin4
- ✅ Configurar variáveis de ambiente no `.env`
- ✅ pgAdmin4 estará acessível em `http://localhost:5050` para visualizar e gerenciar o banco de dados

### 1.2 Setup do Prisma ✅ COMPLETA

- ✅ Instalar dependências: `prisma`, `@prisma/client`, `bcrypt`, `@nestjs/jwt`, `@nestjs/passport`, `passport-jwt`, `class-validator`, `class-transformer`
- ✅ Inicializar Prisma: `npx prisma init`
- ✅ Configurar `schema.prisma` com as entidades

### 1.3 Modelagem do Banco de Dados ✅ COMPLETA

Criar as seguintes tabelas no schema.prisma:

**Users** (para autenticação):
- ✅ id, email, password, name, cpf, phone, createdAt, updatedAt, **deletedAt** (soft delete)

**Airlines** (companhias aéreas):
- ✅ id, name, code, createdAt, updatedAt, **deletedAt** (soft delete)

**Flights** (voos):
- ✅ id, flightNumber, airlineId, origin, destination, departureTime, arrivalTime, availableSeats, priceEconomic, priceExecutive, status, createdAt, updatedAt, **deletedAt** (soft delete)

**Tickets** (passagens vendidas):
- ✅ id, flightId, userId, passengerName, passengerCpf, seatNumber, class, price, status, purchaseDate, createdAt, updatedAt, **deletedAt** (soft delete)

**Enums criados:**
- ✅ FlightStatus (SCHEDULED, BOARDING, DEPARTED, ARRIVED, CANCELLED, DELAYED)
- ✅ TicketClass (ECONOMIC, EXECUTIVE)
- ✅ TicketStatus (CONFIRMED, CANCELLED, CHECKED_IN, BOARDED, COMPLETED)

**Seed executado:**
- ✅ 2 usuários de teste
- ✅ 3 companhias aéreas (LATAM, GOL, AZUL)
- ✅ 5 voos de exemplo
- ✅ 2 passagens vendidas

## Fase 2: Estrutura Base do Projeto

### 2.1 Criar estrutura de pastas seguindo Clean Architecture ✅ COMPLETA

```
src/
├── common/                    ✅ COMPLETA
│   ├── contracts/
│   ├── decorators/
│   ├── filters/
│   ├── guards/
│   ├── interceptors/
│   └── pipes/
├── modules/                   ✅ COMPLETA
│   ├── auth/
│   ├── users/
│   ├── airlines/
│   ├── flights/
│   └── tickets/
└── shared/                    ✅ COMPLETA
    ├── database/              ✅ COMPLETA
    └── config/
```

### 2.2 Configurar módulo Database ✅ COMPLETA

- ✅ Criar `PrismaService` em `src/shared/database/prisma.service.ts`
- ✅ Criar `DatabaseModule` para exportar o PrismaService
- ✅ Métodos helper para soft delete implementados
- ✅ Lifecycle automático (conecta/desconecta)
- ✅ Health check implementado
- ✅ Suporte a transações
- ✅ Logs configuráveis

### 2.3 Configurar validação global ⏳ PRÓXIMA FASE

- ⏳ Adicionar `ValidationPipe` no `main.ts`
- ⏳ Configurar tratamento de exceções global
- ⏳ Configurar Swagger para documentação

## Fase 3: Módulo de Autenticação

### 3.1 Criar módulo Users ⏳ PENDENTE

Estrutura seguindo Clean Architecture:

- ⏳ `users.controller.ts` - recebe requisições HTTP
- ⏳ `create-user.dto.ts` / `update-user.dto.ts` - validação de entrada
- ⏳ `user.entity.ts` - entidade de domínio
- ⏳ `users-repository.contract.ts` - interface do repositório
- ⏳ `users.repository.ts` - implementação com Prisma
- ⏳ `create-user-usecase.contract.ts` - interface do caso de uso
- ⏳ `create-user.usecase.ts` - lógica de negócio
- ⏳ `users-controller.factory.ts` - instancia controller com dependências
- ⏳ `users-usecase.factory.ts` - instancia usecase com dependências

### 3.2 Criar módulo Auth ⏳ PENDENTE

- ⏳ JWT strategy e guards
- ⏳ Login e validação de token
- ⏳ Seguir mesma estrutura de camadas

## Fase 4: Módulo Airlines (Companhias Aéreas) ⏳ PENDENTE

Implementar CRUD completo com:

- ⏳ Controllers com factories
- ⏳ UseCases: CreateAirline, FindAllAirlines, FindAirlineById, UpdateAirline, DeleteAirline
- ⏳ Repository com Prisma
- ⏳ DTOs com validações (class-validator)
- ⏳ Proteção com AuthGuard nas rotas

## Fase 5: Módulo Flights (Voos) ⏳ PENDENTE

Implementar CRUD com regras de negócio:

- ⏳ UseCases: CreateFlight, FindAllFlights, FindFlightById, UpdateFlight, DeleteFlight, SearchFlights
- ⏳ Validações: não permitir voos com datas passadas, validar assentos disponíveis
- ⏳ Filtros: por origem, destino, data, companhia aérea
- ⏳ Repository com queries otimizadas

## Fase 6: Módulo Tickets (Passagens) ⏳ PENDENTE

### 6.1 Implementar UseCases de Tickets

- ⏳ **CreateTicketUseCase**: validar voo existe, assentos disponíveis, criar ticket, decrementar assentos
- ⏳ **FindAllTicketsUseCase**: listar tickets do usuário autenticado
- ⏳ **FindTicketByIdUseCase**: buscar ticket específico
- ⏳ **CancelTicketUseCase**: cancelar ticket, devolver assento, validar prazo de cancelamento
- ⏳ **UpdateTicketUseCase**: permitir alterações limitadas

### 6.2 Regras de Negócio

- ⏳ Não permitir venda se voo não tem assentos
- ⏳ Não permitir editar ticket após 24h da compra
- ⏳ Validar CPF do passageiro
- ⏳ Calcular preço baseado na classe

## Fase 7: Implementação dos Princípios SOLID ⏳ PENDENTE

### Single Responsibility Principle (SRP)

- ⏳ Cada UseCase tem uma única responsabilidade
- ⏳ Controllers apenas recebem requisições e delegam
- ⏳ Repositories apenas fazem queries

### Open/Closed Principle (OCP)

- ⏳ Usar contracts (interfaces) para extensão
- ⏳ Factories permitem trocar implementações

### Liskov Substitution Principle (LSP)

- ⏳ Contracts garantem que implementações são substituíveis

### Interface Segregation Principle (ISP)

- ⏳ Contracts específicos por caso de uso
- ⏳ Não criar interfaces gordas

### Dependency Inversion Principle (DIP)

- ⏳ Controllers dependem de contracts, não de implementações
- ⏳ UseCases dependem de repository contracts
- ⏳ Injeção de dependência via factories

## Fase 8: Documentação e Testes ⏳ PENDENTE

### 8.1 Swagger

- ⏳ Instalar `@nestjs/swagger`
- ⏳ Documentar todas as rotas com decorators
- ⏳ Adicionar exemplos nos DTOs

### 8.2 Testes Unitários

- ⏳ Criar testes para UseCases principais
- ⏳ Mockar repositories

### 8.3 Arquivo README

- ⏳ Instruções de instalação
- ⏳ Como rodar com Docker
- ⏳ Documentação das rotas
- ⏳ Exemplos de requisições

## Tecnologias Utilizadas

- ✅ NestJS 11
- ✅ TypeScript
- ✅ Prisma ORM
- ✅ PostgreSQL
- ✅ Docker
- ✅ JWT para autenticação
- ✅ class-validator para validações
- ✅ bcrypt para hash de senhas

## Estrutura de Exemplo (módulo Tickets)

```
src/modules/tickets/
├── presentation/
│   ├── controllers/
│   │   ├── tickets.controller.ts
│   │   └── tickets-controller.factory.ts
│   └── dtos/
│       ├── create-ticket.dto.ts
│       └── update-ticket.dto.ts
├── application/
│   ├── usecases/
│   │   ├── create-ticket/
│   │   │   ├── create-ticket-usecase.contract.ts
│   │   │   ├── create-ticket.usecase.ts
│   │   │   └── create-ticket-usecase.factory.ts
│   │   ├── find-all-tickets/
│   │   └── cancel-ticket/
├── domain/
│   ├── entities/
│   │   └── ticket.entity.ts
│   └── contracts/
│       └── tickets-repository.contract.ts
└── infrastructure/
    └── repositories/
        └── tickets.repository.ts
```

## Status Atual

### ✅ CONCLUÍDO (Fase 1 e 2.1-2.2)

1. ✅ **Infraestrutura completa:**
   - PostgreSQL + pgAdmin4 rodando
   - Prisma configurado e funcionando
   - Schema com soft delete implementado
   - Seed com dados de exemplo

2. ✅ **Estrutura Clean Architecture:**
   - Pastas organizadas em camadas
   - 5 módulos de negócio estruturados
   - Common e Shared configurados

3. ✅ **DatabaseModule:**
   - PrismaService com helpers para soft delete
   - Conexão automática ao banco
   - Métodos helper implementados
   - Health check funcionando

### ⏳ PRÓXIMAS FASES

**Fase 2.3** - Configuração Global:
- ValidationPipe global
- Exception filters
- Interceptors
- Swagger

**Fase 3** - Módulos de Negócio:
- Users module com factories
- Auth module com JWT
- Airlines module com CRUD
- Flights module com regras de negócio
- Tickets module com validações

## Melhorias Implementadas

### Soft Delete
- ✅ Campo `deletedAt` em todas as tabelas
- ✅ Métodos helper no PrismaService
- ✅ Migration aplicada com sucesso

### Estrutura de Pastas
- ✅ Clean Architecture implementada
- ✅ Separação clara de responsabilidades
- ✅ Documentação em cada camada

### DatabaseModule
- ✅ PrismaService com funcionalidades avançadas
- ✅ Lifecycle automático
- ✅ Métodos helper para soft delete
- ✅ Suporte a transações
- ✅ Health check

## Próximos Passos

1. **Fase 2.3** - Configurar validação global e Swagger
2. **Fase 3** - Implementar módulos um por um
3. **Fase 4-6** - Implementar CRUDs com regras de negócio
4. **Fase 7** - Aplicar princípios SOLID rigorosamente
5. **Fase 8** - Documentação e testes

---

**Status Geral: 40% concluído**
- ✅ Infraestrutura: 100%
- ✅ Estrutura: 100%
- ✅ Database: 100%
- ⏳ Módulos: 0%
- ⏳ Validações: 0%
- ⏳ Testes: 0%
