/**
 * Client-Side Rate Limiting & Anti-Spam Utility
 * Tracks daily submission limit (10/day), cooldowns, IP, and device fingerprint.
 */

const STORAGE_KEY = "moncha_contact_ratelimit";
const DAILY_LIMIT = 7;
const COOLDOWN_SECONDS = 10;

export interface RateLimitStatus {
  allowed: boolean;
  reason?: "DAILY_LIMIT" | "COOLDOWN";
  remainingToday: number;
  secondsUntilCooldown?: number;
}

interface StoredData {
  date: string; // YYYY-MM-DD
  count: number;
  lastTimestamp: number;
  fingerprint?: string;
  lastIp?: string;
}

/**
 * Get current date string in YYYY-MM-DD
 */
function getTodayString(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/**
 * Fetch public IP address via lightweight API with fallback
 */
export async function fetchClientIp(): Promise<string> {
  if (typeof window === "undefined") return "unknown";
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000);
    const res = await fetch("https://api.ipify.org?format=json", {
      signal: controller.signal,
    });
    clearTimeout(timeoutId);
    if (!res.ok) return "unknown";
    const data = await res.json();
    return data.ip || "unknown";
  } catch {
    return "unknown";
  }
}

/**
 * Generate a deterministic browser/device fingerprint
 */
export function getBrowserFingerprint(): string {
  if (typeof window === "undefined") return "server";
  try {
    const nav = window.navigator;
    const scr = window.screen;
    const raw = [
      nav.userAgent || "",
      nav.language || "",
      scr.width || 0,
      scr.height || 0,
      scr.colorDepth || 0,
      new Date().getTimezoneOffset(),
    ].join("###");

    // Simple deterministic string hash
    let hash = 0;
    for (let i = 0; i < raw.length; i++) {
      const char = raw.charCodeAt(i);
      hash = (hash << 5) - hash + char;
      hash |= 0; // Convert to 32bit integer
    }
    return `fp_${Math.abs(hash).toString(16)}`;
  } catch {
    return "fp_fallback";
  }
}

/**
 * Check current rate limit status without recording a submission
 */
export function checkRateLimit(): RateLimitStatus {
  if (typeof window === "undefined") {
    return { allowed: true, remainingToday: DAILY_LIMIT };
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const today = getTodayString();
    const now = Date.now();

    if (!raw) {
      return { allowed: true, remainingToday: DAILY_LIMIT };
    }

    const data: StoredData = JSON.parse(raw);

    // If date changed, reset for new day
    if (data.date !== today) {
      return { allowed: true, remainingToday: DAILY_LIMIT };
    }

    // Check cooldown (e.g. 10s between submissions)
    const elapsedSeconds = Math.floor((now - (data.lastTimestamp || 0)) / 1000);
    if (elapsedSeconds < COOLDOWN_SECONDS) {
      return {
        allowed: false,
        reason: "COOLDOWN",
        remainingToday: Math.max(0, DAILY_LIMIT - data.count),
        secondsUntilCooldown: COOLDOWN_SECONDS - elapsedSeconds,
      };
    }

    // Check 10 emails/day limit
    if (data.count >= DAILY_LIMIT) {
      return {
        allowed: false,
        reason: "DAILY_LIMIT",
        remainingToday: 0,
      };
    }

    return {
      allowed: true,
      remainingToday: Math.max(0, DAILY_LIMIT - data.count),
    };
  } catch {
    return { allowed: true, remainingToday: DAILY_LIMIT };
  }
}

/**
 * Record a successful submission into localStorage
 */
export function recordSubmission(ip?: string): void {
  if (typeof window === "undefined") return;

  try {
    const today = getTodayString();
    const now = Date.now();
    const raw = localStorage.getItem(STORAGE_KEY);
    let data: StoredData = {
      date: today,
      count: 0,
      lastTimestamp: now,
      fingerprint: getBrowserFingerprint(),
      lastIp: ip,
    };

    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.date === today) {
          data.count = (parsed.count || 0) + 1;
        } else {
          data.count = 1;
        }
      } catch {
        data.count = 1;
      }
    } else {
      data.count = 1;
    }

    data.lastTimestamp = now;
    data.lastIp = ip || data.lastIp;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error("Failed to record rate limit:", err);
  }
}
