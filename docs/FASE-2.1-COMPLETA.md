# Fase 2.1 - Estrutura de Pastas Clean Architecture - COMPLETA

## O que foi feito

✅ **Estrutura completa de pastas criada** seguindo Clean Architecture  
✅ **Documentação detalhada** em cada camada  
✅ **5 módulos de negócio** estruturados  
✅ **Separação clara** entre Common, Shared e Modules  

## Estrutura Criada

```
src/
├── common/                    # Elementos compartilhados (NestJS)
│   ├── contracts/             # Interfaces compartilhadas
│   ├── decorators/            # Decorators customizados
│   ├── filters/               # Exception filters
│   ├── guards/                # Guards de autenticação/autorização
│   ├── interceptors/          # Interceptors
│   └── pipes/                 # Pipes de validação/transformação
│
├── shared/                    # Infraestrutura compartilhada
│   ├── database/              # PrismaService e helpers
│   ├── config/                # Configurações da aplicação
│   └── utils/                 # Utilitários gerais
│
└── modules/                   # Módulos de negócio
    ├── auth/                  # Autenticação
    │   ├── presentation/
    │   │   ├── controllers/
    │   │   └── dtos/
    │   ├── application/
    │   │   └── usecases/
    │   ├── domain/
    │   │   └── contracts/
    │   └── infrastructure/
    │       └── strategies/
    │
    ├── users/                 # Usuários
    │   ├── presentation/
    │   │   ├── controllers/
    │   │   └── dtos/
    │   ├── application/
    │   │   └── usecases/
    │   ├── domain/
    │   │   ├── entities/
    │   │   └── contracts/
    │   └── infrastructure/
    │       └── repositories/
    │
    ├── airlines/              # Companhias Aéreas
    │   ├── presentation/
    │   │   ├── controllers/
    │   │   └── dtos/
    │   ├── application/
    │   │   └── usecases/
    │   ├── domain/
    │   │   ├── entities/
    │   │   └── contracts/
    │   └── infrastructure/
    │       └── repositories/
    │
    ├── flights/               # Voos
    │   ├── presentation/
    │   │   ├── controllers/
    │   │   └── dtos/
    │   ├── application/
    │   │   └── usecases/
    │   ├── domain/
    │   │   ├── entities/
    │   │   └── contracts/
    │   └── infrastructure/
    │       └── repositories/
    │
    └── tickets/               # Passagens (refatorado de airline-tickets)
        ├── presentation/
        │   ├── controllers/
        │   └── dtos/
        ├── application/
        │   └── usecases/
        ├── domain/
        │   ├── entities/
        │   └── contracts/
        └── infrastructure/
            └── repositories/
```

## Camadas da Clean Architecture

### 1. Presentation Layer (Apresentação)
**Responsabilidade:** Interface com o mundo externo

**Contém:**
- `controllers/` - Recebem requisições HTTP
- `dtos/` - Validação de entrada e formatação de saída

**Depende de:** Application Layer

### 2. Application Layer (Aplicação)
**Responsabilidade:** Casos de uso e orquestração

**Contém:**
- `usecases/` - Regras de negócio e fluxo da aplicação

**Depende de:** Domain Layer

### 3. Domain Layer (Domínio)
**Responsabilidade:** Núcleo da aplicação (regras universais)

**Contém:**
- `entities/` - Objetos de negócio com comportamento
- `contracts/` - Interfaces (abstrações)

**Depende de:** NADA (camada mais interna)

### 4. Infrastructure Layer (Infraestrutura)
**Responsabilidade:** Implementações técnicas

**Contém:**
- `repositories/` - Acesso ao banco de dados (Prisma)
- `strategies/` - Estratégias de autenticação (JWT, OAuth)

**Depende de:** Domain Layer (Contracts)

## Fluxo de Dependências

```
┌─────────────────────────────────────┐
│  Presentation (Controllers, DTOs)   │
└────────────────┬────────────────────┘
                 │ depende
                 ↓
┌─────────────────────────────────────┐
│  Application (UseCases)             │
└────────────────┬────────────────────┘
                 │ depende
                 ↓
┌─────────────────────────────────────┐
│  Domain (Entities, Contracts)       │ ← NÚCLEO
└────────────────△────────────────────┘
                 │ implementa
                 │
┌────────────────┴────────────────────┐
│  Infrastructure (Repositories)      │
└─────────────────────────────────────┘
```

**REGRA DE OURO:** Dependências sempre apontam para dentro (para o domínio)!

## Diferenças entre Pastas

### Common vs Shared

| Common | Shared |
|--------|--------|
| Elementos de aplicação NestJS | Infraestrutura técnica |
| Decorators, Guards, Filters | Database, Config, Utils |
| Específico do framework | Independente do framework |
| Mais próximo da aplicação | Mais próximo da infraestrutura |

