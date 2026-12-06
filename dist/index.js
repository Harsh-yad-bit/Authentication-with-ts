import { createServer } from "node:http";
import dotenv from "dotenv";
dotenv.config();
const main = () => {
    try {
        const server = createServer();
        const PORT = process.env.PORT;
        server.listen(PORT, () => {
            console.log(`server is listening at ${PORT}`);
        });
    }
    catch (err) {
        console.log(`Error in server main function`, err);
    }
};
main();
//# sourceMappingURL=index.js.map