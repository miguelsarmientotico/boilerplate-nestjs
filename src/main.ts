import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
    }),
  );

  app.setGlobalPrefix(process.env.PREFIX ?? '');
  const config = new DocumentBuilder()
    .setTitle('Posgrado')
    .setDescription('Posgrado API')
    .setVersion('1.0')
    .addTag('posgrado')
    .build();

  const documentFactory = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup(`${process.env.PREFIX}/swagger-ui`, app, documentFactory, {
    jsonDocumentUrl: `${process.env.PREFIX}/swagger-ui/json`,
  });

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
