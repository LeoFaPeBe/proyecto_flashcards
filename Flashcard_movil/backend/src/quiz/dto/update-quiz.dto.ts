import { IsArray, IsIn, IsInt, IsNotEmpty, IsObject, IsOptional, IsString, Max, Min, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

class QuizQuestionDtoU {
  @IsString({ message: 'El enunciado es requerido.' })
  @IsNotEmpty({ message: 'El enunciado es requerido.' })
  enunciado: string;

  @IsObject({ message: 'Las opciones son requeridas.' })
  opciones: { A: string; B: string; C: string; D: string };

  @IsIn(['A', 'B', 'C', 'D'], { message: 'La respuesta correcta debe ser A, B, C o D.' })
  correcta: 'A' | 'B' | 'C' | 'D';
}

export class UpdateQuizDto {
  @IsInt()
  documentoId: number;

  @IsInt()
  usuarioId: number;

  @IsString({ message: 'La materia es requerida.' })
  @IsNotEmpty({ message: 'La materia es requerida.' })
  materia: string;

  @IsInt({ message: 'La cantidad de preguntas debe ser numérica.' })
  @Min(1, { message: 'Debe haber al menos 1 pregunta.' })
  @Max(5, { message: 'Máximo 5 preguntas.' })
  cantidadPreguntas: number;

  @IsInt({ message: 'El tiempo por pregunta debe estar en segundos.' })
  @Min(5)
  @Max(120)
  tiempoPorPregunta: number;

  @IsArray({ message: 'Las preguntas son requeridas.' })
  @ValidateNested({ each: true })
  @Type(() => QuizQuestionDtoU)
  preguntas: QuizQuestionDtoU[];
}

