import { envs } from '@config/*';
import { LoggerRepositoryPort } from '@libs/logger/ports/logger.repository.port';
import { LoggerAdapter } from '@libs/logger/providers/logger.adaPter';
import { PliPRepository } from '@modules/user/application/ports/plip.repository';
import { UserEntity } from '@modules/user/domain/entities/user.entitiy';
import { HttpService } from '@nestjs/axios';
import { Inject, Injectable } from '@nestjs/common';
import { map, Observable } from 'rxjs';

@Injectable()
export class PliPRepositoryImpl implements PliPRepository {
  constructor(
    private readonly httpService: HttpService,
    @Inject(LoggerRepositoryPort)
    private readonly logger: LoggerAdapter,
  ) {
    this.logger.setContext(this.constructor.name);
  }
  createDataBaseUser(user: UserEntity): Observable<UserEntity> {
    return this.httpService
      .post<UserEntity>(`${envs.gatewayUrl}/regusterUser`, user, {
        headers: {
          'Content-Type': 'application/json',
        },
      })
      .pipe(map((response) => response.data));
  }

  validateEmailAndPhoneNumber(
    email: string,
    phoneNumber: string,
  ): Observable<boolean> {
    return this.httpService
      .get<boolean>(`${envs.gatewayUrl}/validateEmailAndPhoneNumber`, {
        params: { email, phoneNumber },
      })
      .pipe(map((response) => response.data));
  }
  getUserByDocumentNumber(documentNumber: string): Observable<boolean> {
    return this.httpService
      .get<boolean>(`${envs.gatewayUrl}/validateDocumentNumber`, {
        params: { documentNumber },
      })
      .pipe(map((response) => response.data));
  }
}
