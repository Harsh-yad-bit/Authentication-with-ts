class ApiError extends Error {
    statusCode;
    constructor(statusCode, message) {
        super(message);
        this.statusCode = statusCode;
        this.message = message;
        Error.captureStackTrace(this, this.constructor);
    }
    static badrequest(message = "Badrequest") {
        throw new ApiError(400, message);
    }
    static unauthorized(message = "unauthorized") {
        throw new ApiError(401, message);
    }
    static forbidden(message = "forbidden") {
        throw new ApiError(403, message);
    }
    static notfound(message = "notfound") {
        throw new ApiError(404, message);
    }
}
export default ApiError;
//# sourceMappingURL=ApiError.js.map