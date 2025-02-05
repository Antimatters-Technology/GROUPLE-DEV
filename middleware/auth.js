export const authMiddleware = (handler) => async (req, res) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    // You can add token verification logic here
    // Example: Verify JWT (optional)
    /*
    try {
        const decoded = jwt.verify(authHeader, process.env.JWT_SECRET);
        req.user = decoded; // Attach user info to request
    } catch (error) {
        return res.status(403).json({ message: 'Invalid Token' });
    }
    */

    return handler(req, res); // Pass control to the API route
};
