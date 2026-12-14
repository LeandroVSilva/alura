import { Body, Controller, Get, Header, Post, Res } from '@nestjs/common';
import { CurrentUser, Public } from '@nestjs/authentication';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import type { Response } from 'express';
import type { PublicUser } from './user.entity.js';
import { UsersService } from './users.service.js';
import {
  type CreateUserDto,
  createUserSchema,
  type UserResponse,
  userResponseSchema,
} from './users.schemas.js';

export function toUserResponse(user: PublicUser): UserResponse {
  return {
    ...user,
    _links: {
      self: { href: `/users/${user.id}` },
      token: { href: '/auth/tokens' },
    },
  };
}

@ApiTags('users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Public()
  @Post()
  @ApiOperation({ summary: 'Cadastra um usuário' })
  @ApiCreatedResponse({
    description: 'Usuário criado. O header `Location` aponta para ele.',
    standardSchema: userResponseSchema,
  })
  @ApiBadRequestResponse({ description: 'Corpo inválido.' })
  @ApiConflictResponse({ description: 'Email já cadastrado.' })
  async create(
    @Body({ schema: createUserSchema }) body: CreateUserDto,
    @Res({ passthrough: true }) res: Response,
  ): Promise<UserResponse> {
    const user = await this.usersService.register(body);
    const representation = toUserResponse(user);
    res.location(representation._links.self.href);
    return representation;
  }

  @Get('me')
  @Header('Cache-Control', 'private, no-store')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Retorna o usuário autenticado' })
  @ApiOkResponse({ standardSchema: userResponseSchema })
  @ApiUnauthorizedResponse({ description: 'Token ausente ou inválido.' })
  me(@CurrentUser() user: PublicUser): UserResponse {
    return toUserResponse(user);
  }
}
