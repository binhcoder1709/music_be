import { IsNotEmpty, IsString, IsNumber, IsOptional } from 'class-validator';

export class CreateSubscriptionPlanDto {
  @IsString()
  @IsNotEmpty()
  planName: string;

  @IsNumber()
  price: number;

  @IsNumber()
  durationDay: number;

  @IsString()
  @IsOptional()
  description?: string;
}
