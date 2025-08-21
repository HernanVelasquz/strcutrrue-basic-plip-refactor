import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

export class OpenApi {
  public static swaggerConfig(app: INestApplication) {
    const config = new DocumentBuilder()
      .addBearerAuth()
      .setTitle('PliP Allies API Basic Services')
      .setDescription(
        'Initial strcture to generate the API to disting microservices',
      )
      .setVersion('1.0')
      .build();
    return SwaggerModule.createDocument(app, config);
  }
}
