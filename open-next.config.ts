import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import r2IncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/r2-incremental-cache';

// Next's incremental cache (used by any ISR or revalidated route) lives in R2.
export default defineCloudflareConfig({
  incrementalCache: r2IncrementalCache,
});
