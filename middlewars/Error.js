const ErrorMiddleware = (err, req, res, next) => {
    // Handle Auth0 / JWT errors
    if (err.name === "UnauthorizedError") {
        return res.status(401).json({
            success: false,
            message: "Invalid or missing token",
        });
    }

    // Fallback for other errors
    const statusCode = err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(statusCode).json({
        success: false,
        message,
    });
};

export default ErrorMiddleware;
