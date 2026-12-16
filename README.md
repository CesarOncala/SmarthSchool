# SmarthSchool

Projeto de estudo feito em um minicurso de Angular: um painel escolar simples para listar alunos e professores, com Angular 12, Bootstrap e ngx-bootstrap.

> 🇺🇸 English version below.

## Funcionalidades

- Menu de navegação com rotas para Dashboard, Alunos, Professores e Perfil.
- Tabela de alunos com seleção de um aluno e edição em formulário reativo (`FormBuilder` com validação de campos obrigatórios).
- Tabela de professores com visualização do professor selecionado.
- Modais com ngx-bootstrap.
- Componente de título reutilizável com `@Input`.
- Os dados de alunos e professores são fixos no código; as páginas Dashboard e Perfil ainda são apenas esqueletos.

## Tecnologias

Angular 12 · TypeScript · Bootstrap 5 · ngx-bootstrap · Reactive Forms

## Como rodar

```bash
npm install
npm start   # ng serve, em http://localhost:4200
```

---

## 🇺🇸 English

Study project from a short Angular course: a simple school panel listing students and teachers. It practices routing, reactive forms with validation, ngx-bootstrap modals and a reusable title component with `@Input`. Data is hard-coded; the Dashboard and Profile pages are placeholders. Built with Angular 12, Bootstrap 5 and ngx-bootstrap.

To run: `npm install` and `npm start`, then open http://localhost:4200.
