import { ICreateUserUseCase } from './create-user.usecase.contract';
import { CreateUserUseCase } from './create-user.usecase';
import { IUsersRepository } from '../../../domain/contracts/users-repository.contract';

export class CreateUserUseCaseFactory {
  static create(usersRepository: IUsersRepository): ICreateUserUseCase {
    return new CreateUserUseCase(usersRepository);
  }
}
