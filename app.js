import cookieParser from "cookie-parser";
import express from "express";
import cors from "cors";
import codeSnippetsRoutes from "./routes/codeSnippetRoutes.js";
import ErrorMiddleware from "./middlewars/Error.js";
import course from "./routes/courseRoutes.js";
import other from "./routes/otherRoutes.js";
import users from "./routes/userRoutes.js";


const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(
    cors({
        origin: process.env.FRONTEND_URL || "http://localhost:3000",
        credentials: true,
        methods: ["GET", "POST", "PUT", "DELETE"],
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

export default app;

app.use(ErrorMiddleware);
