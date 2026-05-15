# ♻️ Mini-Gerenciador de Itens Sustentáveis

Aplicação fullstack para gerenciar itens sustentáveis, desenvolvida como projeto de workshop com foco em um **CRUD simplificado**. Permite cadastrar e listar itens categorizados por tipo de sustentabilidade.

---

## 🛠️ Tecnologias

| Camada   | Tecnologia                  | Versão  |
| -------- | --------------------------- | ------- |
| Backend  | Java                        | 21      |
| Backend  | Spring Boot                 | 3.1.3   |
| Backend  | Spring Data JPA             | 3.1.3   |
| Backend  | H2 Database (in-memory)     | —       |
| Backend  | Lombok                      | 1.18.30 |
| Frontend | Angular                     | 21      |
| Frontend | Angular Material (Material 3) | 21    |
| Frontend | TypeScript                  | ~5.9    |
| Frontend | RxJS                        | ~7.8    |

---

## 📁 Estrutura do Projeto

```
mini-gerenciador-itens-sustentaveis/
├── backend/                          # API REST (Spring Boot)
│   └── src/main/java/.../gerenciador/
│       ├── models/
│       │   └── Item.java             # Entidade JPA
│       ├── controllers/
│       │   └── ItemController.java   # Endpoints REST
│       ├── services/
│       │   └── ItemService.java      # Regras de negócio
│       └── repositories/
│           └── ItemRepository.java   # Acesso a dados (JPA)
│
├── frontend/                         # SPA (Angular)
│   └── src/app/
│       ├── components/itens/         # Componente principal (formulário + tabela)
│       ├── services/item.service.ts  # Integração HTTP com a API
│       └── models/item.model.ts      # Interface do Item
│
└── README.md
```

---

## 📦 Entidade `Item`

| Campo       | Tipo     | Descrição                                |
| ----------- | -------- | ---------------------------------------- |
| `id`        | Long     | Chave primária (auto-gerada)             |
| `nome`      | String   | Nome do item (salvo em MAIÚSCULO)        |
| `quantidade`| Integer  | Quantidade disponível                    |
| `categoria` | String   | Categoria de sustentabilidade            |

**Categorias disponíveis:** Reciclável · Reutilizável · Orgânico · Eletrônico · Outro

---

## 🔌 API REST

Base URL: `http://localhost:8080`

| Método | Endpoint      | Descrição                  | Body (JSON)                                                    |
| ------ | ------------- | -------------------------- | -------------------------------------------------------------- |
| GET    | `/api/itens`  | Lista todos os itens       | —                                                              |
| POST   | `/api/itens`  | Cadastra um novo item      | `{ "nome": "...", "quantidade": 0, "categoria": "..." }`      |

### Console H2

O banco de dados em memória pode ser inspecionado em: `http://localhost:8080/h2-console`

| Propriedade | Valor                    |
| ----------- | ------------------------ |
| JDBC URL    | `jdbc:h2:mem:workshopdb` |
| Usuário     | `sa`                     |
| Senha       | *(vazio)*                |

---

## 🖥️ Frontend

- **Single Page Application** com Angular Material 3 (tema Azure, modo claro)
- Formulário reativo com validação inline (nome mín. 2 caracteres, quantidade mín. 1)
- Tabela Material que atualiza automaticamente após cada cadastro
- Chips coloridos para exibição das categorias
- Estado vazio com ícone quando não há itens
- Indicador de loading durante o salvamento

O frontend se comunica com o backend via **proxy reverso** em desenvolvimento (`proxy.conf.json`), redirecionando chamadas `/api/*` para `http://localhost:8080`.

---

## 🚀 Como Executar

### Pré-requisitos

- **Java 21+**
- **Maven 3.8+** (ou use o wrapper `mvnw` incluso)
- **Node.js 20+** e **npm 10+**

### Backend

```bash
cd backend
./mvnw spring-boot:run
```

O servidor iniciará em `http://localhost:8080`.

### Frontend

```bash
cd frontend
npm install
npm start
```

A aplicação estará disponível em `http://localhost:4200`.

### Scripts do Frontend

| Comando          | Descrição                                 |
| ---------------- | ----------------------------------------- |
| `npm start`      | Servidor de desenvolvimento (porta 4200)  |
| `npm run build`  | Build de produção                         |
| `npm run watch`  | Build em modo watch (desenvolvimento)     |
| `npm test`       | Executa testes unitários                  |

---

## 🏗️ Arquitetura

```
┌──────────────┐    proxy /api/*    ┌──────────────────┐    JPA    ┌────────────┐
│   Angular    │ ─────────────────► │   Spring Boot    │ ────────► │  H2 (mem)  │
│  :4200       │ ◄───────────────── │   :8080          │ ◄──────── │            │
└──────────────┘      JSON          └──────────────────┘           └────────────┘
```

- **Controller → Service → Repository**: padrão MVC em camadas
- **Reactive Forms**: formulários reativos no Angular com validação
- **HttpClient + RxJS**: comunicação assíncrona com a API