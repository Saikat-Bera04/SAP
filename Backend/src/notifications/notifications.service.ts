import { Injectable, Logger } from '@nestjs/common';
import { NotificationsRepository } from './notifications.repository';
import { NotificationType } from '@prisma/client';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { WS_EVENTS } from '../common/constants';

@Injectable()
export class NotificationsService {
  private readonly logger = new Logger(NotificationsService.name);

  constructor(
    private readonly notificationsRepository: NotificationsRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async createNotification(
    userId: string,
    type: NotificationType,
    title: string,
    message: string,
    data?: Record<string, any>,
  ) {
    const notification = await this.notificationsRepository.create({
      user: { connect: { id: userId } },
      type,
      title,
      message,
      data: data || {},
    });

    this.logger.log(`Notification created for user ${userId}: ${title}`);
    this.eventEmitter.emit(WS_EVENTS.NOTIFICATION, { userId, notification });

    return notification;
  }

  async getMyNotifications(userId: string, unreadOnly?: boolean, limit?: number) {
    const [notifications, unreadCount] = await Promise.all([
      this.notificationsRepository.findByUserId(userId, unreadOnly, limit ? Number(limit) : 20),
      this.notificationsRepository.countUnread(userId),
    ]);

    return {
      notifications,
      unreadCount,
    };
  }

  async markAsRead(id: string, userId: string) {
    await this.notificationsRepository.markAsRead(id, userId);
    return { success: true };
  }

  async markAllAsRead(userId: string) {
    await this.notificationsRepository.markAllAsRead(userId);
    return { success: true };
  }
}
