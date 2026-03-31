import Fastify from 'fastify';
import { gymRoutes } from './routes/gymRoutes';

const app = Fastify();

app.register(gymRoutes);

app.get('/', async () => {
  return { message: 'API running' };
});

app.listen({ port: 3000 }, () => {
  console.log('Server running on http://localhost:3000');
});