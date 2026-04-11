import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { User, UserRole, Prisma } from '@prisma/client';

@Injectable()
export class UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this.prisma.user.create({ data });
  }

  async findById(userId: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { user_id: userId } });
  }

  async findByFirebaseUid(firebaseUid: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { firebase_uid: firebaseUid } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { user_email: email } });
  }

  async findByUsername(username: string): Promise<User | null> {
    return this.prisma.user.findUnique({ where: { user_username: username } });
  }

  async findAll(): Promise<User[]> {
    return this.prisma.user.findMany({ orderBy: { user_created_at: 'desc' } });
  }

  async findByRole(role: UserRole): Promise<User[]> {
    return this.prisma.user.findMany({
      where: { user_role: role },
      orderBy: { user_created_at: 'desc' },
    });
  }

  async update(userId: string, data: Prisma.UserUpdateInput): Promise<User> {
    return this.prisma.user.update({ where: { user_id: userId }, data });
  }

  async delete(userId: string): Promise<User> {
    return this.prisma.user.delete({ where: { user_id: userId } });
  }

  async incrementPoints(userId: string, amount: number): Promise<User> {
    return this.prisma.user.update({
      where: { user_id: userId },
      data: { user_points: { increment: amount } },
    });
  }

  async decrementPoints(userId: string, amount: number): Promise<User> {
    return this.prisma.user.update({
      where: { user_id: userId },
      data: { user_points: { decrement: amount } },
    });
  }

  async incrementXp(userId: string, amount: number): Promise<User> {
    return this.prisma.user.update({
      where: { user_id: userId },
      data: { user_experience: { increment: amount } },
    });
  }

  async updateStreak(userId: string, currentStreak: number, longestStreak: number): Promise<User> {
    return this.prisma.user.update({
      where: { user_id: userId },
      data: { user_current_streak: currentStreak, longest_streak: longestStreak },
    });
  }
}
