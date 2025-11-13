
const express = require("express");
const router = express.Router();
const db = require("../../utils/db");
const session = require("../../sessions/manager");

router.post("/login", async (req, res) => {
    const { user_id } = req.body;

    if (!user_id) 
        return res.json({ error: "INVALID_USER_ID" });

    const user = await db.query("SELECT * FROM users WHERE id=$1", [user_id]);
    if (user.rows.length === 0) 
        return res.json({ error: "USER_NOT_FOUND" });

    const token = await session.createSession(
        user_id,
        req.ip,
        req.headers["user-agent"] || ""
    );

    res.json({ ok: true, token });
});

module.exports = router;
