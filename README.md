# Book Manager

App de gerenciamento de livros com autenticação JWT e CRUD completo. Feito pro desafio técnico da VGX.

Usei Java 17 + Spring Boot no backend, Postgres pro banco e Vue 2 (com Vite) no front. JWT feito na mão com a lib jjwt.

## Como rodar

A forma mais rápida de testar é com docker compose, que já sobe banco + api + front juntos.

Antes de rodar, crie o `.env` na raiz do projeto a partir do exemplo e defina uma chave JWT:

Edite o `.env` e coloque um valor para `JWT_SECRET` (pode ser qualquer string longa e aleatória).

Depois é só subir:
```bash
docker compose up --build
```

Depois disso:
- front: http://localhost:5173
- api: http://localhost:8080
- swagger: http://localhost:8080/swagger-ui.html

Se preferir rodar sem Docker, dá pra fazer assim:

Primeiro sobe um Postgres via docker:
```bash
docker run --name bookmanager-db -e POSTGRES_DB=bookmanager -e POSTGRES_USER=postgres -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres:16-alpine
```

As tabelas sobem sozinhas a partir do `schema.sql` quando a aplicação inicia, não precisa rodar nada manual.

Backend:
```bash
cd backend
mvn spring-boot:run
```

Tem algumas env vars com valor padrão pra dev local (`DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `JWT_SECRET`, `JWT_EXPIRATION_MS`), só mexer se seu Postgres não estiver na config default. `JWT_SECRET` esta no .env

Frontend:
```bash
cd frontend
npm install
npm run dev
```

Sobe em http://localhost:5173. Se a API não estiver rodando em localhost:8080, copia o `.env.example` pra `.env` e ajusta a `VITE_API_URL`.

## Endpoints

```
POST   /auth/register        cria usuário, já retorna token
POST   /auth/login           login, retorna token

GET    /books                lista (aceita ?title= e paginação ?page=&size=)
POST   /books/create         cria livro
GET    /books/{id}           busca por id
PUT    /books/{id}           atualiza
DELETE /books/{id}           remove
```

As rotas de `/books` exigem `Authorization: Bearer <token>`, as de `/auth` são públicas.

## O que ficou de fora / daria pra melhorar

Com mais tempo eu teria feito:
- testes automatizados (não deu tempo de escrever nada, testei tudo na mão via curl e no navegador mesmo)
- paginação no frontend está bem simples (botão anterior/próxima), dava pra ter números de página
- livros não têm dono/usuário associado — qualquer usuário logado vê e mexe em todos os livros, não fiquei claro no desafio se era pra ser assim ou por usuário, então deixei compartilhado.
