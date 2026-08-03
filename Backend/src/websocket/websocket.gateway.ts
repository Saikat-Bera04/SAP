import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { WS_EVENTS } from '../common/constants';

@WebSocketGateway({
  cors: {
    origin: '*', // Configure to match frontend domain in production
  },
  namespace: '/',
})
export class WebsocketGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(WebsocketGateway.name);
  private connectedClients: Map<string, string> = new Map(); // socketId -> userId/walletAddress

  handleConnection(client: Socket) {
    this.logger.log(`Client connected: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Client disconnected: ${client.id}`);
    this.connectedClients.delete(client.id);
  }

  @SubscribeMessage('authenticate')
  handleAuth(
    @MessageBody() data: { userId: string; walletAddress?: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.logger.log(`Client ${client.id} authenticated as ${data.userId}`);
    this.connectedClients.set(client.id, data.userId);
    client.join(`user:${data.userId}`);
    if (data.walletAddress) {
      client.join(`wallet:${data.walletAddress}`);
    }
    return { event: 'authenticated', data: { status: 'OK' } };
  }

  @SubscribeMessage('subscribe:task')
  handleTaskSubscribe(
    @MessageBody() data: { taskId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.join(`task:${data.taskId}`);
    this.logger.log(`Client ${client.id} subscribed to task:${data.taskId}`);
    return { event: 'subscribed', data: { room: `task:${data.taskId}` } };
  }

  @SubscribeMessage('unsubscribe:task')
  handleTaskUnsubscribe(
    @MessageBody() data: { taskId: string },
    @ConnectedSocket() client: Socket,
  ) {
    client.leave(`task:${data.taskId}`);
    return { event: 'unsubscribed', data: { room: `task:${data.taskId}` } };
  }

  // --- Listen to internal Event Emitter and broadcast via WebSocket ---

  @OnEvent(WS_EVENTS.TASK_CREATED)
  handleTaskCreated(task: any) {
    this.server.emit(WS_EVENTS.TASK_CREATED, task);
  }

  @OnEvent(WS_EVENTS.TASK_UPDATED)
  handleTaskUpdated(task: any) {
    this.server.to(`task:${task.id}`).emit(WS_EVENTS.TASK_UPDATED, task);
    this.server.emit(WS_EVENTS.TASK_UPDATED, task);
  }

  @OnEvent(WS_EVENTS.ESCROW_FUNDED)
  handleEscrowFunded(payload: { escrow: any; task: any }) {
    this.server.to(`task:${payload.task.id}`).emit(WS_EVENTS.ESCROW_FUNDED, payload);
    this.server.emit(WS_EVENTS.ESCROW_FUNDED, payload);
  }

  @OnEvent(WS_EVENTS.RESULT_SUBMITTED)
  handleResultSubmitted(payload: { result: any; task: any }) {
    this.server.to(`task:${payload.task.id}`).emit(WS_EVENTS.RESULT_SUBMITTED, payload);
  }

  @OnEvent(WS_EVENTS.ESCROW_RELEASED)
  handleEscrowReleased(payload: any) {
    this.server.to(`task:${payload.taskId}`).emit(WS_EVENTS.ESCROW_RELEASED, payload);
  }

  @OnEvent(WS_EVENTS.NOTIFICATION)
  handleUserNotification(payload: { userId: string; notification: any }) {
    this.server.to(`user:${payload.userId}`).emit(WS_EVENTS.NOTIFICATION, payload.notification);
  }
}
