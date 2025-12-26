# 🚦 Sistema de Radar de Fiscalização Eletrônica

Sistema desenvolvido como **projeto de treinamento** com o objetivo de gerenciar **equipamentos de fiscalização eletrônica (radares)** e **analisar dados de passagens de veículos (fluxos)**.

O projeto é dividido em **backend** e **frontend**, utilizando tecnologias amplamente usadas no mercado.

---

## 🧠 Objetivo do Sistema

Construir uma aplicação web que permita:

- Gerenciar equipamentos de fiscalização eletrônica
- Pesquisar e analisar fluxos de veículos
- Controlar acesso de usuários através de autenticação com JWT

---

## 🛠️ Tecnologias Utilizadas

### 🔙 Backend
- Node.js
- Express
- Sequelize (ORM)
- MySQL
- JWT (JSON Web Token)
- Sequelize CLI / sequelize-auto

### 🔜 Frontend
- Angular
- TypeScript
- HTML / CSS

---

## 🔐 Funcionalidades

### 1️⃣ Autenticação de Usuário
- Login com usuário e senha
- Apenas usuários **cadastrados e ativos** podem acessar o sistema
- Autenticação baseada em **JWT**

---

### 2️⃣ Gerenciamento de Equipamentos (CRUD)

#### 🔍 Pesquisar Equipamentos
- Listar todos os equipamentos
- Filtros disponíveis:
  - Código
  - Faixa
  - Ativo
  - Integrador

#### ➕ Cadastrar Equipamento
- Cadastro de novos equipamentos de fiscalização

#### ✏️ Atualizar / ❌ Excluir Equipamento
- Atualização de dados de equipamentos existentes
- Exclusão com **alerta de confirmação** para proteção contra exclusões acidentais
- Um equipamento não pode ser excluído sem confirmação

---

### 3️⃣ Pesquisa de Fluxos
Pesquisa de passagens de veículos com os seguintes filtros:

- Intervalo de datas
- Intervalo de horas
- Código do equipamento
- Faixa do equipamento
- Placa do veículo

📌 **Regra importante:**  
É obrigatório informar **pelo menos um filtro**.

📊 O resultado da pesquisa é limitado a **30 registros**, por simplificação (sem paginação obrigatória).

---

### 4️⃣ Análise de Fluxos
- Tela com **tabela de quantidade de fluxos por equipamento**
- Filtro opcional:
  - Intervalo de datas
- Funcionamento:
  - Sem filtro → total geral de fluxos por equipamento
  - Com filtro → total de fluxos por equipamento no período informado

---

## 🗄️ Banco de Dados

- Banco de dados: **MySQL**
- Modelo ER fornecido para visualização no **MySQL Workbench**

### 📥 Dados iniciais importados:
- Integradores (`integrador.csv`)
- Municípios (`municipio.csv`)
- Equipamentos (`equipamento.csv`)
- Fluxos (`fluxo.sql`)

📌 Os arquivos `.csv` são importados diretamente nas tabelas  
📌 O script `.sql` deve ser executado conectado ao banco

---

## 📁 Estrutura do Projeto

```plaintext
Sistema-de-Radar/
├── radar-backend/        # API Node.js + Express + Sequelize
│   ├── config/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   └── server.js
│
├── radar-frontend/       # Aplicação Angular
│   ├── src/
│   └── angular.json
│
├── database/             # Scripts e arquivos de carga inicial
│
└── README.md

▶️ Como Executar o Projeto
🔹 Backend

cd radar-backend
npm install
npm start

A API será iniciada, geralmente, em:

http://localhost:3000

🔹 Frontend

cd radar-frontend
npm install
ng serve

A aplicação estará disponível em:

http://localhost:4200

📌 Observações Importantes

    O frontend consome a API REST do backend

    O backend utiliza Sequelize conectado a um banco MySQL já existente

    Os models foram gerados a partir do banco usando sequelize-auto

    O sistema segue as regras definidas no documento de treinamento

👩‍💻 Autora

Letícia Rocha
