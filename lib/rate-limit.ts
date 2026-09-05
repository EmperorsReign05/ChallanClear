import { headers } from "next/headers";

const rateLimitMap = new Map<string, { count: number; timestamp: number }>();
const LIMIT = 5; // max requests
const WINDOW_MS = 60 * 1000; // per minute

export async function checkRateLimit(): Promise<{ success: boolean }> {
  const headersList = await headers();
  const ip = headersList.get("x-forwarded-for") || "unknown-ip";
  
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  
  if (record) {
    if (now - record.timestamp > WINDOW_MS) {
      // Reset window
      rateLimitMap.set(ip, { count: 1, timestamp: now });
      return { success: true };
    }
    
    if (record.count >= LIMIT) {
      return { success: false };
    }
    
    // Increment
    rateLimitMap.set(ip, { count: record.count + 1, timestamp: record.timestamp });
    return { success: true };
  }
  
  rateLimitMap.set(ip, { count: 1, timestamp: now });
  return { success: true };
}
