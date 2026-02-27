const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

interface OrderNotification {
    orderId: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    address: string;
    totalAmount: number;
    reference: string;
    items: { name: string; quantity: number; size?: string }[];
}

export async function sendOrderNotification(order: OrderNotification) {
    if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
        console.warn("Telegram credentials not set. Skipping notification.");
        return;
    }

    const itemLines = order.items
        .map((item) => `  • ${item.quantity}x ${item.name}${item.size ? ` (${item.size})` : ""}`)
        .join("\n");

    const message = `🛒 *NEW ORDER PAID*

*Order:* \`${order.orderId}\`
*Ref:* \`${order.reference}\`

*Customer:* ${escapeMarkdown(order.customerName)}
*Email:* ${escapeMarkdown(order.customerEmail)}
*Phone:* ${escapeMarkdown(order.customerPhone)}
*Address:* ${escapeMarkdown(order.address)}

*Items:*
${itemLines}

*Total:* KES ${order.totalAmount.toLocaleString()}`;

    try {
        const res = await fetch(
            `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
            {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    chat_id: TELEGRAM_CHAT_ID,
                    text: message,
                    parse_mode: "Markdown",
                }),
            }
        );

        if (!res.ok) {
            const error = await res.text();
            console.error("Telegram notification failed:", error);
        }
    } catch (error) {
        console.error("Telegram notification error:", error);
    }
}

function escapeMarkdown(text: string): string {
    return text.replace(/[_*[\]()~`>#+\-=|{}.!]/g, "\\$&");
}
