import { Controller, Get, Post, Patch, Delete, Param, Body, Query } from '@nestjs/common';
import { UserService } from '../service/user.service';
import { RegisterUserDto } from '../dto/user.dto';
import { UserRole } from '@prisma/client';
import { FirebaseUser } from '../../auth/firebase-user.decorator';
import { DecodedIdToken } from 'firebase-admin/auth';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  // Called after Firebase signup — syncs Firebase user into our DB
  @Post('register')
  register(@Body() dto: RegisterUserDto, @FirebaseUser() firebaseUser: DecodedIdToken) {
    return this.userService.register(dto, firebaseUser);
  }

  // Get the currently authenticated user's profile
  @Get('me')
  getMe(@FirebaseUser() firebaseUser: DecodedIdToken) {
    return this.userService.findByFirebaseUid(firebaseUser.uid);
  }

  @Get()
  findAll(@Query('role') role?: UserRole) {
    if (role) return this.userService.findByRole(role);
    return this.userService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findById(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: Partial<RegisterUserDto>) {
    return this.userService.update(id, dto);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.userService.delete(id);
  }

  @Post(':id/points/add')
  addPoints(@Param('id') id: string, @Body('amount') amount: number) {
    return this.userService.addPoints(id, amount);
  }

  @Post(':id/xp/add')
  addXp(@Param('id') id: string, @Body('amount') amount: number) {
    return this.userService.addXp(id, amount);
  }
}
