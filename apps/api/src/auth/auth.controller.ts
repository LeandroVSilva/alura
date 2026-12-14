import {
  Body,
  Controller,
  Header,
  HttpCode,
  HttpStatus,
  Post,
  UnauthorizedException,
} from '@nestjs/common';
import { Public, TokenService } from '@nestjs/authentication';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { CredentialsService } from './credentials.service.js';
import {
  type SignInDto,
  signInSchema,
  type TokenResponse,
  tokenResponseSchema,
} from './auth.schemas.js';

@ApiTags('auth')
@Public()
@Controller('auth/tokens')
export class AuthController {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly tokenService: TokenService,
  ) {}

  // 200, not 201: the token is not a resource the client can address later.
  @Post()
  @HttpCode(HttpStatus.OK)
  @Header('Cache-Control', 'no-store')
  @ApiOperation({ summary: 'Efetua o login e emite um access token (JWT)' })
  @ApiOkResponse({ standardSchema: tokenResponseSchema })
  @ApiBadRequestResponse({ description: 'Corpo inválido.' })
  @ApiUnauthorizedResponse({ description: 'Email ou senha inválidos.' })
  async issue(
    @Body({ schema: signInSchema }) body: SignInDto,
  ): Promise<TokenResponse> {
    const user = await this.credentialsService.verify(
      body.email,
      body.password,
    );
    if (!user) {
      throw new UnauthorizedException('Invalid email or password');
    }
    const { accessToken, expiresIn } = await this.tokenService.issue(user.id, {
      method: 'password',
      claims: { amr: ['pwd'] },
    });
    return {
      accessToken,
      tokenType: 'Bearer',
      expiresIn,
      _links: { me: { href: '/users/me' } },
    };
  }
}
