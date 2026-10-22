# ReciclaTech (v3)

Plataforma de doação e reciclagem de eletrônicos, feita em **Next.js** com banco **MySQL (Docker)**.

## 1. O que você precisa instalar

Antes de rodar, confira se as três ferramentas abaixo estão instaladas:

| Ferramenta | Para quê | Conferir | Como instalar |
|---|---|---|---|
| **Node.js** (20.9 ou superior) | rodar o Next | `node -v` | <https://nodejs.org> (versão LTS) |
| **pnpm** | instalar as dependências | `pnpm -v` | `npm install -g pnpm` |
| **Docker** (com Compose) | rodar o banco MySQL | `docker --version` e `docker compose version` | Windows/Mac: [Docker Desktop](https://www.docker.com/products/docker-desktop/). Linux: [docs.docker.com/engine/install](https://docs.docker.com/engine/install/) |

Não precisa instalar MySQL nem XAMPP: o banco roda dentro do Docker.

> **Windows/Mac:** abra o Docker Desktop e espere ele iniciar antes de rodar os comandos.
> **Linux:** se der `permission denied` no Docker, rode `sudo usermod -aG docker $USER` e faça logout e login.

## 2. Como rodar

```bash
# 1. Clonar e entrar na pasta
git clone <url-do-repositorio>
cd recicla-tech-v3

# 2. Criar o .env a partir do exemplo
cp .env.example .env
```

Abra o `.env` e preencha:

```env
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=escolha_uma_senha
DB_NAME=reciclatech
SESSION_SECRET=gere_um_valor_aleatorio
```

Para gerar o `SESSION_SECRET`, rode `openssl rand -base64 32` e cole o resultado inteiro (incluindo o `=` do final), sem aspas.

```bash
# 3. Subir o banco
docker compose up -d
docker compose logs -f db     # espere "ready for connections" aparecer 2 vezes (Ctrl+C para sair)

# 4. Instalar as dependências e rodar
pnpm install
pnpm dev
```

Abra <http://localhost:3000>.

**Conferir se o banco subiu certo:**

```bash
docker exec -it reciclatech-db mysql -uroot -p reciclatech -e "SHOW TABLES;"
```

(O `-p` pede a senha do `.env`.) Devem aparecer 5 tabelas.

## 3. Comandos úteis

| Objetivo | Comando |
|---|---|
| Ligar o banco | `docker compose up -d` |
| Desligar o banco (mantém os dados) | `docker compose stop` |
| Apagar os dados e recriar o banco do zero | `docker compose down -v` e depois `docker compose up -d` |
| Rodar o projeto | `pnpm dev` |
| Verificar o código | `pnpm lint` |

## 4. Problemas comuns

| Erro | Solução |
|---|---|
| `port is already allocated` / porta 3306 ocupada | Há outro MySQL rodando (XAMPP, por exemplo). Pare-o, ou troque `DB_PORT` no `.env` (ex.: `3307`) e rode `docker compose up -d` de novo. |
| `container name "/reciclatech-db" is already in use` | Container antigo. Rode `docker rm -f reciclatech-db` e suba de novo. |
| `Access denied` ou `Unknown database` | O `.env` não bate com o banco já criado. Rode `docker compose down -v` e `docker compose up -d`. |
| Mudei o `.env` e nada mudou | Reinicie o `pnpm dev`. |
| O banco não importou o `schema.sql` | Ele só é importado na primeira criação do volume. Rode `docker compose down -v` e `docker compose up -d`. |
| `command not found: pnpm` ou `docker` | A ferramenta não está instalada; veja a seção 1. |

## 5. Estrutura (resumo)

```
bd/schema.sql      tabelas do banco (importado pelo Docker)
src/app/           páginas e rotas
src/actions/       ações dos formulários (Server Actions)
src/services/      consultas ao banco (único lugar com SQL)
src/validations/   validação dos formulários (zod)
src/lib/           conexão com o banco, sessão e utilitários
src/components/    componentes de interface
```

Fluxo de uma operação: **página → action → validação → service → banco**.

## 6. Dependências do projeto

Instaladas automaticamente pelo `pnpm install`:

`next`, `react`, `react-dom` (framework e interface) · `mysql2` (banco) · `bcryptjs` (hash de senha) · `zod` (validação) · `jose` (sessão em cookie) · `tailwindcss` (estilo) · `eslint` (padronização)

> **Importante:** nunca faça commit do `.env` e nunca compartilhe a senha do banco nem o `SESSION_SECRET`. Para adicionar uma dependência nova, use `pnpm add <pacote>` e commite o `package.json` e o `pnpm-lock.yaml`.