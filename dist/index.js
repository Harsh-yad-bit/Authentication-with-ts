import { createServer } from "node:http";
import dotenv from "dotenv";
import createApp from "./app/index.js";
dotenv.config();
const main = () => {
    try {
        const server = createServer(createApp());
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