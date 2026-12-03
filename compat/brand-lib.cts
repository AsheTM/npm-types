// A CommonJS library that brands a type: resolves `Brand` from the `require` condition (`dist/brand.d.cts`).
import type { Brand } from '@ashetm/types';

export type UserId = Brand<string, 'UserId'>;

export declare function getUserId(): UserId;
