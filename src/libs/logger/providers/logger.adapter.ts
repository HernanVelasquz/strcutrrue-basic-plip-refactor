import { ConsoleLogger, Injectable, Scope } from '@nestjs/common';
import { LoggerRepositoryPort } from '../ports/logger.repository.port';

@Injectable({
  scope: Scope.TRANSIENT,
})
export class LoggerAdapter
  extends ConsoleLogger
  implements LoggerRepositoryPort
{
  constructor() {
    super();
    const logLevels: Array<
      'log' | 'warn' | 'error' | 'debug' | 'verbose' | 'fatal'
    > = ['log', 'warn', 'error', 'debug', 'verbose'];
    this.setLogLevels(logLevels);
  }
}
