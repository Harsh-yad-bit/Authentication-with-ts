declare class ApiError extends Error {
    statusCode: number;
    constructor(statusCode: number, message: string);
    static badrequest(message?: string): void;
    static unauthorized(message?: string): void;
    static forbidden(message?: string): void;
    static notfound(message?: string): void;
}
export default ApiError;
//# sourceMappingURL=ApiError.d.ts.map