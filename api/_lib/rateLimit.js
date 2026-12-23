import crypto from 'node:crypto';

const COLLECTION_NAME = 'rate_limits';
const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 5;

async function ensureIndexes(collection) {
  if (globalThis._porveshRateLimitIndexReady) return;
  try {
    await collection.createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
    globalThis._porveshRateLimitIndexReady = true;
  } catch {
    // Index may already exist or race during cold starts; safe to continue
  }
}

export function extractClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  const realIp = req.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length > 0) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function hashIdentifier(rawIp) {
  const salt = process.env.MONGODB_DB_NAME || 'porvesh_portfolio';
  return crypto.createHash('sha256').update(`${salt}:${rawIp}`).digest('hex');
}

/**
 * MongoDB-backed fixed-window rate limiter.
 * Allows up to MAX_REQUESTS_PER_WINDOW requests per IP hash per 15 minutes.
 */
export async function checkRateLimit(db, req) {
  const collection = db.collection(COLLECTION_NAME);
  await ensureIndexes(collection);

  const key = hashIdentifier(extractClientIp(req));
  const now = new Date();
  const windowExpiresAt = new Date(now.getTime() + WINDOW_MS);

  const existing = await collection.findOne({ _id: key });

  if (!existing || existing.expiresAt <= now) {
    await collection.updateOne(
      { _id: key },
      {
        $set: {
          count: 1,
          windowStart: now,
          expiresAt: windowExpiresAt,
          updatedAt: now,
        },
      },
      { upsert: true }
    );

    return {
      allowed: true,
      remaining: MAX_REQUESTS_PER_WINDOW - 1,
      retryAfterSeconds: 0,
    };
  }

  if (existing.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((existing.expiresAt.getTime() - now.getTime()) / 1000)
    );
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
    };
  }

  await collection.updateOne(
    { _id: key },
    {
      $inc: { count: 1 },
      $set: { updatedAt: now },
    }
  );

  return {
    allowed: true,
    remaining: Math.max(0, MAX_REQUESTS_PER_WINDOW - (existing.count + 1)),
    retryAfterSeconds: 0,
  };
}
