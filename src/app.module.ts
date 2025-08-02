import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PhoneCallsModule } from './phone-calls/phone-calls.module';
import { AuthModule } from './auth/auth.module';
import { PhoneCall } from './phone-calls/entities/phone-call.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST || 'localhost',
      ssl:true,
      // port: parseInt(process.env.DB_PORT, 10) || 5432,
      username: process.env.DB_USERNAME || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_DATABASE || 'finder_api',
      entities: [PhoneCall],
      synchronize: process.env.NODE_ENV !== 'production',
    }),
    PhoneCallsModule,
    AuthModule,
  ],
})
export class AppModule {}
