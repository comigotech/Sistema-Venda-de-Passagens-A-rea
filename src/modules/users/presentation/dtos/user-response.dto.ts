import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({
    description: 'ID único do usuário',
    example: 'uuid-123-456-789',
  })
  id: string;

  @ApiProperty({
    description: 'Email do usuário',
    example: 'joao@exemplo.com',
  })
  email: string;

  @ApiProperty({
    description: 'Nome completo do usuário',
    example: 'João Silva',
  })
  name: string;

  @ApiProperty({
    description: 'CPF do usuário',
    example: '12345678900',
  })
  cpf: string;

  @ApiProperty({
    description: 'Telefone do usuário',
    example: '11999999999',
    required: false,
  })
  phone?: string;

  @ApiProperty({
    description: 'Data de criação',
    example: '2025-10-23T14:30:00.000Z',
  })
  createdAt: Date;

  @ApiProperty({
    description: 'Data da última atualização',
    example: '2025-10-23T14:30:00.000Z',
  })
  updatedAt: Date;

  @ApiProperty({
    description: 'Status do usuário',
    example: 'active',
    enum: ['active', 'deleted'],
  })
  status: 'active' | 'deleted';
}
