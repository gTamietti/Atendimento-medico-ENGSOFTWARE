# Agenda Médica — ES II

Sistema de agendamento para profissionais de saúde (médicos, psicólogos e fisioterapeutas).

## Tecnologias

| Camada | Tecnologia |
|--------|-----------|
| Backend | Java 17 + Spring Boot 3.2 |
| Frontend | React 18 + React Router 6 |
| Banco de Dados | PostgreSQL 15 |
| Deploy | Render (free tier) |
| Containers | Docker + Docker Compose |

## Entidades

- **ProfissionalSaude**: id, nome, telefone, endereço, categoria (MEDICO/PSICOLOGO/FISIOTERAPEUTA)
- **Atendimento**: id, título, data, horário, link de videoconferência (Jitsi, gerado automaticamente), profissional vinculado
- **Receita**: id, tipo (REMEDIO/ATIVIDADE_FISICA/ATIVIDADE_MENTAL), descrição, conteúdo, atendimento vinculado
- **ExameLaboratorio**: id, descrição, posologia, atendimento vinculado

## Como Executar (local com Docker)

```bash
docker-compose up -d
# Backend: http://localhost:8080
# Frontend: http://localhost:3000
```

## Como Executar Testes

```bash
cd backend
mvn test
```

## Deploy (Render)

1. Fazer push na branch `main`
2. No Render: New → Blueprint → apontar este repositório
3. O Render cria banco + backend + frontend automaticamente
