import { UserEntity } from '@modules/user/domain/entities/user.entitiy';
import { Observable } from 'rxjs';

export abstract class PliPRepository {
  abstract createDataBaseUser(user: UserEntity): Observable<UserEntity>;
  abstract validateEmailAndPhoneNumber(
    email: string,
    phoneNumber: string,
  ): Observable<boolean>;

  abstract getUserByDocumentNumber(documentNumber: string): Observable<boolean>;
}
