import { Controller, Post, Get, Body, Query, UseGuards } from '@nestjs/common';
import { DocumentoService } from './document.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';



@UseGuards(JwtAuthGuard)
@Controller('documentos')
export class DocumentoController {
  constructor(private readonly documentoService: DocumentoService) {}

  @Post()
  crear(@Body() body) {
    return this.documentoService.crear(body.usuarioId, body.nombre, body.tipo);
  }

  @Get()
  listar(@Query('usuarioId') usuarioId: number) {
    return this.documentoService.listarPorUsuario(Number(usuarioId));
  }
}
