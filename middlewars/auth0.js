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
