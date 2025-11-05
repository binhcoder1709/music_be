import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiQuery } from '@nestjs/swagger';
import { SubscriptionPlanService } from '../services/subscription-plan.service';
import { CreateSubscriptionPlanDto } from '../dtos/create-subscription-plan.dto';
import { UpdateSubscriptionPlanDto } from '../dtos/update-subscription-plan.dto';

@ApiTags('subscription-plan')
@Controller('subscription-plan')
export class SubscriptionPlanController {
  constructor(private readonly planService: SubscriptionPlanService) {}

  @Post()
  @ApiOperation({ summary: 'Tạo gói mới' })
  create(@Body() dto: CreateSubscriptionPlanDto) {
    return this.planService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Lấy danh sách gói (có tìm kiếm & phân trang)' })
  @ApiQuery({ name: 'search', required: false, example: 'Premium' })
  @ApiQuery({ name: 'page', required: false, example: 1 })
  @ApiQuery({ name: 'limit', required: false, example: 10 })
  findAll(
    @Query('search') search?: string,
    @Query('page') page?: number,
    @Query('limit') limit?: number,
  ) {
    return this.planService.findAll(search, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Xem chi tiết gói' })
  @ApiParam({ name: 'id', example: 1 })
  findOne(@Param('id') id: number) {
    return this.planService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Cập nhật thông tin gói' })
  update(@Param('id') id: number, @Body() dto: UpdateSubscriptionPlanDto) {
    return this.planService.update(id, dto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Xoá gói' })
  remove(@Param('id') id: number) {
    return this.planService.remove(id);
  }
}
