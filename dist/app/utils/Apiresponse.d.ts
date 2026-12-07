import type { Response } from "express";
declare class ApiResponse {
    static ok(res: Response, message?: string, data?: null): void;
    static created(res: Response, message?: string, data?: null): void;
    static accepted(res: Response, message?: string, data?: null): void;
    static nocontent(res: Response, message?: string, data?: null): void;
}
export default ApiResponse;
//# sourceMappingURL=Apiresponse.d.ts.map