
import WebSocket from "ws";

export default function connectWS(url, onMessage) {
    let ws;

    function start() {
        ws = new WebSocket(url);

        ws.on("open", () => {
            console.log("WS Connected:", url);
        });

        ws.on("message", (msg) => {
            try {
                onMessage(msg);
            } catch (e) {
                console.log("WS message error:", e);
            }
        });

        ws.on("close", () => {
            console.log("WS closed. Reconnecting...");
            setTimeout(start, 3000);
        });

        ws.on("error", (err) => {
            console.log("WS error:", err.message);
            try { ws.close(); } catch(e) {}
        });
    }

    start();
    return ws;
}
