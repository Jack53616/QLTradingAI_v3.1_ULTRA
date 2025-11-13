
const crypto = require("crypto");
const db = require("../utils/db");

module.exports = {
    async createSession(userId, ip, ua) {
        const token = crypto.randomBytes(32).toString("hex");
        const expires = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
        await db.query(
            `INSERT INTO sessions (user_id, token, ip, user_agent, expires_at)
             VALUES ($1,$2,$3,$4,$5);`,
            [userId, token, ip, ua, expires]
        );
        return token;
    },

    async validate(token) {
        const res = await db.query(
            `SELECT * FROM sessions WHERE token = $1 AND expires_at > NOW();`,
            [token]
        );
        return res.rows[0] || null;
    }
};
