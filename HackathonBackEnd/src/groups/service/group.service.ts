import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { GroupRepository } from '../repository/group.repository';
import { CreateGroupDto, UpdateGroupDto, AddMemberDto, UpdateMembershipDto } from '../dto/group.dto';
import { MembershipStatus } from '@prisma/client';

@Injectable()
export class GroupService {
  constructor(private readonly groupRepository: GroupRepository) {}

  async create(dto: CreateGroupDto) {
    const group = await this.groupRepository.createGroup({
      group_name: dto.group_name,
      group_description: dto.group_description,
      timezone: dto.timezone,
      creator: { connect: { user_id: dto.group_created_by } },
    });

    // Auto-add creator as active member
    await this.groupRepository.addMember(group.group_id, dto.group_created_by);
    return group;
  }

  async findAll() {
    return this.groupRepository.findAllGroups();
  }

  async findById(groupId: string) {
    const group = await this.groupRepository.findGroupById(groupId);
    if (!group) throw new NotFoundException(`Group ${groupId} not found`);
    return group;
  }

  async findByUser(userId: string) {
    return this.groupRepository.findGroupsByUser(userId);
  }

  async update(groupId: string, dto: UpdateGroupDto) {
    await this.findById(groupId);
    return this.groupRepository.updateGroup(groupId, dto);
  }

  async delete(groupId: string) {
    await this.findById(groupId);
    await this.groupRepository.deleteGroup(groupId);
    return { message: `Group ${groupId} deleted` };
  }

  async addMember(groupId: string, dto: AddMemberDto) {
    await this.findById(groupId);
    const existing = await this.groupRepository.findMembership(groupId, dto.user_id);
    if (existing && existing.group_membership_status === 'active') {
      throw new ConflictException('User is already an active member');
    }
    return this.groupRepository.addMember(groupId, dto.user_id, dto.invited_by);
  }

  async getMembers(groupId: string) {
    await this.findById(groupId);
    return this.groupRepository.findGroupMembers(groupId);
  }

  async updateMemberStatus(groupId: string, userId: string, dto: UpdateMembershipDto) {
    const membership = await this.groupRepository.findMembership(groupId, userId);
    if (!membership) throw new NotFoundException('Membership not found');
    return this.groupRepository.updateMembershipStatus(groupId, userId, dto.group_membership_status);
  }

  async removeMember(groupId: string, userId: string) {
    const membership = await this.groupRepository.findMembership(groupId, userId);
    if (!membership) throw new NotFoundException('Membership not found');
    await this.groupRepository.removeMember(groupId, userId);
    return { message: `User ${userId} removed from group ${groupId}` };
  }
}
