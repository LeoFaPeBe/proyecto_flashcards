import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module';
import { UsuarioModule } from './user/user.module';
import { DocumentoModule } from './document/document.module';
import { FlashcardModule } from './flashcard/flashcard.module';
import { ProgresoModule } from './progress/progress.module';
import { HealthModule } from './health/health.module';
import { AppController } from './app.controller';
import { QuizModule } from './quiz/quiz.module';

@Module({
  imports: [
    ConfigModule.forRoot(),
    PrismaModule,
    UsuarioModule,
    DocumentoModule,
    FlashcardModule,
    ProgresoModule,
    HealthModule,
    QuizModule,
  ],
  controllers: [AppController],
})
export class AppModule {}
