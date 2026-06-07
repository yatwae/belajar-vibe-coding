import { Elysia } from 'elysia';
import { userRoutes } from './routes/users';

const app = new Elysia()
  .get('/', () => ({
    message: 'Hello World',
    service: 'Backend API Elysia + Drizzle + Bun',
  }))
  .use(userRoutes)
  .listen(process.env.PORT || 3000);

console.log(
  `🦊 Server Elysia berjalan di http://${app.server?.hostname}:${app.server?.port}`
);
