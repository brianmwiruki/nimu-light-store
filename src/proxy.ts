import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Extremely basic in-memory store for rate limiting. 
// Note: In a true multi-server production environment (like Vercel serverless), 
// this memory resets per cold-start/instance. For production, Redis (e.g., Upstash) is recommended.
const rateLimitMap = new Map<string, { count: number; lastReset: number }>();

// Config
const LIMIT = 10; // Max requests
const WINDOW_MS = 60 * 1000; // Per 1 minute

export function proxy(request: NextRequest) {
    // Only apply rate limiting to the API routes to protect endpoints like Paystack init
    if (request.nextUrl.pathname.startsWith('/api/')) {
        let ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown';

        // Handle comma-separated list of IPs from x-forwarded-for
        if (ip.includes(',')) {
            ip = ip.split(',')[0].trim();
        }

        const now = Date.now();
        const requestData = rateLimitMap.get(ip);

        if (!requestData) {
            rateLimitMap.set(ip, { count: 1, lastReset: now });
        } else {
            // Check if window has passed
            if (now - requestData.lastReset > WINDOW_MS) {
                rateLimitMap.set(ip, { count: 1, lastReset: now });
            } else {
                requestData.count++;
                if (requestData.count > LIMIT) {
                    return new NextResponse(
                        JSON.stringify({ error: 'Too many requests. Please try again later.' }),
                        {
                            status: 429,
                            headers: {
                                'Content-Type': 'application/json',
                                'Retry-After': Math.ceil((WINDOW_MS - (now - requestData.lastReset)) / 1000).toString()
                            }
                        }
                    );
                }
                rateLimitMap.set(ip, requestData);
            }
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except for the ones starting with:
         * - _next/static (static files)
         * - _next/image (image optimization files)
         * - favicon.ico (favicon file)
         * - public files (images etc)
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
};
