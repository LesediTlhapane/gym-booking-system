import { FastifyInstance, FastifyRequest } from 'fastify';
import { getCapacity, bookSlot, resetGym } from '../services/gymService';

interface GymParams {
  id: string;
}

export async function gymRoutes(app: FastifyInstance) {
  app.get('/gyms/:id/capacity', async (
    request: FastifyRequest<{ Params: GymParams }>,
    reply
  ) => {
    const result = getCapacity(request.params.id);
    if (!result) return reply.status(404).send({ error: 'Gym not found' });
    return result;
  });

  app.post('/gyms/:id/book', async (
    request: FastifyRequest<{ Params: GymParams }>,
    reply
  ) => {
    const success = bookSlot(request.params.id);
    if (!success) return reply.status(409).send({ error: 'Gym is full' });
    return { message: 'Booking successful' };
  });

  app.post('/gyms/:id/reset', async (
    request: FastifyRequest<{ Params: GymParams }>,
    reply
  ) => {
    resetGym();
    return { message: 'Gym reset successfully' };
  });
}