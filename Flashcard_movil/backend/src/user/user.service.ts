import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';
import * as jwt from 'jsonwebtoken';

@Injectable()
export class UsuarioService {
  constructor(private prisma: PrismaService) {}

  async register(data: { nombre: string; email: string; password: string }) {
    const { nombre, email, password } = data;

    const existing = await this.prisma.usuario.findUnique({ where: { email } });
    if (existing) throw new ConflictException('El correo ya está registrado');

    const hashed = await bcrypt.hash(password, 10);

    const user = await this.prisma.usuario.create({
      data: { nombre, email, password: hashed },
    });

    return { created: true, userId: user.id, message: 'Usuario creado' };
  }

  async login(data: { email: string; password: string }) {
    const { email, password } = data;

    const user = await this.prisma.usuario.findUnique({ where: { email } });
    if (!user) throw new UnauthorizedException('Credenciales inválidas');

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) throw new UnauthorizedException('Credenciales inválidas');

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: '2h',
    });

    return { message: 'Inicio de sesión exitoso', token, user };
  }

  async findAll() {
    return this.prisma.usuario.findMany();
  }

  async findOne(id: number) {
    return this.prisma.usuario.findUnique({ where: { id } });
  }

  async profile(usuarioId: number) {
    const user = await this.prisma.usuario.findUnique({ where: { id: usuarioId } });
    if (!user) return null;

    // Documentos tipo QUIZ del usuario
    const documentos = await this.prisma.documento.findMany({
      where: { usuarioId, tipo: { startsWith: 'QUIZ:' } },
      orderBy: { fechaCarga: 'desc' },
      select: { id: true, nombre: true },
    });

    // Para cada documento, contamos preguntas (flashcards) y sumamos aciertos del usuario
    const quizzes: Array<{ documentoId: number; nombre: string; preguntas: number; aciertos: number }>= [];
    let totalFlashcards = 0;

    for (const d of documentos) {
      const fcs = await this.prisma.flashcard.findMany({ where: { documentoId: d.id }, select: { id: true } });
      const ids = fcs.map(f => f.id);
      const preguntas = ids.length;
      totalFlashcards += preguntas;
      let aciertos = 0;
      if (ids.length > 0) {
        const agg = await this.prisma.progreso.aggregate({
          _sum: { aciertos: true },
          where: { usuarioId, flashcardId: { in: ids } },
        });
        aciertos = agg._sum.aciertos || 0;
        // Normalizamos el puntaje a máximo preguntas (si se acumularon múltiples sesiones)
        aciertos = Math.min(aciertos, preguntas);
      }
      quizzes.push({ documentoId: d.id, nombre: d.nombre, preguntas, aciertos });
    }

    return {
      usuario: {
        id: user.id,
        nombre: user.nombre,
        email: user.email,
        fechaRegistro: user.fechaRegistro,
      },
      totalFlashcards,
      quizzes,
    };
  }
}
