// An ESM app using the CommonJS library above: resolves `Brand` from the `import` condition (`dist/brand.d.ts`).
// Both copies of `Brand` must give the same type.
import type { Brand } from '@ashetm/types';
import type { getUserId } from './brand-lib.cjs';

type UserId = Brand<string, 'UserId'>;
type OrderId = Brand<string, 'OrderId'>;

export const userId: UserId = (null as unknown as typeof getUserId)();
// @ts-expect-error: a `UserId` is not an `OrderId`
export const orderId: OrderId = (null as unknown as typeof getUserId)();
