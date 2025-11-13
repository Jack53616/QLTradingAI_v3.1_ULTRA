
import db from "../utils/db.js";
import notify from "../notifications/server_events.js";

/**
 * Persistent TP/SL Watcher
 * Runs every 1 second
 * Monitors ALL open trades and closes them when TP or SL is hit
 */

async function checkTrades() {
    try {
        const open = await db.query(
            `SELECT * FROM trades WHERE status='open';`
        );

        for (const trade of open.rows) {
            const price = global.MARKET_DATA?.[trade.symbol];
            if (!price) continue;

            // Check TP
            if (trade.take_profit && price >= trade.take_profit) {
                await closeTrade(trade, "tp");
            }

            // Check SL
            if (trade.stop_loss && price <= trade.stop_loss) {
                await closeTrade(trade, "sl");
            }
        }
    } catch (err) {
        console.log("TP/SL Watcher Error:", err);
    }
}

async function closeTrade(trade, reason) {
    await db.query(
        `UPDATE trades 
         SET status='closed', result=$1, closed_at=NOW()
         WHERE id=$2`,
        [reason, trade.id]
    );

    // Notify user realtime
    notify.send("trade_closed", {
        user_id: trade.user_id,
        trade_id: trade.id,
        reason
    });

    console.log(
        `[TP/SL] Trade ${trade.id} closed (${reason.toUpperCase()}) for user ${trade.user_id}`
    );
}

// Run watcher every second
setInterval(checkTrades, 1000);

console.log("TP/SL Watcher Started ✓");
