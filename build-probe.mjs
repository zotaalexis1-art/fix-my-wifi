import { randomBytes } from 'node:crypto';
import { mkdirSync, writeFileSync } from 'node:fs';

const dist = new URL('./dist/', import.meta.url);
mkdirSync(dist, { recursive: true });
writeFileSync(new URL('ping.bin', dist), randomBytes(128));
writeFileSync(new URL('probe.bin', dist), randomBytes(2 * 1024 * 1024));
