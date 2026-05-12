import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: false,
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );
  const corsEnv = process.env.CORS_ORIGIN;
  const origins = corsEnv
    ? corsEnv.split(',').map((o) => o.trim()).filter(Boolean)
    : undefined;
  app.enableCors({
    origin: origins && origins.length > 0 ? origins : true,
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type,Authorization',
  });

  const port = Number(process.env.PORT) || 3000;
  await app.listen(port);
  console.log('🚀 Servidor corriendo en http://localhost:3000');
}
bootstrap();
