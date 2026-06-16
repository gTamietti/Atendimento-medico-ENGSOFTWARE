# Agenda Médica — Engenharia de Software II

Sistema web de agendamento para profissionais de saúde (médicos, psicólogos e fisioterapeutas), com geração automática de links de videoconferência via Jitsi Meet.

## Acesso em Produção

| Serviço | URL |
|---------|-----|
| Frontend | https://agenda-frontend-xxxx.onrender.com *(substituir pela URL real)* |
| Backend API | https://agenda-backend-e94p.onrender.com |

> **Nota:** A instância gratuita do Render hiberna após inatividade. A primeira requisição pode demorar até 60 segundos.

---

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Backend | Java 17 + Spring Boot 3.2 + JPA/Hibernate + Lombok |
| Frontend | React 18 + React Router 6 + Axios |
| Banco de Dados | PostgreSQL 15 (produção) / H2 (testes) |
| Testes | JUnit 5 + Mockito + Spring Boot Test + Jest |
| Containers | Docker + Docker Compose |
| CI/CD | GitHub Actions |
| Deploy | Render (Blueprint) |

---

## Arquitetura

```
┌─────────────────┐        ┌──────────────────────┐        ┌────────────────┐
│  React 18       │  HTTP  │  Spring Boot 3.2      │  JPA   │  PostgreSQL 15 │
│  (Static Site)  │ ──────▶│  (Web Service)        │ ──────▶│  (Database)    │
│  porta 3000     │        │  porta 8080           │        │                │
└─────────────────┘        └──────────────────────┘        └────────────────┘
```

---

## Entidades

### ProfissionalSaude
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Long | Identificador único |
| nome | String | Nome completo (obrigatório) |
| telefone | String | Telefone de contato |
| endereco | String | Endereço |
| categoria | Enum | MEDICO, PSICOLOGO, FISIOTERAPEUTA |
| criadoEm | LocalDateTime | Data de cadastro |

### Atendimento
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Long | Identificador único |
| titulo | String | Título do atendimento (obrigatório) |
| data | LocalDate | Data do atendimento (obrigatório) |
| horario | LocalTime | Horário (obrigatório) |
| linkVideoConferencia | String | Link Jitsi gerado automaticamente |
| profissionalSaude | FK | Profissional responsável (obrigatório) |
| criadoEm | LocalDateTime | Data de criação |

### Receita
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Long | Identificador único |
| tipo | Enum | REMEDIO, ATIVIDADE_FISICA, ATIVIDADE_MENTAL |
| descricao | String | Descrição da receita |
| conteudo | String | Detalhes / posologia |
| atendimento | FK | Atendimento vinculado |

### ExameLaboratorio
| Campo | Tipo | Descrição |
|-------|------|-----------|
| id | Long | Identificador único |
| descricao | String | Nome / descrição do exame |
| posologia | String | Instruções de preparo |
| atendimento | FK | Atendimento vinculado |

---

## Endpoints da API

### Profissionais de Saúde — `/api/profissionais`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/profissionais` | Listar todos (ordenado por nome) |
| GET | `/api/profissionais/{id}` | Buscar por ID |
| GET | `/api/profissionais/buscar?nome=X` | Buscar por nome (contém, ignora case) |
| GET | `/api/profissionais/categoria/{cat}` | Filtrar por categoria |
| POST | `/api/profissionais` | Criar profissional |
| PUT | `/api/profissionais/{id}` | Atualizar profissional |
| DELETE | `/api/profissionais/{id}` | Remover profissional |

### Atendimentos — `/api/atendimentos`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/atendimentos` | Listar todos (ordenado por data/horário) |
| GET | `/api/atendimentos/{id}` | Buscar por ID |
| POST | `/api/atendimentos` | Criar (gera link Jitsi automaticamente) |
| PUT | `/api/atendimentos/{id}` | Atualizar |
| DELETE | `/api/atendimentos/{id}` | Remover |

### Receitas — `/api/receitas`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/receitas/atendimento/{id}` | Listar receitas de um atendimento |
| POST | `/api/receitas` | Criar receita |
| DELETE | `/api/receitas/{id}` | Remover receita |

### Exames — `/api/exames`

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| GET | `/api/exames/atendimento/{id}` | Listar exames de um atendimento |
| POST | `/api/exames` | Criar exame |
| DELETE | `/api/exames/{id}` | Remover exame |

---

## Como Executar Localmente (Docker)

### Pré-requisitos
- Docker Desktop instalado e em execução

### Subir todos os serviços

```bash
docker-compose up -d
```

| Serviço | URL local |
|---------|-----------|
| Frontend | http://localhost:3000 |
| Backend API | http://localhost:8080 |
| PostgreSQL | localhost:5432 |

### Parar os serviços

```bash
docker-compose down
```

---

## Como Executar os Testes

### Backend (JUnit 5 + Mockito + Spring Boot Test)

```bash
cd backend

# Todos os testes
mvn test

# Apenas testes unitários
mvn test -Dtest="*ControllerTest"

# Apenas testes de integração
mvn test -Dtest="IntegracaoTest"

# Relatório de cobertura JaCoCo
mvn verify
# Relatório gerado em: backend/target/site/jacoco/index.html
```

### Frontend (Jest + Testing Library)

```bash
cd frontend
npm test -- --coverage --watchAll=false
```

---

## CI/CD (GitHub Actions)

O pipeline roda automaticamente a cada push ou PR para `main`:

| Job | O que faz |
|-----|-----------|
| `test-backend` | Testes unitários + integração + cobertura JaCoCo (com PostgreSQL real) |
| `test-frontend` | Testes Jest + build de produção |
| `acceptance-tests` | Sobe Docker Compose e valida que API e frontend respondem |

---

## Deploy no Render

O arquivo `render.yaml` na raiz do projeto define toda a infraestrutura:

1. Fazer push na branch `main`
2. No Render: **New → Blueprint** → selecionar este repositório
3. O Render cria automaticamente:
   - `agenda-db` — banco PostgreSQL
   - `agenda-backend` — Web Service (Spring Boot via Docker)
   - `agenda-frontend` — Static Site (React)
4. Configurar variável de ambiente no `agenda-frontend`:
   - `REACT_APP_API_URL` = URL do `agenda-backend`

---

## Estrutura do Projeto

```
Atendimento-medico-ENGSOFTWARE/
├── backend/
│   ├── src/main/java/com/agenda/
│   │   ├── controller/        # ProfissionalSaude, Atendimento, Receita, Exame
│   │   ├── model/             # Entidades JPA + Enums
│   │   ├── repository/        # Spring Data JPA repositories
│   │   └── AgendaApplication.java
│   ├── src/test/java/com/agenda/
│   │   ├── ProfissionalSaudeControllerTest.java
│   │   ├── AtendimentoControllerTest.java
│   │   └── IntegracaoTest.java
│   ├── Dockerfile
│   └── pom.xml
├── frontend/
│   ├── src/
│   │   ├── components/        # ProfissionalList/Form, AtendimentoList/Form, ReceitaSection, ExameSection
│   │   ├── services/api.js    # Axios com resolução automática de URL
│   │   └── App.js
│   ├── Dockerfile
│   └── package.json
├── .github/workflows/ci-cd.yml
├── docker-compose.yml
├── render.yaml
└── README.md
```

---

## Autores

- **Gabriel Tamietti** — gTamietti
- **Enzo Bolonha** - EnzoBolonha