### Domain vs Application

| Domain | Application |
|--------|------------|
| Regras universais do negócio | Casos de uso específicos |
| Independente de frameworks | Orquestra o fluxo |
| Entities, Value Objects | UseCases |
| O QUE é (definição) | COMO fazer (implementação) |

## Módulos Criados

### 1. Auth (Autenticação)
- Login e registro
- JWT tokens
- Refresh token
- Password reset

### 2. Users (Usuários)
- CRUD de usuários
- Perfil do usuário
- Gerenciamento de conta

### 3. Airlines (Companhias Aéreas)
- CRUD de companhias
- Listagem e busca
- Relacionamento com voos

### 4. Flights (Voos)
- CRUD de voos
- Busca e filtros
- Controle de assentos
- Status do voo

### 5. Tickets (Passagens)
- Compra de passagens
- Cancelamento (soft delete)
- Check-in
- Histórico de compras
- Validações de negócio

## Princípios SOLID Aplicados

### Single Responsibility Principle (SRP)
✅ Cada camada tem uma responsabilidade única:
- Controller: recebe requisições
- UseCase: aplica regras de negócio
- Repository: acessa dados
- Entity: representa o modelo de negócio

### Open/Closed Principle (OCP)
✅ Aberto para extensão, fechado para modificação:
- Novos casos de uso não modificam existentes
- Novos módulos seguem a mesma estrutura

### Liskov Substitution Principle (LSP)
✅ Implementações são substituíveis:
- Qualquer implementação de `IUsersRepository` pode ser usada
- Trocar Prisma por TypeORM sem mudar UseCases

### Interface Segregation Principle (ISP)
✅ Interfaces específicas e focadas:
- Contracts separados por caso de uso
- Não criar interfaces "gordas"

### Dependency Inversion Principle (DIP)
✅ Dependências apontam para abstrações:
- UseCases dependem de Contracts (interfaces)
- Infrastructure implementa Contracts
- Inversão de controle via injeção de dependência

## Benefícios da Arquitetura

### 1. Testabilidade
- UseCases testáveis sem banco de dados
- Mock fácil de repositories
- Testes unitários isolados

### 2. Manutenibilidade
- Código organizado e previsível
- Fácil localizar onde fazer mudanças
- Separação clara de responsabilidades

### 3. Escalabilidade
- Adicionar novos módulos é simples
- Estrutura consistente
- Time grande pode trabalhar em paralelo

### 4. Flexibilidade
- Trocar tecnologias sem reescrever tudo
- Mudar de REST para GraphQL facilmente
- Adicionar novos casos de uso sem impacto

### 5. Independência de Framework
- Domain layer não depende do NestJS
- Pode portar para outro framework
- Regras de negócio isoladas

## Exemplo de Implementação

### Estrutura de um UseCase:

```typescript
// domain/contracts/users-repository.contract.ts
export interface IUsersRepository {
  create(user: User): Promise<User>;
  findById(id: string): Promise<User | null>;
}

// domain/entities/user.entity.ts
export class User {
  id: string;
  email: string;
  name: string;
  
  constructor(props: Partial<User>) {
    Object.assign(this, props);
  }
}

// application/usecases/create-user.usecase.ts
export class CreateUserUseCase {
  constructor(
    private readonly usersRepository: IUsersRepository
  ) {}

  async execute(data: CreateUserDto): Promise<User> {
    // Regras de negócio aqui
    const user = new User(data);
    return this.usersRepository.create(user);
  }
}

// infrastructure/repositories/users.repository.ts
export class UsersRepository implements IUsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: User): Promise<User> {
    const created = await this.prisma.user.create({
      data: user
    });
    return new User(created);
  }
}

// presentation/controllers/users.controller.ts
@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase
  ) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    return this.createUserUseCase.execute(dto);
  }
}
```

## Documentação Criada

✅ `src/common/README.md` - Explicação da pasta common  
✅ `src/shared/README.md` - Explicação da pasta shared  
✅ `src/modules/README.md` - Explicação detalhada da Clean Architecture  

## O que ainda existe (legado)

A pasta `src/airline-tickets/` criada anteriormente ainda existe. Vamos refatorá-la para a nova estrutura `src/modules/tickets/` nas próximas fases.

## Status
- ✅ Fase 2.1 concluída com sucesso!
- ✅ Estrutura completa criada
- ✅ Documentação detalhada
- ✅ Pronta para implementação dos módulos

## Próximos Passos

**Fase 2.2**: Configurar módulo Database
- Criar PrismaService
- Criar DatabaseModule
- Configurar conexão com o banco

