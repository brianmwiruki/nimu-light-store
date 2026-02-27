import { prisma } from "./prisma";

export async function logAnalyticsEvent(type: string, path?: string, metadata?: any) {
    try {
        await prisma.analyticsEvent.create({
            data: {
                type,
                path,
                metadata: metadata ? JSON.stringify(metadata) : undefined,
            },
        });
    } catch (error) {
        console.error("Failed to log analytics event:", error);
    }
}
