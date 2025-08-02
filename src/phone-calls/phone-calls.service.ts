import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PhoneCall } from './entities/phone-call.entity';
import { SearchPhoneCallDto } from './dto/search-phone-call.dto';

@Injectable()
export class PhoneCallsService {
  constructor(
    @InjectRepository(PhoneCall)
    private phoneCallRepository: Repository<PhoneCall>,
  ) {}

  async findByPhoneNumberAndDatetime(searchDto: SearchPhoneCallDto): Promise<PhoneCall> {
    const phoneCall = await this.phoneCallRepository.findOne({
      where: {
        phone_number: searchDto.phone_number,
        datetime: new Date(searchDto.datetime),
      },
    });

    if (!phoneCall) {
      throw new NotFoundException(
        `Aucun appel trouvé pour le numéro ${searchDto.phone_number} à la date ${searchDto.datetime}`,
      );
    }

    return phoneCall;
  }
}