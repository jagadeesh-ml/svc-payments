import express from 'express';
const app = express();

app.get('/healthz', (_req, res) => res.json({ service: 'payments', status: 'running' }));
app.get('/', (_req, res) => res.send('payments service'));

const PORT = process.env.PORT || 8080;
app.listen(PORT, '0.0.0.0', () => console.log(`payments listening on ${PORT}`));
