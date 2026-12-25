import redis from "../../shared/redis/redis.js";

const  protect = async (req, res, next) => {
    try {
        const sessionId = req.cookies?.session;
        if (!sessionId) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        const session = await redis.get(`session:${sessionId}`);
        if (!session) {
            return res.status(401).json({ error: "Unauthorized" });
        }

        req.userId = session;
        return next();
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

export default protect;