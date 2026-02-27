/**
 * Simple memory-based rate limiter for development/small-scale usage.
 * For production, a Redis-backed solution (like Upstash) is recommended.
 */

interface RateLimitTracker {
    count: number;
    resetTime: number;
}

declare global {
    var rateLimitTrackers: Map<string, RateLimitTracker> | undefined;
}

const trackers = global.rateLimitTrackers || new Map<string, RateLimitTracker>();
if (process.env.NODE_ENV !== 'production') global.rateLimitTrackers = trackers;

export interface RateLimitConfig {
    limit: number;      // Max attempts
    windowMs: number;   // Time window in milliseconds
}

export function rateLimit(identifier: string, config: RateLimitConfig) {
    const now = Date.now();
    const tracker = trackers.get(identifier);

    if (!tracker || now > tracker.resetTime) {
        trackers.set(identifier, {
            count: 1,
            resetTime: now + config.windowMs,
        });
        return { success: true, remaining: config.limit - 1 };
    }

    if (tracker.count >= config.limit) {
        // Limit exceeded
        return { success: false, retryAfter: Math.ceil((tracker.resetTime - now) / 1000) };
    }

    // Increment count
    tracker.count += 1;
    return { success: true, remaining: config.limit - tracker.count };
}
