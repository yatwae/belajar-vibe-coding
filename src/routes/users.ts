import { Elysia, t } from 'elysia';
import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';

export const userRoutes = new Elysia({ prefix: '/users' })
  // Get all users
  .get('/', async () => {
    return await db.select().from(users);
  })

  // Get user by ID
  .get('/:id', async ({ params: { id }, set }) => {
    const result = await db.select().from(users).where(eq(users.id, id));
    if (result.length === 0) {
      set.status = 404;
      return { message: 'User tidak ditemukan' };
    }
    return result[0];
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
  })

  // Create new user
  .post('/', async ({ body, set }) => {
    try {
      const result = await db.insert(users).values({
        name: body.name,
        email: body.email,
      });
      const insertId = (result[0] as any).insertId;
      return { success: true, id: insertId };
    } catch (e: any) {
      set.status = 400;
      return { message: e.message };
    }
  }, {
    body: t.Object({
      name: t.String({ minLength: 1 }),
      email: t.String({ format: 'email' }),
    }),
  })

  // Update user by ID
  .put('/:id', async ({ params: { id }, body, set }) => {
    try {
      const result = await db.update(users)
        .set({
          name: body.name,
          email: body.email,
        })
        .where(eq(users.id, id));
        
      const affectedRows = (result[0] as any).affectedRows;
      if (affectedRows === 0) {
        set.status = 404;
        return { message: 'User tidak ditemukan' };
      }
      return { success: true };
    } catch (e: any) {
      set.status = 400;
      return { message: e.message };
    }
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
    body: t.Object({
      name: t.Optional(t.String({ minLength: 1 })),
      email: t.Optional(t.String({ format: 'email' })),
    }),
  })

  // Delete user by ID
  .delete('/:id', async ({ params: { id }, set }) => {
    try {
      const result = await db.delete(users).where(eq(users.id, id));
      const affectedRows = (result[0] as any).affectedRows;
      if (affectedRows === 0) {
        set.status = 404;
        return { message: 'User tidak ditemukan' };
      }
      return { success: true };
    } catch (e: any) {
      set.status = 400;
      return { message: e.message };
    }
  }, {
    params: t.Object({
      id: t.Numeric(),
    }),
  });
