import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const PORT = Number(process.env.PORT)
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({   // dto faylidagi validatsiya ishlashi uchun useGlobalPipes konfiguratsiyasi
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }));

  app.enableCors();   // Backend va Frontendni ulash uchun muhim bo'lgan Cors

  const configSwagger = new DocumentBuilder()   // Swagger konfiguratsiyasi
    .setTitle('Cats example')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, configSwagger);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(PORT, () => console.log("Server running on port", PORT));
}
bootstrap();
