# Como Conectar no pgAdmin4 - Guia Passo a Passo

## Passo 1: Acessar o pgAdmin4

1. Abra seu navegador (Chrome, Firefox, etc.)
2. Digite na barra de endereço: `http://localhost:5050`
3. Pressione Enter

## Passo 2: Fazer Login no pgAdmin

Você verá uma tela de login. Use as credenciais:

- **Email Address:** `admin@rennerfly.com`
- **Password:** `admin123`

Clique no botão **"Login"**

## Passo 3: Registrar o Servidor PostgreSQL

Após fazer login, você verá a interface do pgAdmin. Agora vamos conectar ao banco de dados:

### 3.1 Abrir o diálogo de registro
- No painel esquerdo, você verá "Servers"
- Clique com o **botão direito** em "Servers"
- Selecione: **"Register" > "Server..."**

OU simplesmente:
- Clique no menu superior: **"Object" > "Register" > "Server..."**

### 3.2 Aba "General" (primeira aba)
Preencha:
- **Name:** `RennerFly Local` (ou qualquer nome que você quiser)

### 3.3 Aba "Connection" (segunda aba)
Preencha os seguintes campos:

**IMPORTANTE:** Use `postgres` como hostname, não `localhost`!

- **Host name/address:** `postgres`
- **Port:** `5432`
- **Maintenance database:** `rennerfly_db`
- **Username:** `rennerfly`
- **Password:** `rennerfly123`

**Marque a opção:** ✓ Save password? (para não precisar digitar toda vez)

### 3.4 Finalizar
- Clique no botão **"Save"** no canto inferior direito

## Passo 4: Explorar o Banco de Dados

Se tudo deu certo, você verá no painel esquerdo:

```
Servers
└── RennerFly Local
    └── Databases (1)
        └── rennerfly_db
            ├── Schemas
            │   └── public
            │       ├── Tables
            │       ├── Views
            │       ├── Functions
            │       └── ...
            └── ...
```

## Dicas Úteis

### Como executar queries SQL
1. Clique com botão direito em `rennerfly_db`
2. Selecione **"Query Tool"**
3. Digite seu SQL e clique em ▶ (Play) ou pressione F5

### Exemplo de query para testar
```sql
-- Ver todas as tabelas
SELECT * FROM information_schema.tables 
WHERE table_schema = 'public';

-- Ver a versão do PostgreSQL
SELECT version();
```

## Troubleshooting (Resolução de Problemas)

### Erro: "could not connect to server"
**Causa:** Containers não estão rodando

**Solução:**
```bash
cd /home/ti/Documentos/RennerFly/renner-fly
docker ps | grep rennerfly
```

Se não aparecer nada, inicie os containers:
```bash
docker-compose up -d
```

### Erro: "password authentication failed"
**Causa:** Credenciais incorretas

**Solução:** Verifique se você usou:
- Username: `rennerfly`
- Password: `rennerfly123`

### Erro: "could not translate host name"
**Causa:** Você usou `localhost` ao invés de `postgres`

**Solução:** No campo "Host name/address", use `postgres` (nome do container Docker)

### pgAdmin não abre (http://localhost:5050 não carrega)
**Causa:** Container do pgAdmin não está rodando

**Solução:**
```bash
docker ps | grep pgadmin
docker logs rennerfly-pgadmin
```

Se não estiver rodando:
```bash
cd /home/ti/Documentos/RennerFly/renner-fly
docker-compose restart pgadmin
```

## Por que usar "postgres" ao invés de "localhost"?

Quando você está dentro do pgAdmin (que também está rodando em um container Docker), você precisa usar o **nome do serviço** definido no `docker-compose.yml` para se comunicar com outros containers na mesma rede.

- `postgres` = nome do serviço no docker-compose (comunicação entre containers)
- `localhost:5434` = usamos isso quando queremos conectar de FORA dos containers (ex: código da aplicação NestJS)

## Resumo Rápido

| Campo | Valor |
|-------|-------|
| Host | `postgres` |
| Port | `5432` |
| Database | `rennerfly_db` |
| Username | `rennerfly` |
| Password | `rennerfly123` |

Pronto! Agora você está conectado e pode visualizar e gerenciar seu banco de dados pelo pgAdmin! 🚀

