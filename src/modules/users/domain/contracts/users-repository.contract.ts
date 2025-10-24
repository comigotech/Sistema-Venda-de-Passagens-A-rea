import { User } from '../entities/user.entity';

export interface IUsersRepository {
  /**
   * Criar um novo usuário
   */
  create(user: User): Promise<User>;

  /**
   * Buscar usuário por ID (apenas ativos)
   */
  findById(id: string): Promise<User | null>;

  /**
   * Buscar usuário por email (apenas ativos)
   */
  findByEmail(email: string): Promise<User | null>;

  /**
   * Buscar usuário por CPF (apenas ativos)
   */
  findByCpf(cpf: string): Promise<User | null>;

  /**
   * Buscar todos os usuários ativos
   */
  findAll(): Promise<User[]>;

  /**
   * Buscar usuários com paginação
   */
  findMany(page: number, limit: number): Promise<{ users: User[]; total: number }>;

  /**
   * Atualizar usuário
   */
  update(id: string, data: Partial<User>): Promise<User>;

  /**
   * Soft delete - marcar como deletado
   */
  softDelete(id: string): Promise<void>;

  /**
   * Restaurar usuário deletado
   */
  restore(id: string): Promise<void>;

  /**
   * Verificar se email já existe
   */
  emailExists(email: string): Promise<boolean>;

  /**
   * Verificar se CPF já existe
   */
  cpfExists(cpf: string): Promise<boolean>;

  /**
   * Contar usuários ativos
   */
  count(): Promise<number>;
}
