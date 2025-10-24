import { CreateUserDto } from '../../../presentation/dtos/create-user.dto';
import { User } from '../../../domain/entities/user.entity';

export interface ICreateUserUseCase {
  execute(data: CreateUserDto): Promise<User>;
}
