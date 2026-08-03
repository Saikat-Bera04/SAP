import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersRepository } from './users.repository';
import { UpdateUserDto } from './dto';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UsersRepository) {}

  async getProfile(userId: string) {
    const user = await this.usersRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    const stats = await this.usersRepository.getUserStats(userId);

    // Remove sensitive fields
    const { refreshToken, ...profile } = user;

    return {
      ...profile,
      statistics: stats,
    };
  }

  async updateProfile(userId: string, dto: UpdateUserDto) {
    const user = await this.usersRepository.findById(userId);
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.usersRepository.update(userId, dto);
  }

  async findByWallet(walletAddress: string) {
    return this.usersRepository.findByWallet(walletAddress);
  }
}
