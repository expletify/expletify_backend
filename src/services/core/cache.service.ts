/* eslint-disable no-unused-vars */
import { minutesToSeconds } from '@utils';
import NodeCache from 'node-cache';
import { singleton } from 'tsyringe';

interface ICacheService {
  set(key: string, value: unknown, ttlSeconds?: number): void;
  get<T>(key: string): T | undefined;
  del(key: string): void;
}

const defaultCacheTime = minutesToSeconds(Number(process.env.CACHE_EXP_TIME ?? 10));

@singleton()
class CacheService implements ICacheService {
  private cache: NodeCache;

  constructor() {
    this.cache = new NodeCache();
  }

  set(key: string, value: unknown, ttlSeconds: number = Number(defaultCacheTime)): void {
    this.cache.set(key, value, ttlSeconds);
  }

  get<T>(key: string): T | undefined {
    return this.cache.get<T>(key);
  }

  del(key: string): void {
    this.cache.del(key);
  }
}

export { CacheService };
