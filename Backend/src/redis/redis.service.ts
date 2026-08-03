import { Injectable, OnModuleDestroy, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

/**
 * RedisService wraps ioredis with application-level helpers
 * for caching, pub/sub, and session management.
 */
@Injectable()
export class RedisService implements OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private client: Redis;

  constructor(private readonly configService: ConfigService) {
    const redisUrl = this.configService.get<string>('app.redis.url') || 'redis://localhost:6379';

    this.client = new Redis(redisUrl, {
      maxRetriesPerRequest: 3,
      retryStrategy(times: number) {
        const delay = Math.min(times * 50, 2000);
        return delay;
      },
      lazyConnect: true,
    });

    this.client.on('connect', () => {
      this.logger.log('Redis connected');
    });

    this.client.on('error', (err: Error) => {
      this.logger.error(`Redis error: ${err.message}`);
    });

    // Connect lazily — don't block app startup if Redis is unavailable
    this.client.connect().catch((err: Error) => {
      this.logger.warn(`Redis connection failed: ${err.message}. Caching will be disabled.`);
    });
  }

  async onModuleDestroy(): Promise<void> {
    await this.client.quit();
    this.logger.log('Redis connection closed');
  }

  /**
   * Get the raw ioredis client.
   */
  getClient(): Redis {
    return this.client;
  }

  /**
   * Get a cached value by key.
   */
  async get<T = string>(key: string): Promise<T | null> {
    try {
      const value = await this.client.get(key);
      if (!value) return null;

      try {
        return JSON.parse(value) as T;
      } catch {
        return value as unknown as T;
      }
    } catch (err) {
      this.logger.error(`Redis GET error for key "${key}": ${err}`);
      return null;
    }
  }

  /**
   * Set a cached value with optional TTL (in seconds).
   */
  async set(key: string, value: any, ttlSeconds?: number): Promise<void> {
    try {
      const serialized = typeof value === 'string' ? value : JSON.stringify(value);

      if (ttlSeconds) {
        await this.client.set(key, serialized, 'EX', ttlSeconds);
      } else {
        await this.client.set(key, serialized);
      }
    } catch (err) {
      this.logger.error(`Redis SET error for key "${key}": ${err}`);
    }
  }

  /**
   * Delete a cached value.
   */
  async del(key: string): Promise<void> {
    try {
      await this.client.del(key);
    } catch (err) {
      this.logger.error(`Redis DEL error for key "${key}": ${err}`);
    }
  }

  /**
   * Delete all keys matching a pattern.
   */
  async delPattern(pattern: string): Promise<void> {
    try {
      const keys = await this.client.keys(pattern);
      if (keys.length > 0) {
        await this.client.del(...keys);
      }
    } catch (err) {
      this.logger.error(`Redis DEL pattern error for "${pattern}": ${err}`);
    }
  }

  /**
   * Publish a message to a Redis channel.
   */
  async publish(channel: string, message: any): Promise<void> {
    try {
      const serialized = typeof message === 'string' ? message : JSON.stringify(message);
      await this.client.publish(channel, serialized);
    } catch (err) {
      this.logger.error(`Redis PUBLISH error for channel "${channel}": ${err}`);
    }
  }

  /**
   * Check if a key exists.
   */
  async exists(key: string): Promise<boolean> {
    try {
      const result = await this.client.exists(key);
      return result === 1;
    } catch (err) {
      this.logger.error(`Redis EXISTS error for key "${key}": ${err}`);
      return false;
    }
  }

  /**
   * Increment a key value (for counters).
   */
  async incr(key: string): Promise<number> {
    try {
      return await this.client.incr(key);
    } catch (err) {
      this.logger.error(`Redis INCR error for key "${key}": ${err}`);
      return 0;
    }
  }
}
