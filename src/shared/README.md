# Shared - Infraestrutura Compartilhada

Esta pasta contém a **infraestrutura compartilhada** da aplicação (banco de dados, configurações, utilitários).

## Estrutura

### `/database`
Configuração e serviços relacionados ao banco de dados.

**Conteúdo:**
- `prisma.service.ts` - Serviço do Prisma
- `database.module.ts` - Módulo do banco de dados
- Base repositories e helpers

**Responsabilidade:** Abstrair o acesso ao banco de dados.

### `/config`
Configurações da aplicação.

**Conteúdo:**
- `database.config.ts` - Configuração do banco
- `jwt.config.ts` - Configuração do JWT
- `app.config.ts` - Configuração geral
- `env.validation.ts` - Validação de variáveis de ambiente

**Responsabilidade:** Centralizar e validar configurações.

### `/utils`
Utilitários e helpers gerais.

**Conteúdo:**
- `cpf.util.ts` - Funções para validar/formatar CPF
- `date.util.ts` - Funções para manipulação de datas
- `hash.util.ts` - Funções de hash (bcrypt)
- `pagination.util.ts` - Helpers de paginação

**Responsabilidade:** Funções auxiliares reutilizáveis.

## Diferença: Shared vs Common

| Shared | Common |
|--------|--------|
| Infraestrutura | Elementos de aplicação |
| Database, Config, Utils | Decorators, Guards, Filters |
| Camada mais baixa | Camada mais alta |
| Independente de framework | Específico do NestJS |

## Princípios Aplicados

**Separation of Concerns**: Infraestrutura separada da lógica de negócio.
**Dependency Inversion**: Módulos dependem de abstrações (interfaces), não de implementações.

