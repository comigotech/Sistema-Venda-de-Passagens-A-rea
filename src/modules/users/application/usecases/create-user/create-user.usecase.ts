import { Injectable, ConflictException, BadRequestException } from '@nestjs/common';
import { ICreateUserUseCase } from './create-user.usecase.contract';
import { Inject } from '@nestjs/common';
import { CreateUserDto } from '../../../presentation/dtos/create-user.dto';
import { User } from '../../../domain/entities/user.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class CreateUserUseCase implements ICreateUserUseCase {
  constructor(
    @Inject('IUsersRepository')
    private readonly usersRepository: any,
  ) {}

  async execute(data: CreateUserDto): Promise<User> {
    // 1. Validar dados de entrada
    this.validateInput(data);

    // 2. Verificar se email já existe
    const emailExists = await this.usersRepository.emailExists(data.email);
    if (emailExists) {
      throw new ConflictException('Email já está em uso');
    }

    // 3. Verificar se CPF já existe
    const cpfExists = await this.usersRepository.cpfExists(data.cpf);
    if (cpfExists) {
      throw new ConflictException('CPF já está em uso');
    }

    // 4. Hash da senha
    const hashedPassword = await bcrypt.hash(data.password, 10);

    // 5. Criar entidade User
    const user = new User({
      email: data.email,
      password: hashedPassword,
      name: data.name,
      cpf: data.cpf,
      phone: data.phone,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // 6. Persistir no banco
    const createdUser = await this.usersRepository.create(user);

    // 7. Retornar usuário criado (sem senha)
    return new User({
      id: createdUser.id,
      email: createdUser.email,
      name: createdUser.name,
      cpf: createdUser.cpf,
      phone: createdUser.phone,
      createdAt: createdUser.createdAt,
      updatedAt: createdUser.updatedAt,
    });
  }

  private validateInput(data: CreateUserDto): void {
    // Validar CPF
    if (!User.isValidCpf(data.cpf)) {
      throw new BadRequestException('CPF inválido');
    }

    // Validar email
    if (!User.isValidEmail(data.email)) {
      throw new BadRequestException('Email inválido');
    }

    // Validar senha
    if (data.password.length < 6) {
      throw new BadRequestException('Senha deve ter pelo menos 6 caracteres');
    }

    // Validar nome
    if (!data.name || data.name.trim().length < 2) {
      throw new BadRequestException('Nome deve ter pelo menos 2 caracteres');
    }
  }
}
