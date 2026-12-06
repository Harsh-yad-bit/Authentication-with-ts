class ApiResponse {
    static ok(res, message = "ok", data = "null") {
        res.status(200).json({
            succes: true,
            message,
            data
        });
    }
    static created(res, message = "created", data = "null") {
        res.status(201).json({
            succes: true,
            message,
            data
        });
    }
    static accepted(res, message = "accept", data = "null") {
        res.status(203).json({
            succes: true,
            message,
            data
        });
    }
    static nocontent(res, message = "no-content", data = "null") {
        res.status(204).json({
            succes: true,
            message,
            data
        });
    }
}
export default ApiResponse;
//# sourceMappingURL=Apiresponse.js.map