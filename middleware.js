// middleware.js
import { authMiddleware } from './middleware/auth';


export function middleware(req, res, next) {
    // Apply the auth middleware
    authMiddleware(req, res, next);
}


export const config = {
    matcher: ['/api/products/:path*'], // This will apply the middleware to all product routes
};
