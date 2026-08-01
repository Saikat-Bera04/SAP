import { Injectable, Logger } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';

@Injectable()
export class EventsService {
  private readonly logger = new Logger(EventsService.name);

  constructor(private readonly eventEmitter: EventEmitter2) {}

  emitEvent(event: string, payload: any): boolean {
    this.logger.debug(`Emitting event: ${event}`);
    return this.eventEmitter.emit(event, payload);
  }

  async emitAsync(event: string, payload: any): Promise<any[]> {
    this.logger.debug(`Emitting async event: ${event}`);
    return this.eventEmitter.emitAsync(event, payload);
  }
}
