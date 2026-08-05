import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: '*' });
  const port = process.env.PORT || 3005;
  await app.listen(port);
  console.log(`[letmecook API] Memory Operating System API running on http://localhost:${port}`);
}

bootstrap();
