import { LoggerModule } from '@libs/logger/providers/logger.module';
import { UserModule } from '@modules/user/user.module';
import { Module } from '@nestjs/common';

const envFilPath = (() => {
  switch (process.env.NODE_ENV) {
    case 'test':
      return '.env.test';
    case 'stage':
      return '.env.stage';
    case 'prod':
      return '.env.prod';
    default:
      return '.env.local';
  }
})();

@Module({
  imports: [LoggerModule, UserModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
