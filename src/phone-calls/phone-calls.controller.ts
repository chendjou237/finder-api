import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { PhoneCallsService } from './phone-calls.service';
import { SearchPhoneCallDto } from './dto/search-phone-call.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiBearerAuth, ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('phone-calls')
@Controller('phone-calls')
@ApiBearerAuth()
export class PhoneCallsController {
  constructor(private readonly phoneCallsService: PhoneCallsService) {}

  @Post('search')
//   @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Rechercher un appel téléphonique par numéro et date' })
  @ApiResponse({ status: 200, description: 'Appel trouvé avec succès' })
  @ApiResponse({ status: 404, description: 'Appel non trouvé' })
  @ApiResponse({ status: 401, description: 'Non autorisé' })
  async searchPhoneCall(@Body() searchDto: SearchPhoneCallDto) {
    return await this.phoneCallsService.findByPhoneNumberAndDatetime(searchDto);
  }
}
