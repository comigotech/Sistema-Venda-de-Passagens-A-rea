# Modules - Módulos de Negócio

Esta pasta contém os **módulos de domínio** da aplicação, cada um seguindo Clean Architecture.

## Módulos

### `/auth`
Autenticação e autorização.
- Login, registro, refresh token
- JWT strategies
- Guards de autenticação

### `/users`
Gerenciamento de usuários.
- CRUD de usuários
- Perfil do usuário
- Relacionamento com tickets

### `/airlines`
Gerenciamento de companhias aéreas.
- CRUD de companhias
- Relacionamento com flights

### `/flights`
Gerenciamento de voos.
- CRUD de voos
- Busca e filtros
- Controle de assentos disponíveis

### `/tickets`
Gerenciamento de passagens (vendas).
- Compra de passagens
- Cancelamento
- Check-in
- Histórico de compras

## Estrutura de Cada Módulo (Clean Architecture)

Cada módulo segue a mesma estrutura em camadas:

```
module-name/
├── presentation/          # Camada de Apresentação
│   ├── controllers/       # Controllers (rotas HTTP)
│   └── dtos/              # DTOs (validação de entrada/saída)
├── application/           # Camada de Aplicação
│   └── usecases/          # Casos de uso (regras de negócio)
├── domain/                # Camada de Domínio
│   ├── entities/          # Entidades de domínio
│   └── contracts/         # Interfaces (repository, usecase)
└── infrastructure/        # Camada de Infraestrutura
    └── repositories/      # Implementação dos repositories (Prisma)
```

## Fluxo de Dados (Clean Architecture)

```
Cliente
  ↓
Controller (Presentation)
  ↓
UseCase (Application) → Repository Contract (Domain)
  ↓                              ↓
Entity (Domain)        Repository Implementation (Infrastructure)
  ↓                              ↓
DTO (Presentation)           Prisma (Database)
  ↓
Resposta ao Cliente
```

## Camadas Explicadas

### 1. Presentation (Apresentação)
**O QUE É:** Interface com o mundo externo (HTTP, GraphQL, etc.)

**CONTÉM:**
- **Controllers**: Recebem requisições HTTP, validam e delegam para UseCases
- **DTOs**: Validação de entrada e formatação de saída

**RESPONSABILIDADE:** Receber dados, validar e enviar resposta

**DEPENDE DE:** Application Layer (UseCases)

**EXEMPLO:**
```typescript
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

### 2. Application (Aplicação)
**O QUE É:** Casos de uso e regras de negócio da aplicação

**CONTÉM:**
- **UseCases**: Implementam as regras de negócio específicas

**RESPONSABILIDADE:** Orquestrar o fluxo de dados e aplicar regras

**DEPENDE DE:** Domain Layer (Entities, Contracts)

**EXEMPLO:**
```typescript
export class CreateUserUseCase {
  constructor(
    private readonly usersRepository: IUsersRepository
  ) {}

  async execute(data: CreateUserDto): Promise<User> {
    // 1. Validar regras de negócio
    const existingUser = await this.usersRepository.findByEmail(data.email);
    if (existingUser) {
      throw new ConflictException('Email já cadastrado');
    }

    // 2. Hash da senha
    const hashedPassword = await hash(data.password);

    // 3. Criar entidade
    const user = new User({
      ...data,
      password: hashedPassword
    });

    // 4. Persistir
    return this.usersRepository.create(user);
  }
}
```

### 3. Domain (Domínio)
**O QUE É:** Coração da aplicação, regras de negócio universais

**CONTÉM:**
- **Entities**: Objetos de negócio com comportamento
- **Contracts**: Interfaces (abstrações) para repositories e usecases

**RESPONSABILIDADE:** Definir o modelo de negócio

**DEPENDE DE:** NADA (camada mais interna)

**EXEMPLO Entity:**
```typescript
export class User {
  id: string;
  email: string;
  name: string;
  cpf: string;

  constructor(props: Partial<User>) {
    Object.assign(this, props);
  }

  // Métodos de negócio
  isActive(): boolean {
    return this.deletedAt === null;
  }

  canPurchaseTicket(): boolean {
    return this.isActive() && this.cpf !== null;
  }
}
```

**EXEMPLO Contract:**
```typescript
export interface IUsersRepository {
  create(user: User): Promise<User>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  update(id: string, data: Partial<User>): Promise<User>;
  softDelete(id: string): Promise<void>;
}
```

### 4. Infrastructure (Infraestrutura)
**O QUE É:** Implementações técnicas (banco, APIs externas, etc.)

**CONTÉM:**
- **Repositories**: Implementação dos contracts usando Prisma
- **Adapters**: Integrações com serviços externos

**RESPONSABILIDADE:** Acesso a dados e serviços externos

**DEPENDE DE:** Domain Layer (Contracts)

**EXEMPLO:**
```typescript
export class UsersRepository implements IUsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: User): Promise<User> {
    const created = await this.prisma.user.create({
      data: user
    });
    return new User(created);
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: { id, deletedAt: null }
    });
    return user ? new User(user) : null;
  }

  // ... outros métodos
}
```

## Benefícios da Arquitetura

### 1. Testabilidade
- UseCases podem ser testados sem banco de dados (mock repositories)
- Cada camada pode ser testada isoladamente

### 2. Manutenibilidade
- Mudanças em uma camada não afetam outras
- Código organizado e fácil de entender

### 3. Escalabilidade
- Fácil adicionar novos módulos
- Fácil trocar implementações (ex: trocar Prisma por TypeORM)

### 4. SOLID
- **SRP**: Cada classe tem uma responsabilidade
- **OCP**: Aberto para extensão, fechado para modificação
- **LSP**: Implementations são substituíveis
- **ISP**: Interfaces específicas (não gordas)
- **DIP**: Dependências apontam para abstrações

## Dependência entre Camadas

```
┌─────────────────────┐
│   Presentation      │ ← Camada mais externa
├─────────────────────┤
│   Application       │
├─────────────────────┤
│   Domain            │ ← Camada mais interna (núcleo)
├─────────────────────┤
│   Infrastructure    │
└─────────────────────┘

REGRA: Camadas externas dependem de internas, NUNCA o contrário!
```

## Exemplo Completo de Fluxo

**Requisição:** `POST /users` (criar usuário)

1. **Controller** (Presentation) recebe e valida DTO
2. **UseCase** (Application) aplica regras de negócio:
   - Verifica se email já existe
   - Faz hash da senha
   - Cria entidade User
3. **Repository** (Infrastructure) persiste no banco via Prisma
4. **Entity** (Domain) é retornada
5. **Controller** formata resposta HTTP

**Vantagens:**
- Se mudar de REST para GraphQL → só muda Presentation
- Se mudar de Prisma para TypeORM → só muda Infrastructure
- Regras de negócio ficam isoladas em UseCases

## Próximos Passos

Na próxima fase, vamos implementar cada módulo seguindo essa estrutura!

