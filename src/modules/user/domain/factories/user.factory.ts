import { UserEntity } from '../entities/user.entitiy';

export class UserFactory {
  public static create(user: UserEntity): UserEntity {
    return new UserEntity(
      user.email,
      user.name,
      user.familyName,
      user.phoneNumber,
      user.documentType,
      user.documentNumber,
      user.typeAcceptationDate,
      user.typeAcceptationIp,
      user.originUser,
      user.gender,
      user.birthDate,
    );
  }
}
