import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC_KEY = 'isPublic';

// Use @Public() on any route that should skip auth (e.g. health check)
export const Public = () => SetMetadata(IS_PUBLIC_KEY, true);
