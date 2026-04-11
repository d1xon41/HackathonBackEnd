import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { Group, Group_Membership, MembershipStatus, Prisma } from '@prisma/client';

@Injectable()
export class GroupRepository {
  constructor(private readonly prisma: PrismaService) {}

  async createGroup(data: Prisma.GroupCreateInput): Promise<Group> {
    return this.prisma.group.create({ data });
  }

  async findGroupById(groupId: string): Promise<Group | null> {
    return this.prisma.group.findUnique({
      where: { group_id: groupId },
      include: { memberships: { include: { user: true } } },
    });
  }

  async findAllGroups(): Promise<Group[]> {
    return this.prisma.group.findMany({ orderBy: { group_created_at: 'desc' } });
  }

  async findGroupByInviteCode(code: string): Promise<Group | null> {
    return this.prisma.group.findUnique({ where: { invite_code: code } });
  }

  async findGroupsByUser(userId: string): Promise<Group[]> {
    return this.prisma.group.findMany({
      where: {
        memberships: { some: { user_id: userId, group_membership_status: 'active' } },
      },
      include: { memberships: true },
    });
  }

  async updateGroup(groupId: string, data: Prisma.GroupUpdateInput): Promise<Group> {
    return this.prisma.group.update({ where: { group_id: groupId }, data });
  }

  async deleteGroup(groupId: string): Promise<Group> {
    return this.prisma.group.delete({ where: { group_id: groupId } });
  }

  async addMember(
    groupId: string,
    userId: string,
    invitedBy?: string,
  ): Promise<Group_Membership> {
    return this.prisma.group_Membership.create({
      data: {
        group_id: groupId,
        user_id: userId,
        group_membership_invited_by: invitedBy,
      },
    });
  }

  async findMembership(groupId: string, userId: string): Promise<Group_Membership | null> {
    return this.prisma.group_Membership.findUnique({
      where: { user_id_group_id: { user_id: userId, group_id: groupId } },
    });
  }

  async findGroupMembers(groupId: string): Promise<Group_Membership[]> {
    return this.prisma.group_Membership.findMany({
      where: { group_id: groupId },
      include: { user: true },
    });
  }

  async updateMembershipStatus(
    groupId: string,
    userId: string,
    status: MembershipStatus,
  ): Promise<Group_Membership> {
    return this.prisma.group_Membership.update({
      where: { user_id_group_id: { user_id: userId, group_id: groupId } },
      data: { group_membership_status: status },
    });
  }

  async removeMember(groupId: string, userId: string): Promise<Group_Membership> {
    return this.prisma.group_Membership.delete({
      where: { user_id_group_id: { user_id: userId, group_id: groupId } },
    });
  }
}
