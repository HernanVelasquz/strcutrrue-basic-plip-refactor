import { UserEntityInterfaces } from './interfaces/userEntity.interfaces';

export class UserEntity implements UserEntityInterfaces {
  constructor(
    public readonly email: string,
    public readonly name: string,
    public readonly familyName: string,
    public readonly phoneNumber: string,
    public readonly documentType: string,
    public readonly documentNumber: string,
    public readonly typeAcceptationDate: string,
    public readonly typeAcceptationIp: string,
    public readonly originUser: string,
    public readonly gender?: string,
    public readonly birthDate?: string,
  ) {}
}
