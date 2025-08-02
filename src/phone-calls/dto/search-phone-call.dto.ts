import { IsString, IsDateString, IsNotEmpty } from 'class-validator';

export class SearchPhoneCallDto {
  @IsNotEmpty()
  @IsString()
  phone_number: string;

  @IsNotEmpty()
  @IsDateString()
  datetime: string;
}