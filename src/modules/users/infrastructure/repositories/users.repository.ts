import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../../../shared/database/prisma.service';
import { IUsersRepository } from '../../domain/contracts/users-repository.contract';
import { User } from '../../domain/entities/user.entity';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(user: User): Promise<User> {
    const created = await this.prisma.user.create({
      data: {
        email: user.email,
        password: user.password,
        name: user.name,
        cpf: user.cpf,
        phone: user.phone,
      },
    });

    let userCreated = new User({
      ...created,
      phone: created.phone || undefined,
      deletedAt: created.deletedAt || undefined,
    });
    
    return userCreated;
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.findActiveById('user', id);
    return user ? new User({
      ...user,
      phone: user.phone || undefined,
      deletedAt: user.deletedAt || undefined,
    }) : null;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });

    return user ? new User({
      ...user,
      phone: user.phone || undefined,
      deletedAt: user.deletedAt || undefined,
    }) : null;
  }

  async findByCpf(cpf: string): Promise<User | null> {
    const user = await this.prisma.user.findFirst({
      where: {
        cpf,
        deletedAt: null,
      },
    });

    return user ? new User({
      ...user,
      phone: user.phone || undefined,
      deletedAt: user.deletedAt || undefined,
    }) : null;
  }

  async findAll(): Promise<User[]> {
    const users = await this.prisma.findActive('user');
    return users.map(user => new User(user));
  }

  async findMany(page: number, limit: number): Promise<{ users: User[]; total: number }> {
    const skip = (page - 1) * limit;

    const [users, total] = await Promise.all([
      this.prisma.user.findMany({
        where: { deletedAt: null },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.user.count({
        where: { deletedAt: null },
      }),
    ]);

    return {
      users: users.map(user => new User({
        ...user,
        phone: user.phone || undefined,
        deletedAt: user.deletedAt || undefined,
      })),
      total,
    };
  }

  async update(id: string, data: Partial<User>): Promise<User> {
    const updated = await this.prisma.user.update({
      where: { id },
      data: {
        ...data,
        updatedAt: new Date(),
      },
    });

    return new User({
      ...updated,
      phone: updated.phone || undefined,
      deletedAt: updated.deletedAt || undefined,
    });
  }

  async softDelete(id: string): Promise<void> {
    await this.prisma.softDelete('user', id);
  }

  async restore(id: string): Promise<void> {
    await this.prisma.restore('user', id);
  }

  async emailExists(email: string): Promise<boolean> {
    const user = await this.prisma.user.findFirst({
      where: {
        email,
        deletedAt: null,
      },
    });

    return user !== null;
  }

  async cpfExists(cpf: string): Promise<boolean> {
    const user = await this.prisma.user.findFirst({
      where: {
        cpf,
        deletedAt: null,
      },
    });

    return user !== null;
  }

  async count(): Promise<number> {
    return this.prisma.countActive('user');
  }
}
