import {expressjwt} from "express-jwt";
import jwksRsa from "jwks-rsa";
import {config} from "dotenv";


config({path: "./config/config.env"});

export const checkJwtAuth0 = expressjwt({
    secret: jwksRsa.expressJwtSecret({
        cache: true,
        rateLimit: true,
        jwksUri: `https://${process.env.AUTH0_DOMAIN}/.well-known/jwks.json`,
    }),
    audience: `${process.env.AUTH0_AUDIENCE}`,
    issuer: `https://${process.env.AUTH0_DOMAIN}/`,
    algorithms: ["RS256"],
});

export const checkScopesAuth0 = (requiredScope) => {
    return (req, res, next) => {
        if (!req.auth || !req.auth.scope || !req.auth.scope.includes(requiredScope)) {
            return res.status(403).json({message: "Insufficient scope"});
        }
        next();
    };
};

// Extract permissions and roles from the JWT
export const extractPermissions = (req, res, next) => {
    if (req.auth) {
        const permissions = req.auth['permissions'] || [];
        const roles = req.auth['https://novice-coder-app.com/roles'] || [];

        req.userPermissions = permissions;
        req.userRoles = roles;
    }
    next();
};

// Middleware to check specific permissions
export const requirePermission = (permission) => {
    return (req, res, next) => {
        if (!req.userPermissions || !req.userPermissions.includes(permission)) {
            return res.status(403).json({
                error: 'Insufficient permissions',
                required: permission
            });
        }
        next();
    };
};

// Middleware to check specific roles
export const requireRole = (role) => {
    return (req, res, next) => {
        if (!req.userRoles || !req.userRoles.includes(role)) {
            return res.status(403).json({
                error: 'Insufficient role',
                required: role
            });
        }
        next();
    };
};

// Middleware to check multiple permissions (user needs ALL)
export const requireAllPermissions = (permissions) => {
    return (req, res, next) => {
        if (!req.userPermissions) {
            return res.status(403).json({ error: 'No permissions found' });
        }

        const hasAllPermissions = permissions.every(permission =>
            req.userPermissions.includes(permission)
        );

        if (!hasAllPermissions) {
            return res.status(403).json({
                error: 'Insufficient permissions',
                required: permissions,
                current: req.userPermissions
            });
        }
        next();
    };
};

// Middleware to check if user has ANY of the specified permissions
export const requireAnyPermission = (permissions) => {
    return (req, res, next) => {
        if (!req.userPermissions) {
            return res.status(403).json({ error: 'No permissions found' });
        }

        const hasAnyPermission = permissions.some(permission =>
            req.userPermissions.includes(permission)
        );

        if (!hasAnyPermission) {
            return res.status(403).json({
                error: 'Insufficient permissions',
                required: `One of: ${permissions.join(', ')}`,
                current: req.userPermissions
            });
        }
        next();
    };
};
