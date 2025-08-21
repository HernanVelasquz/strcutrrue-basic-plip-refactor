export abstract class LoggerRepositoryPort {
  abstract log(message: string, stack: any): void;
  abstract warn(message: string, stack: any): void;
  abstract error(message: string, stack: any): void;
  abstract debug(message: string, stack: any): void;
  abstract verbose(message: string, stack: any): void;
}
