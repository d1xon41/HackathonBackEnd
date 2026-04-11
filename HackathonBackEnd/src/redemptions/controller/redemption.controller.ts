import { Controller, Get, Post, Param, Body, Query } from '@nestjs/common';
import { RedemptionService } from '../service/redemption.service';
import { CreateRedemptionDto } from '../dto/redemption.dto';

@Controller('redemptions')
export class RedemptionController {
  constructor(private readonly redemptionService: RedemptionService) {}

  @Post()
  create(@Body() dto: CreateRedemptionDto) {
    return this.redemptionService.create(dto);
  }

  @Get()
  findAll(
    @Query('userId') userId?: string,
    @Query('rewardId') rewardId?: string,
  ) {
    if (userId) return this.redemptionService.findByUser(userId);
    if (rewardId) return this.redemptionService.findByReward(rewardId);
    return [];
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.redemptionService.findById(id);
  }
}
