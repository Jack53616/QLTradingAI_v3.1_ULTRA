
// QLTradingAI_v3.1_ULTRA - Anti-Fraud System for Withdraw Requests

import db from "../utils/db.js";

export async function evaluateRisk(user_id, amount, ip, country) {
    let risk = 0;

    // 1) Suspicious large withdrawals
    if (amount >= 5000) risk += 3;
    if (amount >= 10000) risk += 5;

    // 2) Rapid repeated requests
    const recent = await db.query(
        `SELECT COUNT(*) FROM requests 
         WHERE user_id=$1 AND created_at > NOW() - INTERVAL '1 hour'`,
        [user_id]
    );
    if (Number(recent.rows[0].count) >= 5) risk += 4;

    // 3) No trading activity = suspicious
    const trades = await db.query(
        `SELECT COUNT(*) FROM trades WHERE user_id=$1`,
        [user_id]
    );
    if (Number(trades.rows[0].count) === 0) risk += 2;

    // 4) Country mismatch (requires country saved in users)
    const u = await db.query(`SELECT country FROM users WHERE id=$1`, [user_id]);
    if (u.rows[0]?.country && u.rows[0]?.country !== country) {
        risk += 3;
    }

    return risk;
}
