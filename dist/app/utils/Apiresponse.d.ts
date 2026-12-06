import type { Response } from "express";
declare class ApiResponse {
    static ok(res: Response, message?: string, data?: string): void;
    static created(res: Response, message?: string, data?: string): void;
    static accepted(res: Response, message?: string, data?: string): void;
    static nocontent(res: Response, message?: string, data?: string): void;
}
export default ApiResponse;
//# sourceMappingURL=Apiresponse.d.ts.map