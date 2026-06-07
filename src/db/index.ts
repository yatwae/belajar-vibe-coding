import { drizzle } from 'drizzle-orm/mysql2';
import mysql from 'mysql2/promise';
import * as schema from './schema';

const connectionString = process.env.DATABASE_URL || 'mysql://root:password@localhost:3306/belajar_vibe_coding';

// Menggunakan connection pool agar aplikasi tetap bisa menyala meskipun MySQL sedang offline saat startup.
const poolConnection = mysql.createPool(connectionString);

export const db = drizzle(poolConnection, { schema, mode: 'default' });
