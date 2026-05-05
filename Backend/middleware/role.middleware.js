const roleMiddleware = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.userRole) {
            return res.status(401).send({ error: "Access denied. Role not found." });
        }
        if (allowedRoles.includes(req.userRole)) {
            next();
        } else {
            res.status(403).send({ error: "Access denied. Insufficient permissions." });
        }
    };
};

module.exports = { roleMiddleware };
