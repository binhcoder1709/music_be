import { IsOptional, IsString, IsNumber } from 'class-validator';

export class UpdateSubscriptionPlanDto {
  @IsString()
  @IsOptional()
  planName?: string;

  @IsNumber()
  @IsOptional()
  price?: number;

  @IsNumber()
  @IsOptional()
  durationDay?: number;

  @IsString()
  @IsOptional()
  description?: string;
}
