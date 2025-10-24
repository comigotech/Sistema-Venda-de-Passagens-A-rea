import { UsersController } from './users.controller';
import { ICreateUserUseCase } from '../../application/usecases/create-user/create-user.usecase.contract';

export class UsersControllerFactory {
  static create(
    createUserUseCase: ICreateUserUseCase,
  ): UsersController {
    return new UsersController(createUserUseCase);
  }
}
