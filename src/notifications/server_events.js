
/**
 * Server-Sent Events Notification System
 * Allows real-time updates for Mini App users
 */

const clients = [];

export function register(req, res) {
    res.setHeader("Content-Type", "text/event-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");
    res.flushHeaders();

    clients.push(res);

    req.on("close", () => {
        const idx = clients.indexOf(res);
        if (idx !== -1) clients.splice(idx, 1);
    });
}

export function send(event, data) {
    const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
    for (const client of clients) {
        try {
            client.write(payload);
        } catch (err) {
            console.log("SSE send error:", err);
        }
    }
}

console.log("SSE Notification System Ready ✓");
