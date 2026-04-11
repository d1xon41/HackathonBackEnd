import { Controller, Get, Post, Patch, Param, Body, Query } from '@nestjs/common';
import { CompletionService } from '../service/completion.service';
import { CreateCompletionDto, VerifyCompletionDto } from '../dto/completion.dto';

@Controller('completions')
export class CompletionController {
  constructor(private readonly completionService: CompletionService) {}

  @Post()
  create(@Body() dto: CreateCompletionDto) {
    return this.completionService.create(dto);
  }

  @Get()
  findAll(
    @Query('userId') userId?: string,
    @Query('choreId') choreId?: string,
    @Query('pending') pending?: string,
  ) {
    if (userId) return this.completionService.findByUser(userId);
    if (choreId) return this.completionService.findByChore(choreId);
    if (pending === 'true') return this.completionService.findPendingVerification();
    return [];
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.completionService.findById(id);
  }

  @Patch(':id/verify')
  verify(@Param('id') id: string, @Body() dto: VerifyCompletionDto) {
    return this.completionService.verify(id, dto);
  }
}
