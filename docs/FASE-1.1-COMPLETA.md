# Fase 1.1 - Setup do PostgreSQL com Docker - COMPLETA

## O que foi feito

### 1. Criado docker-compose.yml
Arquivo de configuração do Docker Compose com:
- **PostgreSQL 16 Alpine** rodando na porta **5434** (mudamos de 5432 para evitar conflito com outro PostgreSQL já rodando no sistema)
- **pgAdmin4** rodando na porta **5050**
- Network isolada `rennerfly-network`
- Volumes persistentes para dados do PostgreSQL e pgAdmin

### 2. Criado arquivo .env
Configurações de ambiente:
```env
POSTGRES_USER=rennerfly
POSTGRES_PASSWORD=rennerfly123
POSTGRES_DB=rennerfly_db
POSTGRES_PORT=5434
PGADMIN_DEFAULT_EMAIL=admin@rennerfly.com
PGADMIN_DEFAULT_PASSWORD=admin123
PGADMIN_PORT=5050
DATABASE_URL="postgresql://rennerfly:rennerfly123@localhost:5434/rennerfly_db?schema=public"
```

### 3. Containers em execução
```
✓ rennerfly-postgres - PostgreSQL 16 rodando na porta 5434
✓ rennerfly-pgadmin - pgAdmin4 rodando na porta 5050
```

## Como acessar

### PostgreSQL
- **Host:** localhost
- **Port:** 5434
- **Database:** rennerfly_db
- **Username:** rennerfly
- **Password:** rennerfly123

### pgAdmin4
1. Abra o navegador em: http://localhost:5050
2. Faça login:
   - **Email:** admin@rennerfly.com
   - **Password:** admin123

3. Para conectar ao PostgreSQL no pgAdmin:
   - Clique com o botão direito em "Servers" > "Register" > "Server"
   - **Aba General:**
     - Name: `RennerFly Local`
   - **Aba Connection:**
     - Host: `postgres` (nome do serviço Docker)
     - Port: `5432` (porta interna do container)
     - Maintenance database: `rennerfly_db`
     - Username: `rennerfly`
     - Password: `rennerfly123`
   - Marque "Save password"
   - Clique em "Save"

## Comandos úteis

### Ver status dos containers
```bash
docker ps | grep rennerfly
```

### Ver logs
```bash
docker logs rennerfly-postgres
docker logs rennerfly-pgadmin
```

### Parar os containers
```bash
cd /home/ti/Documentos/RennerFly/renner-fly
docker-compose down
```

### Iniciar os containers novamente
```bash
cd /home/ti/Documentos/RennerFly/renner-fly
docker-compose up -d
```

### Resetar banco de dados (CUIDADO - apaga todos os dados!)
```bash
cd /home/ti/Documentos/RennerFly/renner-fly
docker-compose down -v
docker-compose up -d
```

## Status
- ✅ Fase 1.1 concluída com sucesso!
- ✅ PostgreSQL rodando e pronto para uso
- ✅ pgAdmin4 acessível para gerenciamento visual

## Próximos passos
Fase 1.2: Setup do Prisma
- Instalar dependências
- Inicializar Prisma
- Criar schema com as entidades

