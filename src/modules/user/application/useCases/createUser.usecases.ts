import { UseCaseInterfaces } from '@common/usecases/usecases.interfaces';
import { UserEntity } from '@modules/user/domain/entities/user.entitiy';
import { Injectable } from '@nestjs/common';
import { CreateUserCommand } from '../commands/create-user.command';

@Injectable()
export class CreateUserUseCase
  implements UseCaseInterfaces<CreateUserCommand, UserEntity>
{
  async execute(user: CreateUserCommand, options?: any): Promise<UserEntity> {}
}
