import {
  Controller,
  Post,
  Get,
  Put,
  Delete,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { Inject } from '@nestjs/common';
import { CreateUserDto } from '../dtos/create-user.dto';
import { UpdateUserDto } from '../dtos/update-user.dto';
import { UserResponseDto } from '../dtos/user-response.dto';

@ApiTags('Users')
@ApiBearerAuth('JWT-auth')
@Controller('users')
export class UsersController {
  constructor(
    @Inject('ICreateUserUseCase')
    private readonly createUserUseCase: any,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ 
    summary: 'Criar novo usuário',
    description: 'Cria um novo usuário no sistema com validações de email e CPF únicos'
  })
  @ApiResponse({
    status: 201,
    description: 'Usuário criado com sucesso',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 400,
    description: 'Dados inválidos fornecidos',
  })
  @ApiResponse({
    status: 409,
    description: 'Email ou CPF já está em uso',
  })
  async create(@Body() createUserDto: CreateUserDto): Promise<UserResponseDto> {
    const user = await this.createUserUseCase.execute(createUserDto);
    
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      cpf: user.cpf,
      phone: user.phone,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
      status: user.isActive() ? 'active' : 'deleted',
    };
  }

  @Get()
  @ApiOperation({ 
    summary: 'Listar usuários',
    description: 'Lista todos os usuários ativos com paginação'
  })
  @ApiQuery({
    name: 'page',
    required: false,
    description: 'Número da página',
    example: 1,
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    description: 'Quantidade de itens por página',
    example: 10,
  })
  @ApiResponse({
    status: 200,
    description: 'Lista de usuários retornada com sucesso',
    schema: {
      type: 'object',
      properties: {
        success: { type: 'boolean', example: true },
        data: {
          type: 'object',
          properties: {
            users: {
              type: 'array',
              items: { $ref: '#/components/schemas/UserResponseDto' }
            },
            pagination: {
              type: 'object',
              properties: {
                page: { type: 'number', example: 1 },
                limit: { type: 'number', example: 10 },
                total: { type: 'number', example: 25 },
                pages: { type: 'number', example: 3 }
              }
            }
          }
        }
      }
    }
  })
  async findAll(
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    // TODO: Implementar FindAllUsersUseCase
    return {
      message: 'Lista de usuários será implementada na próxima fase',
      page,
      limit,
    };
  }

  @Get(':id')
  @ApiOperation({ 
    summary: 'Buscar usuário por ID',
    description: 'Busca um usuário específico pelo ID'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do usuário',
    example: 'uuid-123-456-789',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário encontrado com sucesso',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
  })
  async findOne(@Param('id') id: string) {
    // TODO: Implementar FindUserByIdUseCase
    return {
      message: 'Busca de usuário será implementada na próxima fase',
      id,
    };
  }

  @Put(':id')
  @ApiOperation({ 
    summary: 'Atualizar usuário',
    description: 'Atualiza dados de um usuário existente'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do usuário',
    example: 'uuid-123-456-789',
  })
  @ApiResponse({
    status: 200,
    description: 'Usuário atualizado com sucesso',
    type: UserResponseDto,
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
  })
  async update(
    @Param('id') id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    // TODO: Implementar UpdateUserUseCase
    return {
      message: 'Atualização de usuário será implementada na próxima fase',
      id,
      data: updateUserDto,
    };
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ 
    summary: 'Deletar usuário',
    description: 'Remove um usuário do sistema (soft delete)'
  })
  @ApiParam({
    name: 'id',
    description: 'ID único do usuário',
    example: 'uuid-123-456-789',
  })
  @ApiResponse({
    status: 204,
    description: 'Usuário deletado com sucesso',
  })
  @ApiResponse({
    status: 404,
    description: 'Usuário não encontrado',
  })
  async remove(@Param('id') id: string) {
    // TODO: Implementar DeleteUserUseCase
    return {
      message: 'Exclusão de usuário será implementada na próxima fase',
      id,
    };
  }
}
