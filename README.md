# Corrigir Redirect Infinito entre HTTP e HTTPS

## Objetivo

Servidor configurado incorretamente causa redirect loop: redireciona HTTP para HTTPS mas o proxy já entregou HTTPS, gerando loop. Corrija usando X-Forwarded-Proto.

## Como resolver

1. Leia os comentários `// BUG:` ou `// TODO:` no código
2. Corrija os problemas identificados
3. Teste com `npm start`
4. Faça commit e push da solução

## Teste local

```bash
npm install
npm start
```
