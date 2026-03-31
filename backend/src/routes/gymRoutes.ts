import { FastifyInstance } from 'fastify';
import { getCapacity, bookSlot } from '../services/gymService';

export async function gymRoutes(app: FastifyInstance) {
  
  app.get('/gyms/:id/capacity', async () => {
    return { capacity: getCapacity() };
  });

  app.post('/gyms/:id/book', async () => {
    const success = bookSlot();

    if (!success) {
      return { error: 'Gym is full' };
    }

    return { message: 'Booking successful' };
  });
}