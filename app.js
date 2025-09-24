import cookieParser from "cookie-parser";
import {config} from "dotenv";
import express from "express";
// import helmet from "helmet";
import cors from "cors";

import codeSnippetsRoutes from "./routes/codeSnippetRoutes.js";
import ErrorMiddleware from "./middlewars/Error.js";
import adminRoutes from "./routes/adminRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import course from "./routes/courseRoutes.js";
import other from "./routes/otherRoutes.js";
import users from "./routes/userRoutes.js";


config({path: "./config/config.env"});

const app = express();

// Disable X-Powered-By header
app.disable('x-powered-by');

// Set security headers for ALL responses
app.use((req, res, next) => {
    console.log("Setting security headers...");
    res.setHeader(
        'Content-Security-Policy',
        "default-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'self'; object-src 'none';"
    );
    // Prevent MIME-sniffing
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
});



app.use(express.json());
app.use(cookieParser());

const allowedOrigins = [
    process.env.FRONTEND_URL,
    "http://localhost:3000"
];

app.use(
    cors({
        origin: allowedOrigins,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"]
    })
);

app.get('/', (req, res) => {
    res.status(200).json({
        status: 'OK',
        message: 'NoviceCoder API is running!',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

app.use("/api/v1", course);
app.use("/api/v1", users);
app.use("/api/v1", other);
app.use("/api/v1", codeSnippetsRoutes);
app.use("/api/v1", adminRoutes);
app.use("/api/v1", authRoutes);

app.use('*', (req, res, next) => {
    console.log("404 handler triggered for:", req.originalUrl);
    const error = new Error(`Cannot ${req.method} ${req.originalUrl}`);
    error.statusCode = 404;
    next(error);
});

app.use(ErrorMiddleware);

export default app;
