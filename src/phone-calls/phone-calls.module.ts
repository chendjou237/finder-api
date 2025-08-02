import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PhoneCallsController } from './phone-calls.controller';
import { PhoneCallsService } from './phone-calls.service';
import { PhoneCall } from './entities/phone-call.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PhoneCall])],
  controllers: [PhoneCallsController],
  providers: [PhoneCallsService],
})
export class PhoneCallsModule {}