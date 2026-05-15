# 🖥️ Frontend — Mini-Gerenciador de Itens Sustentáveis

Single Page Application para cadastro e listagem de itens sustentáveis, desenvolvida com **Angular 21** e **Angular Material 3**.

---

## 🛠️ Tecnologias

| Tecnologia                    | Versão  |
| ----------------------------- | ------- |
| Angular                       | 21      |
| Angular Material (Material 3) | 21      |
| TypeScript                    | ~5.9    |
| RxJS                          | ~7.8    |
| Angular CLI                   | 21.2.11 |

---

## 📁 Estrutura

```
src/app/
├── components/
│   └── itens/
│       ├── itens.component.ts       # Lógica do componente (formulário + tabela)
│       ├── itens.component.html     # Template com formulário e tabela Material
│       └── itens.component.scss     # Estilos do componente
├── services/
│   └── item.service.ts             # Serviço HTTP (GET e POST para /api/itens)
├── models/
│   └── item.model.ts               # Interface Item { id?, nome, quantidade, categoria }
├── app-module.ts                    # Módulo raiz (Material, Forms, HttpClient)
├── app.ts                           # Componente raiz
├── app.html                         # Template raiz (<app-itens>)
└── app.scss                         # Estilos raiz
```

---

## ✨ Funcionalidades

- **Formulário reativo** com validação inline (Angular Reactive Forms)
  - `nome` — obrigatório, mínimo 2 caracteres
  - `quantidade` — obrigatório, mínimo 1
  - `categoria` — obrigatório, seleção via dropdown
- **Categorias disponíveis:** Reciclável · Reutilizável · Orgânico · Eletrônico · Outro
- **Tabela Material** que atualiza automaticamente após cada cadastro
- **Chips** coloridos para exibição das categorias
- **Estado vazio** com ícone quando não há itens cadastrados
- **Loading** visual durante o salvamento

---

## 🎨 Estilização

- **Angular Material 3** com tema Azure (modo claro)
- Fonte **Roboto** (300, 400, 500) via Google Fonts
- **Material Icons** (eco, label, inventory, category, add_circle, list_alt, inbox)
- Layout responsivo com flexbox e containers com `max-width`
- Efeitos de hover nas linhas da tabela

---

## 🔌 Comunicação com o Backend

O serviço `ItemService` realiza chamadas HTTP para a API REST:

| Método | Endpoint     | Descrição             |
| ------ | ------------ | --------------------- |
| GET    | `/api/itens` | Lista todos os itens  |
| POST   | `/api/itens` | Cadastra um novo item |

### Proxy de Desenvolvimento

O arquivo `proxy.conf.json` redireciona chamadas `/api/*` para o backend:

```json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true
  }
}
```

> O backend deve estar rodando em `http://localhost:8080` antes de iniciar o frontend.

---

## 🚀 Como Executar

### Pré-requisitos

- **Node.js 20+** e **npm 10+**

### Instalação e execução

```bash
npm install
npm start
```

A aplicação estará disponível em `http://localhost:4200`.

### Scripts disponíveis

| Comando          | Descrição                                |
| ---------------- | ---------------------------------------- |
| `npm start`      | Servidor de desenvolvimento (porta 4200) |
| `npm run build`  | Build de produção (`dist/`)              |
| `npm run watch`  | Build em modo watch (desenvolvimento)    |
| `npm test`       | Testes unitários com Vitest              |

---

## 🧩 Módulos Angular Material Utilizados

`MatCardModule` · `MatFormFieldModule` · `MatInputModule` · `MatSelectModule` · `MatButtonModule` · `MatIconModule` · `MatTableModule` · `MatChipsModule`

---

## 📐 Configuração

| Arquivo            | Descrição                                    |
| ------------------ | -------------------------------------------- |
| `angular.json`     | Configuração do CLI, build e dev server      |
| `proxy.conf.json`  | Proxy reverso para a API backend             |
| `tsconfig.json`    | TypeScript strict mode, ES2022               |
| `.prettierrc`      | Formatação (100 cols, single quotes, Angular parser) |

---

## 📚 Recursos Adicionais

- [Angular CLI — Referência de Comandos](https://angular.dev/tools/cli)
- [Angular Material — Componentes](https://material.angular.io/components)
- [Reactive Forms — Guia](https://angular.dev/guide/forms/reactive-forms)
