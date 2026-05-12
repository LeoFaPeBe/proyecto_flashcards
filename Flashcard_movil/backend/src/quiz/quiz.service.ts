import { Injectable, BadRequestException, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { UpdateQuizDto } from './dto/update-quiz.dto';

@Injectable()
export class QuizService {
  constructor(private prisma: PrismaService) {}

  async crear(dto: CreateQuizDto) {
    if (dto.tipo !== 'Quiz') dto.tipo = 'Quiz';
    if (dto.preguntas.length !== dto.cantidadPreguntas) {
      throw new BadRequestException('La cantidad de preguntas no coincide.');
    }
    for (const q of dto.preguntas) {
      const values = Object.values(q.opciones || {});
      if (values.length !== 4 || values.some((v) => !v || v.trim() === '')) {
        throw new BadRequestException('Cada pregunta debe tener 4 opciones completas.');
      }
    }

    const documento = await this.prisma.documento.create({
      data: {
        usuarioId: dto.usuarioId,
        nombre: dto.materia,
        tipo: `QUIZ:${dto.tiempoPorPregunta}`,
      },
    });

    await this.prisma.flashcard.createMany({
      data: dto.preguntas.map((p) => ({
        documentoId: documento.id,
        pregunta: p.enunciado,
        respuesta: p.correcta,
        tema: JSON.stringify(p.opciones),
      })),
    });

    const count = await this.prisma.flashcard.count({ where: { documentoId: documento.id } });

    return {
      created: true,
      documentoId: documento.id,
      materia: documento.nombre,
      tipo: 'Quiz',
      tiempoPorPregunta: dto.tiempoPorPregunta,
      cantidadPreguntas: count,
    };
  }

  async listarPorUsuario(usuarioId: number) {
    const documentos = await this.prisma.documento.findMany({
      where: { usuarioId, tipo: { startsWith: 'QUIZ:' } },
      orderBy: { fechaCarga: 'desc' },
    });

    const items = [] as Array<{
      documentoId: number;
      materia: string;
      tipo: 'Quiz';
      cantidadPreguntas: number;
      tiempoPorPregunta: number;
      fecha: string;
    }>;

    for (const d of documentos) {
      const count = await this.prisma.flashcard.count({ where: { documentoId: d.id } });
      const tiempo = Number(d.tipo.split(':')[1]) || 30;
      items.push({ documentoId: d.id, materia: d.nombre, tipo: 'Quiz', cantidadPreguntas: count, tiempoPorPregunta: tiempo, fecha: d.fechaCarga.toISOString() });
    }
    return items;
  }

  async buscar(q: string, solicitanteId: number) {
    const term = (q || '').trim();
    const whereName = term
      ? { nombre: { contains: term, mode: 'insensitive' as const } }
      : {};

    const documentos = await this.prisma.documento.findMany({
      where: {
        tipo: { startsWith: 'QUIZ:' },
        AND: [ whereName ],
        OR: [
          { publico: true },
          { usuarioId: solicitanteId },
        ],
      },
      orderBy: { fechaCarga: 'desc' },
      include: { usuario: true },
    });

    const items: Array<{
      documentoId: number;
      materia: string;
      tipo: 'Quiz';
      cantidadPreguntas: number;
      tiempoPorPregunta: number;
      fecha: string;
      creadorNombre: string;
      creadorId: number;
      isOwner: boolean;
    }> = [];

    for (const d of documentos) {
      const count = await this.prisma.flashcard.count({ where: { documentoId: d.id } });
      const tiempo = Number(d.tipo.split(':')[1]) || 30;
      items.push({
        documentoId: d.id,
        materia: d.nombre,
        tipo: 'Quiz',
        cantidadPreguntas: count,
        tiempoPorPregunta: tiempo,
        fecha: d.fechaCarga.toISOString(),
        creadorNombre: d.usuario.nombre,
        creadorId: d.usuarioId,
        isOwner: d.usuarioId === solicitanteId,
      });
    }
    return items;
  }

  async obtener(documentoId: number, usuarioId: number) {
    const doc = await this.prisma.documento.findFirst({ where: { id: documentoId, OR: [ { usuarioId }, { publico: true } ], tipo: { startsWith: 'QUIZ:' } } });
    if (!doc) throw new NotFoundException('Quiz no encontrado');
    const tiempoPorPregunta = Number(doc.tipo.split(':')[1]) || 30;
    const fcs = await this.prisma.flashcard.findMany({ where: { documentoId } });
    return {
      documentoId,
      materia: doc.nombre,
      tipo: 'Quiz' as const,
      tiempoPorPregunta,
      preguntas: fcs.map((f) => ({
        id: f.id,
        enunciado: f.pregunta,
        opciones: JSON.parse(f.tema || '{}'),
        correcta: f.respuesta as 'A'|'B'|'C'|'D',
      })),
    };
  }

  async actualizar(dto: UpdateQuizDto) {
    if (!Number.isFinite(dto.documentoId as any) || !Number.isFinite(dto.usuarioId as any)) {
      throw new BadRequestException('documentoId/usuarioId inválidos');
    }
    try {
      const doc = await this.prisma.documento.findFirst({ where: { id: dto.documentoId } });
      if (!doc) throw new NotFoundException('Quiz no encontrado');
      if (doc.usuarioId !== dto.usuarioId) throw new ForbiddenException('No autorizado');
      if (!dto.preguntas || dto.preguntas.length !== dto.cantidadPreguntas)
        throw new BadRequestException('La cantidad de preguntas no coincide.');
      for (const q of dto.preguntas) {
        const values = Object.values(q.opciones || {});
        if (values.length !== 4 || values.some((v) => !v || String(v).trim() === '')) {
          throw new BadRequestException('Cada pregunta debe tener 4 opciones completas.');
        }
      }

      await this.prisma.$transaction(async (tx) => {
        await tx.documento.update({
          where: { id: doc.id },
          data: { nombre: dto.materia, tipo: `QUIZ:${dto.tiempoPorPregunta}` },
        });
        // Eliminar progreso asociado a las flashcards antes de borrarlas
        const prev = await tx.flashcard.findMany({ where: { documentoId: doc.id }, select: { id: true } });
        if (prev.length > 0) {
          await tx.progreso.deleteMany({ where: { flashcardId: { in: prev.map((p) => p.id) } } });
        }
        await tx.flashcard.deleteMany({ where: { documentoId: doc.id } });
        await tx.flashcard.createMany({
          data: dto.preguntas.map((p) => ({
            documentoId: doc.id,
            pregunta: p.enunciado,
            respuesta: p.correcta,
            tema: JSON.stringify(p.opciones),
          })),
        });
      });
      return { updated: true, documentoId: dto.documentoId };
    } catch (err: any) {
      // Log para depuración y convertir a 400 cuando sea error de Prisma
      // eslint-disable-next-line no-console
      console.error('Actualizar quiz error:', err?.code || err?.message || err);
      if (err?.code) {
        throw new BadRequestException(`Error de datos (${err.code})`);
      }
      throw err;
    }
  }

  async eliminar(documentoId: number, usuarioId: number) {
    const doc = await this.prisma.documento.findFirst({ where: { id: documentoId } });
    if (!doc) throw new NotFoundException('Quiz no encontrado');
    if (doc.usuarioId !== usuarioId) throw new ForbiddenException('No autorizado');
    await this.prisma.$transaction(async (tx) => {
      const prev = await tx.flashcard.findMany({ where: { documentoId }, select: { id: true } });
      if (prev.length > 0) {
        await tx.progreso.deleteMany({ where: { flashcardId: { in: prev.map((p) => p.id) } } });
      }
      await tx.flashcard.deleteMany({ where: { documentoId } });
      await tx.documento.delete({ where: { id: documentoId } });
    });
    return { deleted: true };
  }
}
