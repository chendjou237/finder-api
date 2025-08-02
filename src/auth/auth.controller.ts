import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('token')
  @ApiOperation({ summary: 'Générer un token d\'accès' })
  @ApiResponse({ status: 201, description: 'Token généré avec succès' })
  @ApiResponse({ status: 400, description: 'Requête invalide' })
  async generateToken(@Body('userId') userId: string) {
    const token = await this.authService.generateToken(userId);
    return { access_token: token };
  }
}