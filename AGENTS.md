# AGENTS.md

Implementação de um clone do [TabNews](https://www.tabnews.com.br), construída com o auxílio de agentes de IA. Projeto de estudo.

## Stack

- Next.js (App Router)
- React
- JavaScript (sem TypeScript)

## Comandos

```bash
npm run dev     # servidor de desenvolvimento
npm run build   # build de produção
npm run start   # servidor de produção (após o build)
npm run lint    # ESLint (flat config, eslint-config-next)
npm run format  # Prettier: formata os arquivos
npm run format:check  # Prettier: só verifica, sem alterar
```

## Regras para agentes

- Após alterar código, rode `npm run lint` e `npm run format` antes de concluir a tarefa.
- Não conclua com erros de lint pendentes. Se houver erro que não seja da sua alteração, avise em vez de ignorar.
- Não desative regras do ESLint (`eslint-disable`) para fazer o lint passar sem justificar.
