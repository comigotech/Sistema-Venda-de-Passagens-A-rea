import { IUsersRepository } from '../../domain/contracts/users-repository.contract';
import { UsersRepository } from './users.repository';
import { PrismaService } from '../../../../shared/database/prisma.service';

export class UsersRepositoryFactory {
  static create(prisma: PrismaService): IUsersRepository {
    return new UsersRepository(prisma);
  }
}
