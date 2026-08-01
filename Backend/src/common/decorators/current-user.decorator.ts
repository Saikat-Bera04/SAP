import { createParamDecorator, ExecutionContext } from '@nestjs/common';

/**
 * Custom parameter decorator to extract the current authenticated user
 * from the request object. Used in controllers as @CurrentUser().
 *
 * @example
 * @Get('me')
 * getProfile(@CurrentUser() user: UserPayload) { ... }
 *
 * @example
 * @Get('me')
 * getWallet(@CurrentUser('walletAddress') wallet: string) { ... }
 */
export const CurrentUser = createParamDecorator(
  (data: string | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      return null;
    }

    return data ? user[data] : user;
  },
);
