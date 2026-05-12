import { Controller, Post, Get, Body, Query, UseGuards } from '@nestjs/common';
import { FlashcardService } from './flashcard.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@UseGuards(JwtAuthGuard)
@Controller('flashcards')
export class FlashcardController {
  constructor(private readonly flashcardService: FlashcardService) {}

  @Post('generar')
  generar(@Body('documentoId') documentoId: number) {
    return this.flashcardService.generar(documentoId);
  }

  @Get()
  listar(@Query('documentoId') documentoId: number) {
    return this.flashcardService.listar(Number(documentoId));
  }
}
