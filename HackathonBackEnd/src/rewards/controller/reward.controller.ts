import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { RewardService } from '../service/reward.service';
import { CreateRewardDto, UpdateRewardDto } from '../dto/reward.dto';

@Controller('rewards')
export class RewardController {
  constructor(private readonly rewardService: RewardService) {}

  @Post()
  create(@Body() dto: CreateRewardDto) {
    return this.rewardService.create(dto);
  }

  @Get()
  findByGroup(@Query('groupId') groupId: string) {
    return this.rewardService.findByGroup(groupId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.rewardService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRewardDto) {
    return this.rewardService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.rewardService.delete(id);
  }
}
