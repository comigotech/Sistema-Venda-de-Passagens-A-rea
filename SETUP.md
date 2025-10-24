# Guia de Configuração - RennerFly

## Passo 1: Criar arquivo .env

Copie o arquivo `.env.example` para `.env`:

```bash
cp .env.example .env
```

O arquivo `.env` já vem com valores padrão para desenvolvimento. Você pode usar assim:

```env
# Configurações do PostgreSQL
POSTGRES_USER=rennerfly
POSTGRES_PASSWORD=rennerfly123
POSTGRES_DB=rennerfly_db
POSTGRES_PORT=5432

# Configurações do pgAdmin4
PGADMIN_DEFAULT_EMAIL=admin@rennerfly.com
PGADMIN_DEFAULT_PASSWORD=admin123
PGADMIN_PORT=5050

# Database URL para o Prisma
DATABASE_URL="postgresql://rennerfly:rennerfly123@localhost:5432/rennerfly_db?schema=public"

# JWT Secret
JWT_SECRET=sua_chave_secreta_aqui_mude_em_producao
JWT_EXPIRATION=7d

# Configurações da aplicação
PORT=3000
NODE_ENV=development
```

## Passo 2: Subir os containers Docker

```bash
docker-compose up -d
```

Isso irá iniciar:
- **PostgreSQL** na porta `5432`
- **pgAdmin4** na porta `5050`

## Passo 3: Acessar o pgAdmin4

1. Abra o navegador em: http://localhost:5050
2. Faça login com:
   - Email: `admin@rennerfly.com`
   - Senha: `admin123`

3. Para conectar ao PostgreSQL no pgAdmin:
   - Clique em "Add New Server"
   - **General Tab**:
     - Name: `RennerFly Local`
   - **Connection Tab**:
     - Host: `postgres` (nome do serviço no docker-compose)
     - Port: `5432`
     - Username: `rennerfly`
     - Password: `rennerfly123`
     - Maintenance database: `rennerfly_db`

## Passo 4: Verificar se os containers estão rodando

```bash
docker ps
```

Você deve ver dois containers: `rennerfly-postgres` e `rennerfly-pgadmin`.

## Comandos úteis

### Parar os containers
```bash
docker-compose down
```

### Ver logs do PostgreSQL
```bash
docker logs rennerfly-postgres
```

### Ver logs do pgAdmin
```bash
docker logs rennerfly-pgadmin
```

### Resetar o banco de dados (cuidado!)
```bash
docker-compose down -v
docker-compose up -d
```

