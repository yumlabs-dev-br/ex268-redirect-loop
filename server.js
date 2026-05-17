const express = require('express');
const app = express();

// BUG: redirect loop quando atrás de proxy HTTPS
// O proxy já entrega HTTPS ao cliente, mas internamente usa HTTP
// Este servidor redireciona toda req HTTP -> HTTPS sem checar X-Forwarded-Proto
app.use((req, res, next) => {
  if (req.protocol === 'http') {
    // BUG: sempre redireciona porque req.protocol é sempre 'http' atrás de proxy
    return res.redirect(301, 'https://' + req.headers.host + req.url);
  }
  next();
});

app.get('/', (req, res) => {
  res.json({ mensagem: 'API funcionando' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3000);
