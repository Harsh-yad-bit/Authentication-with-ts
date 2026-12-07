import express from "express"
import { auth } from "./middleware/authenticate.js"
import cookieParser from "cookie-parser"
import authrouter from "./modules/auth/routes.js"
function createApp(){
const app=express()
// middlware
app.use(express.json())

  app.use(cookieParser())
app.use(auth)
//routes
app.use("/auth",authrouter)
return app;
}
export default createApp