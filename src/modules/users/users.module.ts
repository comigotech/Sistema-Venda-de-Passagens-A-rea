import { Module } from '@nestjs/common';
import { PrismaService } from '../../shared/database/prisma.service';
import { UsersRepositoryFactory } from './infrastructure/repositories/users-repository.factory';
import { CreateUserUseCaseFactory } from './application/usecases/create-user/create-user-usecase.factory';
import { UsersController } from './presentation/controllers/users.controller';

@Module({
  controllers: [UsersController],
  providers: [
    // Repository
    {
      provide: 'IUsersRepository',
      useFactory: (prisma: PrismaService) => {
        return UsersRepositoryFactory.create(prisma);
      },
      inject: [PrismaService],
    },
    // UseCase
    {
      provide: 'ICreateUserUseCase',
      useFactory: (usersRepository) => {
        return CreateUserUseCaseFactory.create(usersRepository);
      },
      inject: ['IUsersRepository'],
    },
  ],
  exports: [
    'IUsersRepository',
    'ICreateUserUseCase',
  ],
})
export class UsersModule {}
