import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { User, UserRole } from '@prisma/client';
import { UserRepository } from '../repository/user.repository';
import { RegisterUserDto } from '../dto/user.dto';
import { DecodedIdToken } from 'firebase-admin/auth';

@Injectable()
export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async register(dto: RegisterUserDto, firebaseUser: DecodedIdToken): Promise<User> {
    const existingUid = await this.userRepository.findByFirebaseUid(firebaseUser.uid);
    if (existingUid) throw new ConflictException('User already registered');

    const existingUsername = await this.userRepository.findByUsername(dto.user_username);
    if (existingUsername) throw new ConflictException('Username already taken');

    return this.userRepository.create({
      firebase_uid: firebaseUser.uid,
      user_email: firebaseUser.email!,
      user_fname: dto.user_fname,
      user_lname: dto.user_lname,
      user_username: dto.user_username,
      user_role: dto.user_role,
    });
  }

  async findById(userId: string): Promise<User> {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new NotFoundException(`User ${userId} not found`);
    return user;
  }

  async findByFirebaseUid(uid: string): Promise<User> {
    const user = await this.userRepository.findByFirebaseUid(uid);
    if (!user) throw new NotFoundException('User not found');
    return user;
  }

  async findAll(): Promise<User[]> {
    return this.userRepository.findAll();
  }

  async findByRole(role: UserRole): Promise<User[]> {
    return this.userRepository.findByRole(role);
  }

  async update(userId: string, data: Partial<RegisterUserDto>): Promise<User> {
    await this.findById(userId);
    return this.userRepository.update(userId, data);
  }

  async delete(userId: string): Promise<{ message: string }> {
    await this.findById(userId);
    await this.userRepository.delete(userId);
    return { message: `User ${userId} deleted` };
  }

  async addPoints(userId: string, amount: number): Promise<User> {
    return this.userRepository.incrementPoints(userId, amount);
  }

  async deductPoints(userId: string, amount: number): Promise<User> {
    const user = await this.userRepository.findById(userId);
    if (!user) throw new NotFoundException(`User ${userId} not found`);
    if (user.user_points < amount) throw new ConflictException('Insufficient points');
    return this.userRepository.decrementPoints(userId, amount);
  }

  async addXp(userId: string, amount: number): Promise<User> {
    return this.userRepository.incrementXp(userId, amount);
  }
}
