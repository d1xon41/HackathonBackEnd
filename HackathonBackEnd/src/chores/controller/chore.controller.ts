import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { ChoreService } from '../service/chore.service';
import { CreateChoreDto, UpdateChoreDto } from '../dto/chore.dto';

@Controller('chores')
export class ChoreController {
  constructor(private readonly choreService: ChoreService) {}

  @Post()
  create(@Body() dto: CreateChoreDto) {
    return this.choreService.create(dto);
  }

  @Get()
  findAll(@Query('createdBy') createdBy?: string) {
    if (createdBy) return this.choreService.findByCreator(createdBy);
    return this.choreService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.choreService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateChoreDto) {
    return this.choreService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.choreService.delete(id);
  }
}
