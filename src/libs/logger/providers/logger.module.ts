import { Global, Module } from '@nestjs/common';
import { LoggerRepositoryPort } from '@libs/logger/ports/logger.repository.port';
import { LoggerAdapter } from '@libs/logger/providers/logger.adaPter';

@Global()
@Module({
  providers: [
    {
      provide: LoggerRepositoryPort,
      useClass: LoggerAdapter,
    },
  ],
  exports: [LoggerRepositoryPort],
})
export class LoggerModule {}
