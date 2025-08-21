import { Module } from '@nestjs/common';
import { PliPRepositoryImpl } from './adapters/plil.repositoryImp';
import { HttpModule } from '@nestjs/axios';
import { LoggerModule } from '@libs/logger/providers/logger.module';
import { PliPRepository } from '../application/ports/plip.repository';

@Module({
  imports: [HttpModule, LoggerModule],
  providers: [
    {
      provide: PliPRepository,
      useClass: PliPRepositoryImpl,
    },
  ],
  exports: [],
  controllers: [],
})
export class InfrastructureModule {}
