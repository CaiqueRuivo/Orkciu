// Singleton do PrismaClient — em desenvolvimento o Next.js recarrega módulos a
// cada mudança, o que criaria um novo client (e novas conexões) a cada hot
// reload. Guardamos a instância no `global` para reaproveitá-la.
//
// No Prisma 7 a connection string não fica mais no schema: o client recebe um
// driver adapter explícito (aqui, `@prisma/adapter-pg` para Postgres).

import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';

const globalParaPrisma = global as unknown as { prisma?: PrismaClient };

function criarClient(): PrismaClient {
  const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
  return new PrismaClient({ adapter });
}

export const prisma = globalParaPrisma.prisma ?? criarClient();

if (process.env.NODE_ENV !== 'production') {
  globalParaPrisma.prisma = prisma;
}
