export class User {
  id: string;
  email: string;
  password: string;
  name: string;
  cpf: string;
  phone?: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date;

  constructor(props: Partial<User>) {
    Object.assign(this, props);
  }

  /**
   * Verifica se o usuário está ativo (não deletado)
   */
  isActive(): boolean {
    return this.deletedAt === null || this.deletedAt === undefined;
  }

  /**
   * Verifica se o usuário pode comprar passagens
   */
  canPurchaseTicket(): boolean {
    return this.isActive() && this.cpf !== null && this.cpf !== undefined;
  }

  /**
   * Marca o usuário como deletado (soft delete)
   */
  markAsDeleted(): void {
    this.deletedAt = new Date();
  }

  /**
   * Restaura o usuário (undelete)
   */
  restore(): void {
    this.deletedAt = undefined;
  }

  /**
   * Atualiza dados do usuário
   */
  update(data: Partial<Pick<User, 'name' | 'phone'>>): void {
    if (data.name !== undefined) this.name = data.name;
    if (data.phone !== undefined) this.phone = data.phone;
    this.updatedAt = new Date();
  }

  /**
   * Valida se o CPF é válido (formato básico)
   */
  static isValidCpf(cpf: string): boolean {
    // Remove caracteres não numéricos
    const cleanCpf = cpf.replace(/\D/g, '');
    
    // Verifica se tem exatamente 11 dígitos
    if (cleanCpf.length !== 11) return false;
    
    // Apenas verifica se são 11 números (sem validação de dígitos verificadores)
    return /^\d{11}$/.test(cleanCpf);
  }

  /**
   * Valida se o email é válido
   */
  static isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
