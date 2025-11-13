
// QLTradingAI_v3.1_ULTRA - Realtime Notifications Listener

export function startEventListener(onEvent) {
    try {
        const ev = new EventSource("/events");
        console.log("SSE Connected ✓");

        ev.onmessage = (msg) => {
            try {
                const data = JSON.parse(msg.data);
                onEvent("message", data);
            } catch (e) {
                console.log("SSE parse error:", e);
            }
        };

        ev.addEventListener("trade_closed", (msg) => {
            try {
                const data = JSON.parse(msg.data);
                onEvent("trade_closed", data);
            } catch (err) {}
        });

        ev.addEventListener("trade_opened", (msg) => {
            try {
                const data = JSON.parse(msg.data);
                onEvent("trade_opened", data);
            } catch (err) {}
        });

        ev.onerror = () => {
            console.log("SSE lost… reconnecting");
        };
    } catch (err) {
        console.log("SSE fatal:", err);
    }
}
