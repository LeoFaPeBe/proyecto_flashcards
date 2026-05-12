import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const email = 'demo@example.com';
  const existing = await prisma.usuario.findUnique({ where: { email } });
  const user = existing
    ? existing
    : await prisma.usuario.create({
        data: {
          nombre: 'Demo',
          email,
          password: await bcrypt.hash('demo123', 10),
        },
      });

  const existingDoc = await prisma.documento.findFirst({
    where: { usuarioId: user.id, nombre: 'Demo Doc' },
  });
  const doc = existingDoc
    ? existingDoc
    : await prisma.documento.create({
        data: { nombre: 'Demo Doc', tipo: 'texto', usuarioId: user.id },
      });

  const count = await prisma.flashcard.count({ where: { documentoId: doc.id } });
  if (count === 0) {
    const flashcards = Array.from({ length: 5 }).map((_, i) => ({
      pregunta: `Pregunta ${i + 1}`,
      respuesta: `Respuesta ${i + 1}`,
      documentoId: doc.id,
    }));
    await prisma.flashcard.createMany({ data: flashcards });
  }

  console.log('Seed complete', { user: user.email, documentoId: doc.id });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

