const jwt = require("jsonwebtoken");

const SECRET = "ukOrsVbdnUpC9mGLxrqHR8RlXtZANaPBkvW8GOaVoch";

function authMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) return res.status(401).json({message: "Not authenticated"});

    jwt.verify(token, SECRET, (err, decoded) => {
        if (err) return res.status(403).json({message: "Invalid token"});
        req.userId = decoded.id;
        next();
    });
}

module.exports = authMiddleware;