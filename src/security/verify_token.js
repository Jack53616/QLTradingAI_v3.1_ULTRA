
const session = require("../sessions/manager");

module.exports = async (req, res, next) => {
    try {
        const token = req.headers["x-session-token"];
        if (!token) return res.status(401).json({ error: "TOKEN_REQUIRED" });

        const sess = await session.validate(token);
        if (!sess) return res.status(403).json({ error: "SESSION_INVALID" });

        req.user = { id: sess.user_id };
        next();
    } catch (err) {
        console.log("Auth error:", err);
        res.status(500).json({ error: "SERVER_ERROR" });
    }
};
