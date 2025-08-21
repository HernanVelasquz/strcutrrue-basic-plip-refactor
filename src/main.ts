import helmet from 'helmet';
import { useContainer } from 'class-validator';

import { NestApplication, NestFactory } from '@nestjs/core';
import { FastifyAdapter } from '@nestjs/platform-fastify';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule } from '@nestjs/swagger';

import { envs, OpenApi } from '@config/index';
import { AppModule } from './app.module';

async function main() {
  const app = await NestFactory.create<NestApplication>(
    AppModule,
    new FastifyAdapter(),
  );

  app.use(helmet());
  app.useGlobalPipes(new ValidationPipe());
  const appModuleRef = app.select(AppModule);
  if (!appModuleRef) {
    throw new Error(
      'AppModule could not be selected from the application context.',
    );
  }

  useContainer(appModuleRef, { fallbackOnErrors: true });

  const swaggerDocument = OpenApi.swaggerConfig(app);
  // swaggerDocument.paths =
  SwaggerModule.setup('apidoc', app, swaggerDocument, {
    jsonDocumentUrl: '/apidoc.json',
    yamlDocumentUrl: '/apidoc.yaml',
  });

  await app.listen(envs.port, '0.0.0.0');
}

main();
