import Fastify from 'fastify';
import { gymRoutes } from './routes/gymRoutes';

const app = Fastify({ logger: true });

app.register(gymRoutes);

app.get('/', async () => {
  return { message: 'API running' };
});

app.listen({ port: 3000, host: '0.0.0.0' }, (err) => {
  if (err) {
    app.log.error(err);
    process.exit(1);
  }
  console.log('Server running on http://localhost:3000');
});