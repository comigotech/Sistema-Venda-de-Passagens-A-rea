# Common - Elementos Compartilhados

Esta pasta contém elementos que são compartilhados entre **todos os módulos** da aplicação.

## Estrutura

### `/contracts`
Interfaces e tipos compartilhados por toda a aplicação.

**Exemplos:**
- Interfaces de resposta padrão (ApiResponse, PaginatedResponse)
- Tipos genéricos (ID types, Status enums)
- Interfaces base (BaseEntity, BaseRepository)

### `/decorators`
Decorators customizados do NestJS.

**Exemplos:**
- `@CurrentUser()` - Pegar usuário autenticado
- `@ApiPaginatedResponse()` - Documentação Swagger para respostas paginadas
- `@IsValidCPF()` - Validação customizada de CPF

### `/filters`
Exception filters para tratamento de erros.

**Exemplos:**
- `HttpExceptionFilter` - Formatação de erros HTTP
- `PrismaExceptionFilter` - Tratamento de erros do Prisma
- `ValidationExceptionFilter` - Erros de validação

### `/guards`
Guards para controle de acesso.

**Exemplos:**
- `JwtAuthGuard` - Autenticação JWT
- `RolesGuard` - Controle de permissões
- `ThrottlerGuard` - Rate limiting

### `/interceptors`
Interceptors para modificar requests/responses.

**Exemplos:**
- `TransformInterceptor` - Padronizar formato de resposta
- `LoggingInterceptor` - Log de requisições
- `TimeoutInterceptor` - Timeout de requisições

### `/pipes`
Pipes para transformação e validação.

**Exemplos:**
- `ParseUUIDPipe` - Validar e transformar UUIDs
- `TrimPipe` - Remover espaços em branco
- `ParseDatePipe` - Transformar strings em datas

## Princípio Aplicado

**DRY (Don't Repeat Yourself)**: Evita duplicação de código entre módulos.
**SRP (Single Responsibility)**: Cada elemento tem uma responsabilidade clara.

