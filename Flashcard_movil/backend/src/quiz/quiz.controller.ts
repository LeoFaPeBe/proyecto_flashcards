import { Body, Controller, Delete, Get, Param, Post, Put, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { QuizService } from './quiz.service';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { UpdateQuizDto } from './dto/update-quiz.dto';

@UseGuards(JwtAuthGuard)
@Controller('quiz')
export class QuizController {
  constructor(private readonly quizService: QuizService) {}

  @Post()
  crear(@Body() dto: CreateQuizDto) {
    return this.quizService.crear(dto);
  }

  @Get('by-user')
  listar(@Query('usuarioId') usuarioId: string) {
    return this.quizService.listarPorUsuario(Number(usuarioId));
  }

  @Get('search')
  buscar(@Query('q') q: string, @Query('usuarioId') usuarioId: string) {
    return this.quizService.buscar(q || '', Number(usuarioId));
  }

  @Get(':documentoId')
  obtener(@Param('documentoId') documentoId: string, @Query('usuarioId') usuarioId: string) {
    return this.quizService.obtener(Number(documentoId), Number(usuarioId));
  }

  @Put()
  actualizar(@Body() dto: UpdateQuizDto) {
    return this.quizService.actualizar(dto);
  }

  @Delete(':documentoId')
  eliminar(@Param('documentoId') documentoId: string, @Query('usuarioId') usuarioId: string) {
    return this.quizService.eliminar(Number(documentoId), Number(usuarioId));
  }
}
