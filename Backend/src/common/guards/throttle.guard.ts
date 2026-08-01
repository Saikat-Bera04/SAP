import { Injectable } from '@nestjs/common';
import { ThrottlerGuard } from '@nestjs/throttler';

/**
 * Custom Throttler guard extending NestJS rate limiter.
 * Protects endpoints against DDoS and brute force attacks.
 */
@Injectable()
export class AppThrottlerGuard extends ThrottlerGuard {}
