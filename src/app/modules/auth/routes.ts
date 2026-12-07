import {Router} from "express"
import * as authcontroller from "./controller.js"
import { restrictAuth } from "../../middleware/authenticate.js"
const router=Router()
router.post("/signup",authcontroller.signup)
router.get("/logout",restrictAuth,authcontroller.logout) // id 
router.post("/login",authcontroller.loginhandle)// detail
router.get("/getme",restrictAuth,authcontroller.getme)// id 
router.get("/refresh",authcontroller.refresh) // token chaiye
export default router