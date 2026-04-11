import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { GroupService } from '../service/group.service';
import { CreateGroupDto, UpdateGroupDto, AddMemberDto, UpdateMembershipDto } from '../dto/group.dto';

@Controller('groups')
export class GroupController {
  constructor(private readonly groupService: GroupService) {}

  @Post()
  create(@Body() dto: CreateGroupDto) {
    return this.groupService.create(dto);
  }

  @Get()
  findAll(@Query('userId') userId?: string) {
    if (userId) return this.groupService.findByUser(userId);
    return this.groupService.findAll();
  }

  @Get('join/:code')
  findByInviteCode(@Param('code') code: string) {
    return this.groupService.findByInviteCode(code);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.groupService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateGroupDto) {
    return this.groupService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.groupService.delete(id);
  }

  @Get(':id/members')
  getMembers(@Param('id') id: string) {
    return this.groupService.getMembers(id);
  }

  @Post(':id/members')
  addMember(@Param('id') id: string, @Body() dto: AddMemberDto) {
    return this.groupService.addMember(id, dto);
  }

  @Patch(':id/members/:userId')
  updateMember(
    @Param('id') id: string,
    @Param('userId') userId: string,
    @Body() dto: UpdateMembershipDto,
  ) {
    return this.groupService.updateMemberStatus(id, userId, dto);
  }

  @Delete(':id/members/:userId')
  removeMember(@Param('id') id: string, @Param('userId') userId: string) {
    return this.groupService.removeMember(id, userId);
  }
}
