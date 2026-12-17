<h1 align="center">
  AutoFlow 
</h1>

<p align="center">
  Trabalho de Conclusão de Curso (Sistemas de Informação) — aplicação full-stack para criar, visualizar e executar fluxogramas de processos de negócio e de Recursos Humanos (RH) de forma visual e interativa.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React"/>
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js"/>
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express.js"/>
  <img src="https://img.shields.io/badge/Sequelize-52B0E7?style=for-the-badge&logo=sequelize&logoColor=white" alt="Sequelize"/>
  <img src="https://img.shields.io/badge/PostgreSQL-4169E1?style=for-the-badge&logo=postgresql&logoColor=white" alt="PostgreSQL"/>
</p>
## ✨ Features Principais

-   🎨 **Editor Visual Drag-and-Drop:** Crie fluxogramas de forma intuitiva com nós customizados.
-   ▶️ **Motor de Execução Interativo:** Execute processos passo a passo, com pausas para intervenção manual.
-   🔐 **Autenticação e Autorização:** Sistema seguro de usuários com tokens JWT e papéis (Admin/User).
-   🖼️ **Dashboard com Miniaturas:** Visualize todos os seus fluxogramas com thumbnails geradas automaticamente.
-   👥 **Gerenciamento de Usuários:** Painel de administrador para gerenciar todos os usuários da plataforma.
-   🧩 **Nós Customizados:** Biblioteca de nós para tarefas de RH, comunicação e processos gerais.
-   🌗 **Tema Claro e Escuro:** Interface adaptável para a preferência do usuário.

## 📸 Screenshots

> Telas capturadas com dados fictícios de demonstração.

### Editor de fluxogramas
![Editor de fluxogramas](docs/screenshots/editor.png)

### Dashboard
![Dashboard com miniaturas](docs/screenshots/dashboard.png)

### Gerenciamento de usuários
![Gerenciamento de usuários](docs/screenshots/usuarios.png)

### Login
![Tela de login](docs/screenshots/login.png)

## 🛠️ Tech Stack

| Categoria      | Tecnologia                                                                    |
| -------------- | ----------------------------------------------------------------------------- |
| **Frontend** | [React](https://react.dev/), [Vite](https://vitejs.dev/), [React Router](https://reactrouter.com/), [React Flow](https://reactflow.dev/), [Axios](https://axios-http.com/) |
| **Backend** | [Node.js](https://nodejs.org/), [Express.js](https://expressjs.com/), [Sequelize](https://sequelize.org/), [JWT](https://jwt.io/), [BcryptJS](https://github.com/dcodeIO/bcrypt.js), [Nodemailer](https://nodemailer.com/) |
| **Banco de Dados** | [PostgreSQL](https://www.postgresql.org/)                                   |

## 🚀 Como Executar o Projeto Localmente

Siga os passos abaixo para configurar e rodar a aplicação no seu ambiente de desenvolvimento.

### Pré-requisitos

-   **Node.js** (v18+)
-   **npm** ou **yarn**
-   Uma instância do **PostgreSQL** ativa.

### 1. Backend

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/lucsbotelho/tcc-autoflow.git
    cd tcc-autoflow/backend
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Configure as Variáveis de Ambiente:**
    Crie um arquivo `.env` na pasta `backend` e preencha com suas credenciais:
    ```env
    # String de conexão do seu banco de dados PostgreSQL
    DATABASE_URL="postgresql://<usuario>:<senha>@localhost:5432/<nome_do_banco>"

    # Chave secreta para gerar os tokens JWT
    JWT_SECRET="<troque-por-uma-chave-secreta-longa-e-aleatoria>"

    # Porta do servidor
    PORT=5000
    ```

4.  **Sincronize o Banco de Dados (Apenas na primeira vez):**
    ⚠️ **Atenção:** Este passo apagará seus dados.
    - No arquivo `backend/server.js`, altere a linha `sequelize.sync({ force: false })` para `true`.
    - Rode o servidor uma vez.
    - Pare o servidor e volte a linha para `{ force: false }`.

5.  **Inicie o Servidor:**
    ```bash
    node server.js
    ```

### 2. Frontend

1.  **Volte para a raiz do repositório, onde fica o frontend (em outro terminal):**
    ```bash
    cd ..
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Inicie o Cliente:**
    ```bash
    npm run dev
    ```
    A aplicação estará disponível em `http://localhost:5173`.

## 📜 Scripts Disponíveis

-   **Backend:** `node server.js` - Inicia o servidor backend.
-   **Frontend:** `npm run dev` - Roda a aplicação em modo de desenvolvimento.

## 🔮 Próximos Passos e Melhorias

-   [ ] Salvar a posição e o zoom (viewport) do editor.

