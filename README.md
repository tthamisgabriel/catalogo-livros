# Catálogo de Livros

Aplicação web desenvolvida com React e TypeScript para gerenciamento de um catálogo de livros, permitindo listar, adicionar, remover e atualizar o status de leitura utilizando uma API externa.

---

## Objetivo

Este projeto foi desenvolvido com o objetivo de praticar:

- Componentização em React
- Tipagem com TypeScript
- Integração com APIs (CRUD)
- Manipulação de estado com Hooks
- Organização de código em projetos front-end

---

## Tecnologias utilizadas

- React
- TypeScript
- Vite
- Axios
- API externa (crudcrud.com)

---

## Estrutura do projeto

O projeto foi organizado separando responsabilidades:

- **components/**
  - `BookForm`: formulário para adicionar livros
  - `BookList`: lista de livros
  - `BookItem`: item individual da lista

- **types/**
  - `Book.ts`: definição do tipo do livro

- **App.tsx**
  - Gerencia estado global
  - Faz integração com a API
  - Controla as ações principais (GET, POST, DELETE, PUT)

---

## Funcionalidades

✔️ Listar livros da API (GET)  
✔️ Adicionar novo livro (POST)  
✔️ Remover livro (DELETE)  
✔️ Atualizar status do livro (PUT)  

---

## Integração com API

A aplicação utiliza o serviço:

https://crudcrud.com

Operações realizadas:

- `GET /livros` → buscar livros
- `POST /livros` → criar livro
- `DELETE /livros/:id` → remover livro
- `PUT /livros/:id` → atualizar status

---

## Conceitos aplicados

- **useState**
  - Controle de estado local da aplicação

- **useEffect**
  - Carregamento inicial dos dados da API

- **Props**
  - Comunicação entre componentes

- **Tipagem com TypeScript**
  - Interface `Book` para garantir consistência dos dados

- **Axios**
  - Requisições HTTP com tratamento de erros usando `try/catch`

---

## Como rodar o projeto

1. Clonar o repositório:

```bash
git clone URL_do_repositório